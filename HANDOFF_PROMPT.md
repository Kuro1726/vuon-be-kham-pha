# Prompt chuyển sang tài khoản/máy khác — Vườn Bé Khám Phá

Sao chép phần bên dưới vào cuộc trò chuyện mới. Đính kèm ZIP source-and-tools cùng phiên bản nếu muốn tiếp tục đúng bản mở rộng đang có ở máy cũ. Không cần mang model/venv/Chrome profile để chạy game.

---

Bạn tiếp tục phát triển game web **Vườn Bé Khám Phá** của tôi. Tôi nói tiếng Việt. Máy này chưa cài gì về project; hãy kiểm tra công cụ thực tế rồi chủ động thiết lập và chạy project, đừng chỉ đưa kế hoạch. Nếu không có quyền/công cụ thao tác máy, nói rõ khả năng hiện có và bước cần tôi hỗ trợ.

## 1. Nguồn mã và trạng thái bàn giao

- Repo GitHub private: https://github.com/Kuro1726/vuon-be-kham-pha
- Web chính: https://vuon-be-kham-pha.pages.dev/
- Project/URL cũ vuon-van.pages.dev đã xóa theo yêu cầu người dùng ngày20/11/2026; không tạo lại.
- Main đã push trước lượt mở rộng: `d2c14e4790525d0d2c3995a6e0afead0a8f842d7` (Improve preschool gameplay, rainbow UI, and regional voice controls).
- Nhánh hiện tại là `main`, các thay đổi toán/Sudoku đã merge. Kiểm tra remote HEAD và file thực tế; không dựa vào ZIP hoặc SHA cơ sở cũ.
- Tại máy cũ thư mục đúng là `C:\Anhtupham\job\VuonBeKhamPha`; PixelFlowClone là project khác, không đặt code Vườn Bé Khám Phá vào đó và không áp quy tắc Unity cho web này. Máy mới chọn một thư mục riêng có quyền ghi, ví dụ `C:\Projects\VuonBeKhamPha`.
- Nếu có quyền GitHub, clone repo trước rồi giải nén ZIP vào gốc repo, giữ `.git` của clone. ZIP không chứa `.git`, credentials, cookies, profile trình duyệt, venv hay model weights. Nếu repo/private chưa truy cập được, hỗ trợ đăng nhập bằng account có quyền; không yêu cầu tôi dán token/mật khẩu vào chat.
- Main chỉ kết nối project Cloudflare Pages vuon-be-kham-pha, tự deploy khi push main. Project vuon-van đã xóa. Repo đã đổi tên, giữ nguyên repository ID/lịch sử/private. Không tự tạo site/DNS mới hoặc bật dịch vụ trả phí. Chỉ báo deploy xong khi kiểm tra thấy bản online đã cập nhật.

## 2. Chạy lần đầu

Đọc `AGENTS.md`, `DESIGN.md`, `docs/PLAY_REVIEW.md`, `docs/VOICE_PIPELINE.md` và `HANDOFF_PROMPT.md` trong source mới trước khi sửa.

Game là HTML/CSS/JavaScript tĩnh, không Unity, không React, không cần npm build, tài khoản, API key hay TTS runtime để chơi. Chạy HTTP server tại gốc (ví dụ `python -m http.server 4173 --bind 127.0.0.1`) rồi mở http://127.0.0.1:4173/. Kiểm tra/cài Git, Python hoặc cách phục vụ static phù hợp máy thực tế; không mở file:// rồi coi lỗi SVG/audio là lỗi game.

Để QA đúng security headers dùng `python .tools/serve-ui-check.py` tại 127.0.0.1:4174. `_headers` là cấu hình Cloudflare, server Python cơ bản không tự áp dụng nó.

ZIP có các script custom trong `.tools/`. Skill, thư viện và model không nằm trên GitHub vì gitignore. Chỉ cài thứ cần cho việc hiện tại, tất cả trong project. Không cài model AI chỉ để sửa HTML/CSS hoặc chơi WAV có sẵn.

## 3. Sản phẩm và nội dung hiện tại

