# Tạo và kiểm tra giọng đọc

## Nguồn và lựa chọn

- VieNeu: https://github.com/pnnbao97/VieNeu-TTS, source commit `6566468cf14974807050495036ab75cd041143f7`, SDK 3.8.5. Mô hình v3 Turbo, preset Trúc Ly có metadata Bắc/nữ, được người dùng chọn sau nghe thử. Dùng bản open-source local, không dùng API v4 trả phí.
- Đã thiết lập `.tools/VieNeu-TTS/.venv` bằng uv sync --frozen --no-dev (CPU/ONNX fp32). Model cache `.tools/model-cache`; không có model, venv, profile trình duyệt hoặc khóa API trên GitHub.
- Nam giữ VoiceStudio/VoxCPM2 từ https://github.com/debpalash/VoiceStudio; nguồn và bộ tham chiếu cũ giữ trong project. Không trộn giọng Bắc cũ vào lựa chọn Nam hoặc ngược lại để che thiếu WAV.

## Quy trình hiện tại

Từ thư mục gốc, thiết lập PYTHONUTF8=1 trên Windows.

1. `node .tools/expanded-voice-inventory.cjs bac` hoặc `nam`: lấy toàn bộ lời thực tế từ ngân hàng và game, tên WAV FNV-1a phải khớp audioFile().
2. Bắc: Python của VieNeu chạy `.tools/generate-expanded-north-vieneu.py` → Python có imageio-ffmpeg chạy `.tools/slow-expanded-north.py` → Python VieNeu chạy `.tools/fix-vieneu-rhyme-pronunciation.py`.
3. Nam: Python môi trường VoxCPM2 chạy `.tools/generate-expanded-voices.py nam`. Chỉ tái dùng file cũ nếu text/hash khớp.
4. Python có faster-whisper chạy `.tools/check-expanded-voices.py bac` và `nam`. Cache ASR `.tools/speech-check-models`. Rà câu bị đánh dấu, không hạ ngưỡng hoặc sửa kết quả để qua kiểm tra.
5. Python có numpy/soundfile chạy `.tools/apply-expanded-voices.py`: chỉ đưa bộ đủ file, WAV hợp lệ và câu đối chiếu đạt vào `audio/bac`/`audio/nam`.
6. `node .tools/check-expanded-audio.cjs` trên server CSP 4174. Mẫu Trúc Ly đã chọn: `voice-samples/vieneu-bac-truc-ly.wav`. Bảng lời hiện tại: `voice-samples/game-voice-{bac,nam}-garden-v2.csv`.

## Vì sao phải sửa vần ngắn riêng

SDK dùng sea-g2p song ngữ, có thể trả `æn`, `æm`, `æt`, `kˈæm` cho an/am/at/cam đứng riêng. Trong câu tiếng Việt các từ này có thể được xử lý khác. Chỉ đặt lang=vi hoặc truyền phoneme_dict qua pipeline vẫn chưa sửa được những đầu vào ngắn này trong phiên bản đã thử.

Các mẫu tiếng Việt được đưa thẳng vào engine.infer(phonemes=..., speaker_emb=..., ref_codes=...) với cùng preset Trúc Ly. Bảng đang dùng:

- an: ˈaːn
- am: ˈaːm
- en: ˈɛn
- at: ˈaːɜt̪ (cách đọc vần kiểm tra âm cuối theo “át”)
- on: ˈɔn
- cam: kˈaːm

Không ghép câu “vần...” hoặc nhắc bấm tích vào file âm mẫu để né vấn đề. Phoneme là định dạng của engine này, không tự coi bảng trên là API chung cho mọi mô hình. Manifest ghi âm vị thực dùng để kiểm chứng; kiểm thử chặn quay lại æ ở an/am/at/cam.

Nhận dạng chỉ là đối chiếu lời, không xác nhận phương ngữ, tự nhiên hay độ đúng của âm/vần đứng riêng. Vẫn cần nghe kiểm tra. Không nói đã nghe nếu mới kiểm tra file hoặc transcript.

- V3 Turbo bỏ qua tham số style; không tuyên bố đã đổi cảm xúc chỉ vì truyền style vào SDK. Chọn preset và nghe kiểm tra.


Toán tư duy: .tools/thinking-voice-inventory.cjs xuất 85 câu (gồm mở đầu/kết thúc lượt bảy câu và bốn câu hướng dẫn Sudoku); .tools/generate-thinking-voices.py bac|nam dùng các môi trường hiện có, bỏ qua WAV đã sinh. Đầu ra audio/thinking/{bac,nam}/voice-manifest.json, mono 48kHz PCM16. Bắc .9 tốc độ, Nam .94; không thay WAV vần ngắn đã sửa phoneme.

## Chậm hơn và đánh vần sau kết quả — 20/11/2026

Runtime phát lời ở0.82, giữ cao độ, cue1.0; đặt defaultPlaybackRate trước đổi src rồi playbackRate sau đổi src. Thêm160ms giữa lời, giữ550ms trước mẫu. Đây là giảm tốc phát trên các WAV đã có, không đổi preset Bắc/Nam hay ghi đè bản sửa vần ngắn.

.tools/generate-spelling.py ghép token từ audio hiện có và token tổng hợp riêng, khoảng nghỉ280ms, trim khoảng lặng với pad. Bắc dùng VieNeu và âm vị Việt ép riêng cho a/e/o/ban/đan/tham/đen/non; Nam dùng VoxCPM2. Cache token trong .tools/spelling-tokens không đưa lên GitHub. Audio/spelling/{bac,nam} gồm15 WAV+manifest token/hash, kế hoạch ở phonics-spelling.js. Chỉ phát sau đúng. .tools/learning-voice-inventory.cjs và generate-learning-voices.py sinh hai chỉ dẫn mới cho sort/pair vào audio/learning. tests/validate-spelling.cjs kiểm tra kế hoạch đèn/am chính xác,15+2file mỗi giọng, hash/duration và deck không có hai loa.