- Cho bé khoảng 4 tuổi CHƯA BIẾT ĐỌC, học làm quen vần qua nghe, tranh, đối chiếu mẫu và chạm. Bé ở Nghệ An nhưng tôi muốn giọng Bắc rõ; không tự chuyển sang giọng Trung vì địa phương.
- 5 vần: an, am, en, at, on. Tiếng/tranh: bàn/đàn; cam/thảm; đèn/sen; bát/quạt; nón/lon. Tranh nhiễu mèo/cua cũng phải có tiếng đọc. Dấu thanh khác dấu mũ/trăng; ví dụ đèn và kén vẫn vần en, bên là ên.
- Ngân hàng mỗi vần giữ10 ID migration nhưng9 câu đang dùng/8kiểu. Đã bỏ nghe chọn giữa hai loa; ID cũ :listen nghỉ dùng và chuyển thành word-picture cho bản lưu cũ.
- Lượt mới chọn 5 kiểu khác nhau theo nhóm dễ/nghe/nhận diện/ghép/thử thách. Tối đa một câu lật thẻ/chọn đôi. Không random khó dễ vô trật tự. Lượt đang dở tiếp tục đúng bộ cũ.
- Điền chữ chỉ 2 lựa chọn; ghép chữ 3 lựa chọn, chỉ chạm. Không ép kéo thả chính xác, không tính giờ, không phạt sai hoặc mất hoa. Hoàn thành lượt KHÔNG phải chứng nhận bé đã thuộc vần.
- Giao diện mới nhất là trang trại toàn màn xuyên suốt (nhà kho, vườn cây, ao sen, hàng rào, luống đất/biển gỗ). `farm.css` tải sau style.css; `farm.js` dừng chuyển động khi ẩn tab. Nền WebP ngang/dọc tại assets/farm; PNG nguồn chỉ local. Câu hỏi/mở bài/đúng/kết thúc đều là bảng gỗ trong cùng cảnh, Thỏ đứng cạnh; bướm/gà chỉ hiện trang chính/cuối lượt. Nhật ký nằm trong cài đặt âm thanh mở từ bánh răng ở thanh trên, có cuộn riêng; không làm bảng nổi che cảnh. Trang chính có cây/hoa/biển vần, một đường đất uốn lượn nối các điểm vần đánh số. Cả nền, đường và đồ vật nằm trong `.farm-trail` và di chuyển cùng nhau qua camera `#choices` toàn màn. Vuốt cảm ứng hoặc giữ chuột kéo; không snap/chia nhóm luống/trang; có phím/mũi tên và nhớ vị trí. Thêm nhiều vần không được kéo dài danh sách trang chính. Mầm/cây/hoa và chấm tiến độ phân biệt mới/đang chơi/đã hoàn thành lượt. Màn thấp 320×568 thu gọn để thấy điều hướng.

## 4. Những quyết định UI/UX phải giữ

- Bảy sắc cầu vồng tươi sáng, font Nunito mềm, Thỏ cùng phong cách SVG local. Cầu vồng thuộc nền trang trại mới; ẩn trời/đồi cũ trong meadow, giữ Thỏ/hoa tương tác. Không đổi sang một màu/dashboard vì skill gợi ý mặc định.
- **Chạm trực tiếp vào Thỏ lớn trong cảnh để được giúp** (`#help` là button thật, có bàn tay gợi ý); đã bỏ nút chữ “Thỏ giúp con”. Lần đầu có lời “Nếu con cần giúp, chạm vào Thỏ nhé!”. Thỏ gợi ý, không tự trả lời và không trừ tiến độ.
- Mẫu luôn thấy được; chạm thẻ mẫu để nghe riêng vần. “Nghe mẫu” chỉ phát mẫu âm/tên tranh, không trộn thêm lời nhắc tích. Hướng dẫn và mẫu cách nhau khoảng 550ms. Tranh/nhà/hoa nghe lại không giới hạn.
- Chạm đáp án chấm ngay, không nút xác nhận. Chọn đôi chấm đủ hai hình, sai giữ hình đúng. Đổi giọng giữ câu/lựa chọn.
- Chọn đôi có hai ô giỏ để bé thấy số tranh cần chọn; lật thẻ không tự úp nhanh theo giờ. Tranh đúng xuất hiện trước nút đi tiếp và có thể chạm nghe lại. Cuối lượt có ba hoa/tiếng để khám phá, nút nghỉ, không tự kéo bé vào bài mới.
- Cursor lá và vệt lá dày/rõ khắp trang; mọi chạm cả khoảng trống có cánh hoa. Không chặn thao tác, tự dọn hiệu ứng, tôn trọng reduced motion. Summary nhật ký/cài đặt vẫn giữ cursor lá.
- Mỗi bấm nút có SFX, kênh riêng không ngắt voice; bấm khoảng trống chỉ 25% mức nút thông thường, nhỏ thêm khi đang có lời đọc. Không phát đôi chuột/cảm ứng, tắt âm thanh phải im.
- Giọng/âm lượng nằm trong details mở rộng dành cho phụ huynh để không chiếm màn chơi. Điều khiển tối thiểu 44px, có nhãn/focus, chữ 200% không tràn ngang.

## 5. Voice hiện tại — rất quan trọng

- Bắc mới: **Trúc Ly**, preset nữ/Bắc của **VieNeu-TTS v3 Turbo**, SDK 3.8.5. Tôi nghe hai mẫu rồi CHỌN “Dùng Trúc Ly” ngày 20/11/2026. Bộ game nằm ở `audio/bac/voice-manifest.json`, 39 WAV, nhịp chậm nhẹ 10% giữ cao độ. Mẫu đã chọn: `voice-samples/vieneu-bac-truc-ly.wav`.
- Tôi đã loại hai mẫu VoxCPM2 mô tả Hà Nội 1/2 vì vẫn không ra Bắc. Thỏ Nhẹ cũ cũng bị nhận xét nghe lệch vùng; file `voice-samples/tho-nhe.wav` và root WAV cũ chỉ là lưu trữ/khôi phục, không dùng lại mặc định hoặc gọi là giọng Bắc mới.
- Nam: Thỏ Nam, VoiceStudio/VoxCPM2, tham chiếu `voice-samples/tho-mien-nam.wav`, bộ 37 WAV tại `audio/nam/voice-manifest.json`. Chưa có xác nhận nghe chất giọng Nam từ tôi. Bộ Nam dùng hai lời khen rõ thay cho hai câu quá ngắn chưa ổn định.
- `audioFile()` băm FNV-1a từ nguyên văn có dấu; lời đọc vào `audio/bac` hoặc `audio/nam`, `cue:` luôn dùng root `audio/`. Không trộn file Bắc vào Nam để che thiếu audio.
- **Cạm bẫy G2P:** VieNeu có thể đọc an/am/at/cam đứng riêng như tiếng Anh (æ). Đã ép phoneme tiếng Việt trực tiếp qua engine với cùng preset Trúc Ly; xem docs/VOICE_PIPELINE.md và script fix-vieneu-rhyme-pronunciation.py. Không thay bằng file nối “vần...”/“bấm dấu tích” vào âm mẫu. Không bỏ bước này khi tạo lại.
- Đổi giọng Bắc/Nam chỉ lưu lựa chọn và dừng giọng cũ, KHÔNG tự phát. Chỉ “Nghe thử” mới phát preview. Âm lượng giọng 0–100%, mặc định 100%, lưu riêng, cập nhật ngay khi đang nói. Không đổi âm lượng SFX/nhạc theo thanh này.
- Tôi muốn giọng tổng hợp nhẹ, thân thiện, có cảm xúc, bớt AI; không phải giọng người quen và không muốn bị yêu cầu tự ghi âm. Không tự đổi thoại khi tôi chỉ góp ý chất giọng.
- Voice được tạo sẵn local rồi đóng gói WAV; game không gọi API trả phí. Không tải cả hệ TTS nếu chỉ cần chỉnh UI. ASR chỉ rà nội dung, không chứng minh phát âm/vùng miền/tự nhiên; đừng nói đã nghe nếu chỉ xem waveform/transcript.

## 6. Nhạc, lưu trữ và bảo mật