Feedback vỗ tay/chime là tổng hợp tại chỗ, root audio/feedback-manifest.json, không dùng giọng vùng. Ghi âm bé là chức năng local-only riêng, không được đưa vào pipeline sinh giọng, ASR đối chiếu hoặc dịch vụ chấm phát âm. Chưa kiểm tra giọng trẻ thật; hash/transcript không chứng minh độ rõ hoặc phát âm chuẩn.

20/11/2026: thinkingSpeech hiện85câu/giọng. Bỏ câu đọc sau từng ô Sudoku khỏi inventory runtime, đổi prompt/hint Sudoku để nói rõ chạm ô trước. Thêm independentTryLine cho lượt tự thử sau sai/gợi ý (dùng chung cả vần). Sinh bằng generate-thinking-voices.py bac|nam; không đổi vần/voice khác. Các level dưới30 dùng prompt/hint đã có, không đọc những số hai chữ số bằng cơ chế chạm đếm9số cũ. WAV bỏ dùng giữ trên đĩa để migration/cache, manifest chỉ liệt kê runtime hiện tại.

## Bổ sung5vần — 20/11/2026

.tools/generate-five-rhyme-voices.py bac|nam bổ sung im/chim/tim,it/vịt/mít,ut/bút/nút,uc/cúc/trúc,oc/cóc/sóc, bảo toàn hash file cũ. North Trúc Ly tăng39→54mẫu; Nam37→52. North ép im=ˈim.,it=ˈiɜt̪.,ut=ˈuɜt̪.,uc=ˈuɜc.,oc=ˈɔɜk.; sea-g2p mặc định trả aɪm/ɪt/ʌt/ʌk/ɑːk nên không dùng. South phát ít/út/úc/óc cho vần đóng. Runtime vẫn0.82 giữ cao độ.

Generate-spelling.py đọc cả lesson.js và phonics-spelling.js;30kếhoạch thay15. Token mới i/u cần ép i/u tiếng Việt thay tên chữ tiếng Anh, vít giữ âm sắc trước nặng/vịt, các token chờ/trờ/vờ lấy tiếng Việt. Cache token .tools/spelling-tokens giữ local, WAV runtime và manifest nằm audio/spelling. Chạy mẫu từ trước rồi spelling để dùng lại mẫu đúng. Portable validate-spelling kiểm tra đủ nguồn/sample/hash/phonemes; kiểm tra tệp không thay thế nghe giọng thật.

Hai bước: thinkingSpeech tăng85→94câu/giọng, gồm7hướng dẫn theo câu và2gợi ý theo dạng. generate-thinking-voices.py bac|nam bổ sung file thiếu, giữ file cũ. Mỗi swap đọc rõ thứ tự hai lượt theo tên đồ vật; hướng dẫn cờ/robot đọc cả chi tiết cần giữ. Không đọc tên ID hoặc tự mô tả đáp án cuối.

Chuyện số: thinkingSpeech94→103câu/giọng (7prompt/2hint). Lời đọc nêu rõ tổng, thứ tự ra/vào hoặc bớt/thêm, và điều kiện không vật nào bị mang đi ở câu bóng. Không đọc số kết quả trước khi bé trả lời. generate-thinking-voices.py bac|nam bổ sung đúng file thiếu, giữ hash cũ.

Tổ chức toán theo độ dài: thinkingIntro/Complete đã đổi thành câu chung “một lượt ngắn”/“những cánh hoa”, không nói7. generate-thinking-voices.py bac|nam chỉ sinh2WAV mới/giọng; manifest vẫn103câu. Lời chung đúng cả run cũ7/5và run mới3..6, không cắt nối số trong giọng. WAV bảy câu cũ giữ trên đĩa nhưng không thuộc inventory runtime hiện hành.

Sửa một điểm: thinkingSpeech hiện111câu mỗi vùng; bổ sung8WAV Bắc/Nam, không ghi đè clip cũ. Khi repo đổi sang VuonBeKhamPha cần cập nhật editable vieneu finder trong venv local. Sinh VoxCPM2 dùng OMP/MKL/OPENBLAS_NUM_THREADS=4, giữ32bước và tham chiếu giọng Nam cũ.


## Vần ai — 22/11/2026
.tools/generate-eleventh-rhyme-voices.py bac|nam chỉ thêm3mẫu ai/tai/chai; Bắc ép ai=ˈaːj., tai=t̪ˈaːj., chai=tʃˈaːj. theo phonemizer. Sau đó generate-spelling.py bac|nam tạo33kế hoạch, tái dùng token đã có. Đối chiếu mọi hash WAV cũ với HEAD sau chạy: giữ nguyên. Mẫu Bắc57/Nam55; mỗi miền3clip đánh vần mới. Kiểm tra metadata/hash và luồng trình duyệt không thay thế nghe xác nhận chất lượng giọng.


## Ba dạng theo ảnh — 22/11/2026
thinkingSpeech tăng111→128đoạn/miền, thêm hướng dẫn/hint/success ghép mảnh, đếm khối và ghép từ, cùng8tên tranh. generate-thinking-voices.py bac|nam chỉ sinh WAV thiếu; mẫu giọng giữ Trúc Ly/Thỏ Nam. Tên tranh mới được đưa vào inventory chung để audioFile() tìm đúng file, không fallback sang browser TTS. Giữ hash các111đoạn cũ. Metadata/hash không chứng minh chất lượng giọng qua nghe.