- Nhạc Web Audio gốc trong music.js, mặc định bật mỗi lần mở web; nếu trình duyệt chặn autoplay, phát ngay ở lần chạm/phím đầu. Tắt chủ động không được bị thao tác khác bật lại. Mức nhạc 0–100% mặc định 80%, nhớ mức; giảm còn 22% khi có voice, tắt trong câu hỏi và khi ẩn tab. Không cố vượt chính sách trình duyệt.
- Nút “Âm thanh” điều khiển voice + SFX; nhạc có nút riêng. Lời khen pop/bloom/finish và cánh hoa lấy cảm hứng cảm giác thưởng Block Blast nhưng âm/art được tạo riêng.
- `vuon-van:round-v2:<vần>` lưu ID bộ 5 câu, số câu xong, thứ tự đáp án, lựa chọn, chữ ghép, thẻ lật và gợi ý. Khôi phục đúng bộ, kể cả dở câu đầu. Dấu completed/progress cũ giữ để không mất hoa an/am. Chơi lại không xóa thành tích cũ. localStorage bị chặn thì giữ trong phiên bằng Map.
- Ngân hàng hiện dành cho vần 2 ký tự; muốn thêm 3 ký tự phải cập nhật ghép/ô/khôi phục. Xét migration/version khi thay ngân hàng.
- Nhật ký chơi opt-in local tối đa 200 lượt, xuất CSV; không gửi dữ liệu bé lên server, không có trang quản trị tập trung. Tiến độ/nhật ký máy cũ không tự đồng bộ sang máy mới.
- Giữ `_headers`: CSP tự-host, connect-src none, chặn iframe, camera/mic/geolocation. Không tùy tiện nới CSP để né lỗi hoặc cài analytics cho trẻ.

## 7. Skill/công cụ và cách cộng tác

- Chủ động dùng/cài công cụ phù hợp việc lặp lại TRONG PROJECT; tôi không muốn phải nhắc cài từng lần. Công cụ mới cần nói ngắn vì sao chọn, đọc nguồn chính thức, không dựa riêng số sao và không tự trả phí.
- Có thể khôi phục skill từ nguồn trong AGENTS.md: Impeccable (critique/audit), frontend-dev MiniMax (UI/motion), UI UX Pro Max (touch/mobile/a11y), Taste Skill, karpathy-guidelines. Giữ kiến trúc/rainbow/Nunito theo yêu cầu của tôi, không theo mặc định framework/one-accent của skill.
- HyperFrames đã từng cài 0.9.70 để làm video/timeline khi cần, chưa cần đưa nó vào runtime game. VieNeu mới cài để sửa Bắc vì có preset vùng miền thật; VoiceStudio cho bộ Nam cũ. Không cần cài mọi repo tôi star nếu không dùng.
- Tôi cho phép tham khảo ChatGPT web/Gemini khi hữu ích. Khi dùng web, dùng Chrome/profile tôi đang có nếu có công cụ phù hợp, không tự mở phiên riêng rồi bắt đăng nhập lại; không giả vờ đã tham khảo. Bản phản biện hai lượt và các giả thuyết cho bé ở docs/PLAY_REVIEW.md. Không cần truy cập lịch sử chat cũ để tiếp tục.
- Tự làm tiếp các bước đã được giao, kiểm tra và sửa lỗi, chỉ hỏi khi thiếu thông tin thật sự hoặc cần hành động trả phí/phá hủy. Tôi không thích hỏi xác nhận lặp lại cho việc đã cho phép. Nói tiếng Việt ngắn, rõ, không hứa suông.

## 8. Kiểm chứng và bước bắt đầu

Các kiểm tra chính có trong ZIP:
- check-expanded-game.cjs: 5 vần × 10 kiểu, trả lời sai/trợ giúp, 5.000 bộ ngẫu nhiên, deck/thứ tự/chữ dở giữ qua reload, phân trang, 25 bố cục.
- check-expanded-audio.cjs: 39 Bắc + 37 Nam, hash/HTTP, mọi đáp án đúng lẫn sai đều tải được audio, phát thật, đổi giọng im lặng, âm lượng, 10 lượt hoàn chỉnh, dữ liệu bị chặn.
- check-expanded-edge.cjs: cảm ứng qua trình duyệt, chữ 200%, giả lập 25 vần giữ chiều cao map, bàn phím/reduced-motion, nhật ký.
- check-button-sound.cjs và check-music-autoplay.cjs cho hành vi âm thanh.

Dùng Chrome test riêng, không sao chép cookies/profile người dùng. QA scripts cần puppeteer-core 25.18.1 ở `.tools/hyperframes/node_modules` (tên thư mục lịch sử, không cần cài HyperFrames để test). Cài bằng `npm install --prefix .tools/hyperframes --ignore-scripts puppeteer-core@25.18.1` khi cần. Điều chỉnh đường dẫn Chrome Windows trong script theo máy/OS. Không coi mọi script cũ giả định 2 vần/5 câu cố định là gate đúng của bản mới.

Chưa kiểm thử trên bé thật hoặc thiết bị iOS/Android thật; mô phỏng trình duyệt không chứng minh hiệu quả học/giữ chân.

Bắt đầu bằng việc kiểm tra source/ZIP/công cụ, mở game local cho tôi xem, kiểm tra đúng5 vần,9 câu đang dùng/8kiểu mỗi vần và Trúc Ly. Sau đó nói ngắn tình trạng đã khôi phục và làm tiếp yêu cầu mới của tôi; đừng tự chọn một kế hoạch lớn khác hoặc đẩy main khi tôi chưa yêu cầu.

QA trang trại: `.tools/check-farm-world.cjs`, 5 giai đoạn × 5 viewport, nền responsive, không tràn ngang, nút tối thiểu 44px và reduced motion.


Bản đồ mới nhất là con đường vần uốn lượn hoà vào nền toàn màn, không phải nhóm 4 luống. `assets/farm/props-atlas.webp` có cây/ao/nhà kho/mảng đất/cỏ cùng art với nền; `characters-atlas.webp` có Thỏ/gà/bướm, SVG chỉ cắt atlas raster; phản ứng lá/sóng/sao, Thỏ/gà/bướm nhún. QA: `.tools/check-farm-trail.cjs`; `check-farm-pan.cjs` là bản cũ đã thay thế.

Bản thống nhất giao diện mới nhất: dùng nền `assets/farm/world-map.webp` (không có cổng/hàng rào chắn điểm vần), thanh HUD kem duy nhất, tiến độ desktop ở giữa thanh/mobile giữa hai mũi tên. H1/lời nhắc màn chính chỉ cho accessibility; gợi ý kéo ở cạnh Thỏ. `farm.css` đã viết lại thống nhất, không khôi phục các lớp override bản cũ. #observer nằm trong #audio-settings. Bướm/gà được gắn vào world để cuộn cùng cảnh; reset phải đưa chúng ra TRƯỚC xóa camera children. Hoa tiến độ cũng dùng atlas art nhưng giữ DOM petal/flowerCenter cho logic và phần thưởng.

Tương tác mới nhất: farm-sound.js + audio/farm có 8 WAV (gà con thật CC0, nước/lá/gỗ/chân/cánh foley local; SOURCES.md/manifest đi kèm). Hồ không nhảy, sóng nằm trong nước; cây đung đưa quanh gốc, lá rơi local. Không dùng button:active làm lệch hit target. Hiệu ứng đi cùng world, một sound channel, giảm dưới lời đọc, mute/đổi màn/ẩn tab dừng ngay. Kéo không phát click hoặc kích hoạt vật, hướng dẫn tự ẩn khi bé đã kéo. QA .tools/check-farm-play.cjs; generation .tools/make-farm-sounds.py (numpy/soundfile/imageio_ffmpeg chỉ cần nếu tạo lại; chạy game dùng WAV có sẵn).


Khu Toán tư duy: thinking.js/thinking.css, 4 nhóm/33 câu gồm cộng trừ ≤5 và mật mã ≤8. Giữ tách tiến độ với 5 vần. Đọc mục Khu Toán tư duy trong DESIGN.md; QA check-thinking-game.cjs và check-thinking-flow.cjs.

Cập nhật mới nhất: mỗi lượt toán 7 câu, học vần 5 câu; migration tự nối thêm 2 câu cho lượt toán 5 câu đang dở. Hai giọng toán có 72 câu/manifest. Kiểm tra check-math-seven.cjs.

Sudoku hình 5×5 đã thêm làm nhóm toán thứ năm (7 bảng; Latin square hàng/cột, không ô vùng). QA check-sudoku.cjs. Audio toán hiện 76 đoạn/giọng.

Đã thêm Cài đặt → Tiến độ chơi → Reset toàn bộ level (xác nhận Reset tất cả). Xóa hoa/progress/deck ở cả hai khu, giữ tùy chọn và nhật ký. QA check-reset-progress.cjs; tách biệt với nút Chơi lại bài.

Sudoku: mỗi bảng đã tăng lên 11 ô trống cần điền từng ô, giữ 14 ô cho sẵn; có bộ đếm x/11. Mẫu cũ được mở rộng không xóa ô đã điền.

Cập nhật độ khó: 68 câu/bảng toán (13/16/16/16/7), ưu tiên challenge trong lượt mới; toán hai bước đến 9, mật mã ba ký hiệu. 85 audio/giọng. Sau clone chạy node tests/validate-thinking.cjs.

## Cập nhật mới nhất cần giữ

Đọc README và mục Cập nhật trải nghiệm bé trong DESIGN trước các hướng dẫn lịch sử. Home Screen iPhone có manifest/icon/meta và hướng dẫn, tab thường vẫn có thanh Safari. Hai khu có nền khác nhau. Giọng runtime0.82 giữ cao độ; đánh vần chỉ sau đáp án đúng,15kế hoạch/giọng. Đúng có applause tổng hợp/confetti, sai có chime nhẹ. Local recording/playback6giây, chỉ bấm mới xin micro, không upload/chấm tự động; người dùng đã chọn chưa dùng dịch vụ. Không bật Apple/Siri/Azure. QA mới check-child-flow/check-child-platform và3portable test; expanded game/audio là script cũ có giả định xác nhận.

Mở bài hiện tại: chạm level vào câu đầu ngay, không có bước Start bắt buộc. Lượt vần mới có match rồi word-picture trước3kiểu khó hơn; giữ thứ tự lượt cũ. Mẫu vần không là nút trong câu đang làm; Nghe mẫu vẫn dùng được. Có bàn tay vùng đáp án2câu đầu, Chơi tiếp lớn ở trên các phần tùy chọn. Người dùng đã cho bé4tuổi thử và báo vướng màn chào; chưa đánh giá lại bản mới. QA check-quick-start.cjs.

Cập nhật toán mới nhất:7nhóm/82câu, thêm Mật mã2/Cộng trừ2(<30),7câu/level; tổng12level. Sudoku5,5,6,6,7,8,9ô, tự chọn/sửa, chỉ kiểm tra cả bảng, không tự chọn ô/đọc khen lặp. Sai/dùngThỏ ở dạng khác thì thử lại cùng câu với thẻ đổi chỗ trước khi thưởng; needsIndependentTry phải persist. Đọc mục mới nhất DESIGN thay quy tắc Sudoku11ô cũ. QA check-thinking-reasoning/validate-thinking, oldcheck-sudoku cần cập nhật.

Mới nhất:10vần (an/am/en/at/on +im/it/ut/uc/oc),5câu/lượt,90câu đang dùng;10tranh SVG mới, Bắc54mẫu/Nam52mẫu và30kếhoạch spelling/giọng. Tổng17level gồm7toán. Không đổi vần cũ/keys. QA check-new-rhymes, child-flow90cases, validate-spelling10.000deck; pipeline bổ sung/âm vị và giới hạn xác minh ở docs/VOICE_PIPELINE.md.

Bổ sung ảnh mới: level Hai bước7câu(2đồ chơi/2đổi bạn/2cờ/1robot), nâng toán lên8nhóm/89câu, tổng18level. Model chỉ hiện ban đầu+2thao tác, không lộ trạng thái sau bước1. Đổi đồ vật theo danh tính hiện tại, giữ thuộc tính không yêu cầu đổi. ThinkingSpeech94câu/giọng; QA check-two-step+validate-thinking. Giữ đủ5vần mới của cùng đợt cập nhật.

Mới nhất: Chuyện số7câu theo4dạng(dâu2lượt,xe ra/vào,bóng bị che,xu trong túi), tăng toán9nhóm/96câu,tổng19level. Không hiện sẵn kết quả/vật bị che, dùng pictograph đúng số lượng. ThinkingSpeech103câu/giọng; QA check-number-stories+validate-thinking, map/reset đã mở rộng9nhóm/19level.

Mới nhất: Nhìn từ trên xuống là level thinking-top-view riêng,7câu số tầng2,3,3,4,4,5,5, tối đa5. Màu dưới→trên bằng vòng ngoài→trong. Tower5tầng sửa widthstep35 để không âm, zoom riêng cho level mới. Tổng10nhóm/103câu toán,10vần,20level. Tái dùng audio tháp cũ. QA check-top-view/validate-thinking/map/reset20level.

Mới nhất: toán đã tổ chức3phần, đọc docs/MATH_STRUCTURE.md làm nguồn chính. Goal mới observe5/logic5/top-view5/arithmetic6/stories4/arithmetic-305/codes5/two-step4/codes-advanced4/sudoku3 (19–21ô). Lượt dở7/5cũ giữ nguyên, không append/cut; completion theo runlength, giữ flower/cache. Nav3nút nhảy camera trong cùng bản đồ, có nhãn số câu. Các số7trong lịch sử không còn là goalcốđịnh. QA validate-math-paths/check-math-paths thay các gatehardcode7.

Chống dò mới: chooseIndependentQuestion chuyển sang câu tương đương khi có thể; draft practiceQuestionId giữ deck gốc. Không gạch loại thẻ sai/giữ nửa cặp đúng; UI hấp thụ tap burst650ms. QA tests/check-independent-practice.cjs. Chi tiết hiện hành trong AGENTS.md mục Giảm bấm mò.

Mới nhất: thinking-one-detail Sửa một điểm (7câu,4câu/lượt,2mũ/2túi), nằm sau Tìm bạn. Model target color/bow/dots; khoảng cách đáp án1, nhiễu2/3. Tổng11nhóm toán/110câu/21level;111thinkingSpeech/giọng. Đọc AGENTS.md và docs/MATH_STRUCTURE.md.

Mới nhất: bỏ thu âm sau kết quả (không load reading-practice.js). Đánh vần chỉ cho từ cụ thể của câu, cả10vần; không fallback sang vần/từ đầu lesson. Câu tập đọc riêng đang chờ chọn phương án miễn phí/nơi xử lý, chưa bật ASR/Azure. tests/check-word-specific-spelling.cjs là gate90câu cho hành vi mới.


## Cập nhật hiện hành — 21/11/2026

Người dùng chọn Đọc từ cho Thỏ nghe bằng nhận giọng trình duyệt, biết giọng có thể gửi tới dịch vụ hãng. reading-question.js dùng SpeechRecognition/webkitSpeechRecognition vi-VN, không MediaRecorder/upload API riêng/lưu bản ghi hoặc transcript vào storage/nhật ký. Chỉ khởi động khi bấm mic; dừng lời mẫu/cue trước nghe; abort khi rời màn, nghe mẫu, ẩn tab hoặc hết thời gian. So khớp đúng toàn bộ từ NFC có dấu; không phải điểm phát âm chuẩn. Sai phải luyện độc lập theo luồng chung; im lặng/lỗi không thưởng hoa. Không hỗ trợ hoặc lỗi quyền/dịch vụ có câu tranh thay thế cùng từ, không tự đánh dấu đúng.

Mỗi vần có12ID (1retired,11active),9kiểu. Lượt mới vẫn5câu: match→word-picture→sort/water→missing/build/memory/pair→read-word. Ưu tiên từ đọc khác câu tranh. Thêm2câu đọc mỗi vần; không đổi ID/deck/draft cũ. Lời hướng dẫn learningSpeech3đoạn/miền. Đánh vần chỉ từ thực sự của câu, không fallback vần/từ đầu; không còn recorder sau kết quả.

Scenery không còn tự ẩn khi đi sau HUD/Thỏ. Gà đi ở dải50% và căn giữa khoảng ngang, tách khỏi ao ở79%. Khu vần giữ cây/ao; khu Toán dùng tháp/vòng hình học với hiệu ứng sao. Thỏ ngoài vườn để chào/nhảy, có chú thích; trong bài vẫn là trợ giúp. Không sửa nhạc nền.

QA:20từ đọc dùng recognizer giả (không bật mic thật), sai/quyền bị từ chối/không hỗ trợ/lưu retry/kết quả muộn/4layout;193câu không giọng hồi quy,90câu chỉ đánh vần đúng từ;88vị trí bản đồ và144vùng an toàn. Chưa xác minh chất lượng nhận giọng bé trên iPhone thật. Các mục cũ nói chưa bật ASR hoặc ẩn scenery/9câu8kiểu đã bị thay thế bởi cập nhật này.
