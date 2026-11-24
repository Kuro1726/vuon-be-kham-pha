# Vườn Bé Khám Phá

## Quy tắc push GitHub

Chỉ push lên GitHub khi người dùng yêu cầu rõ ràng cho lần push đó. Yêu cầu sửa code, chạy kiểm tra hoặc tạo commit chỉ cho phép làm việc cục bộ. Yêu cầu push trước đây chỉ áp dụng cho lần đã yêu cầu.

## Hiện trạng áp dụng

Game có 25 vần, 1 bài ghép từ theo tranh và 23 nhóm toán (202 câu/bảng toán), tổng 49 level. Mỗi lượt vần 7 câu; ghép từ 5 câu; toán 3–6 câu/bảng theo level. Quy tắc chính tại docs/MATH_STRUCTURE.md; lượt đang dở và tiến độ 5 câu cũ vẫn được giữ nguyên. PWA hỗ trợ chạy offline qua `sw.js` (Network-first cho code, Cache-first cho media/audio, `_headers` giữ `connect-src 'none'` cho toàn trang và `connect-src 'self'` + `Cache-Control: no-cache` riêng cho `/sw.js`; khi sửa đè ảnh/audio cũ không đổi `?v=...` cần tăng `CACHE_NAME` trong `sw.js`). Bài tập đọc `read-word` dùng `SpeechRecognition` có `settleTimer` chốt nhanh và thông báo bật mạng khi offline/lỗi mạng. Các mục bổ sung bên dưới ghi lại lịch sử; khi số lượng cũ khác nhau, dùng hiện trạng này và mục cập nhật mới nhất. ID/progress cũ phải giữ nguyên.

## Tham khảo công cụ khi phù hợp với nhiệm vụ

- [Vercel Skills](https://github.com/vercel-labs/skills) để tìm, cài và quản lý skill dùng lại. CLI local tại .tools/skills/node_modules/.bin/skills.cmd (1.9.0). Đã cài find-skills tại .agents/skills/find-skills. Chạy CLI từ thư mục gốc Vườn Vần. Các skill cài thủ công trước đây được liệt kê nhưng chưa được chuyển sang quản lý bằng skills-lock.json.

- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) để tra và kiểm tra màu, vùng chạm, khả năng tiếp cận hoặc tạo bộ gợi ý thiết kế khi chỉnh nhiều màn. Skill local: `.agents/skills/ui-ux-pro-max`.
- [Impeccable](https://github.com/pbakaus/impeccable) để phản biện trải nghiệm chơi (critique) hoặc rà khả năng tiếp cận, bố cục màn hình nhỏ và hiệu năng (audit).
- [Hallmark](https://github.com/Nutlope/hallmark) cho lượt chỉnh thiết kế tổng thể hoặc khi cần tìm chủ đề thị giác nhất quán. Repo có hướng dẫn dùng với Codex.
- [unslop](https://github.com/heydamir/unslop) để tham khảo khi chỉnh một màn đã có nhưng trông rập khuôn. Repo có hướng dẫn dùng với Claude Code và Codex.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) khi cần định hướng minh họa hoặc rà bố cục trong trình duyệt ở nhiều kích thước.
- [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) để tham khảo nguyên tắc thay đổi nhỏ và kiểm chứng hành vi. Repo có hướng dẫn tích hợp Claude Code và Cursor.
- [Agent Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) khi có nhiều đầu việc độc lập cần quản lý song song qua worktree và PR.

- [frontend-dev](https://github.com/MiniMax-AI/skills/tree/main/skills/frontend-dev) cho chỉnh UI/UX, vùng chạm và hiệu ứng. Skill local: `.agents/skills/frontend-dev/SKILL.md`. Giữ theme 7 sắc cầu vồng, font Nunito và kiến trúc HTML/CSS/JS hiện có theo yêu cầu người dùng; không tự chuyển sang React/Tailwind chỉ vì mặc định của skill. Quy tắc giao diện/âm thanh nằm tại `DESIGN.md`.

- [HyperFrames](https://github.com/heygen-com/hyperframes) khi làm video mở bài, đoạn chúc mừng hoặc minh họa có timeline. Đã cài CLI và 6 core skill bản 0.9.70. Đọc `.agents/skills/hyperframes/SKILL.md` trước khi làm video; thiết lập và giới hạn tại `.tools/hyperframes/README.md`. Mặc định dùng local; tính năng trả phí cần được người dùng cho phép.

Tự cân nhắc các repo trên khi đúng loại công việc. Đây là danh sách tham khảo theo nhu cầu của dự án.


## Trạng thái game và quy tắc cần giữ

- Đọc DESIGN.md trước khi sửa. Hiện có 10 vần an/am/en/at/on/im/it/ut/uc/oc, 9 câu đang dùng/8 kiểu mỗi vần (10 ID gồm câu nghỉ dùng để giữ migration) và một lượt ngẫu nhiên có kiểm soát gồm 5 kiểu khác nhau. Giao diện toàn màn là trang trại qua farm.css/farm.js/assets/farm; câu hỏi nằm trên bảng gỗ trong cùng cảnh. Trang chính là đường vần uốn lượn dài trong cùng nền trang trại; kéo chuột/vuốt để di chuyển cả nền, đường và vật. Không chia 4 luống/trang hoặc đặt level trong một khung riêng.
- Giữ deck và trạng thái chơi dở khi reload; không xáo lại giữa chừng, không xóa hoa hoàn thành cũ. Dữ liệu lượt phiên bản 2; khi thay ngân hàng phải xét migration.
- Bé 4 tuổi chưa đọc chữ: nghe/hình/chạm là chính, có Thỏ lớn #help, không bắt kéo-thả, không tính giờ/phạt. Hoàn thành lượt không phải bằng chứng đã thuộc vần.
- Bắc mặc định hiện tại là Trúc Ly, preset VieNeu-TTS v3 Turbo SDK 3.8.5, do người dùng chọn ngày 20/11/2026. Manifest audio/bac/voice-manifest.json (54 đoạn). Người dùng đã loại hai mẫu VoxCPM2 Hà Nội 1/2 và nhận xét Thỏ Nhẹ cũ lệch vùng; không dùng lại làm mặc định nếu chưa được yêu cầu.
- Nam là Thỏ Nam, VoiceStudio/VoxCPM2, audio/nam/voice-manifest.json (52 đoạn). Thỏ Nhẹ và root WAV cũ giữ để khôi phục. cue: luôn dùng root audio, không đổi vùng.
- Quy trình giọng và lỗi G2P an/am/at/cam tiếng Anh: docs/VOICE_PIPELINE.md. Không tự bỏ bước sửa phát âm vần ngắn. Đổi vùng phải im lặng; chỉ Nghe thử mới phát mẫu. Không yêu cầu phụ huynh tự ghi âm khi họ đang yêu cầu giọng tổng hợp.
- Nhạc mặc định bật nhưng tuân thủ autoplay, tắt trong câu hỏi, voice/SFX có tắt và âm lượng riêng. Khoảng trống có tiếng ở 25% mức nút. Giữ vệt lá/cánh hoa và cursor lá trên các summary.
- QA luồng hiện tại: .tools/check-child-flow.cjs và .tools/check-child-platform.cjs; portable tests/validate-spelling.cjs và tests/validate-app-shell.cjs. Expanded game/audio là script cũ có giả định nút xác nhận, không dùng làm gate luồng mới. Công cụ/model/skill trong .tools/.agents bị gitignore; không giả định clone mới đã có. Không tự cài framework/ML để chỉ chạy web tĩnh.
- Dùng script local hoặc browser có kiểm chứng thật; không tuyên bố đã hỏi ChatGPT/đã nghe voice/đã kiểm tra thiết bị thật nếu chưa thực hiện. Mọi thay đổi cần tránh làm hỏng CSP tại _headers và nhật ký local opt-in.


- Bản đồ và trang trí: `.tools/check-farm-trail.cjs` kiểm tra đường cong/toàn cảnh/vuốt/chạm; dùng `.tools/check-farm-world.cjs` và expanded game/edge cho hồi quy. Vật tương tác không đổi tiến độ, kéo không được mở bài hoặc kích hoạt vật. `check-farm-pan.cjs` chỉ là bản nhóm luống cũ.

- Bố cục mới: farm.css là lớp thống nhất, nền học vần `assets/farm/world-map.webp`, nền toán `assets/farm/math-world.webp`; không dùng lại cảnh cổng/hàng rào cũ. Nhật ký nằm trong nút bánh răng `#audio-settings`, không nổi riêng. Khi reset camera, cứu bướm/gà trước khi xóa children của #choices.

- Tương tác cảnh: đọc mục Phản hồi đồ vật trong DESIGN.md; không áp transform :active chung lên .farm-prop. Giữ nước trong mặt hồ, cây không bật khỏi gốc. Farm sounds ở farm-sound.js/audio/farm, cùng mute, không ngắt voice; QA .tools/check-farm-play.cjs.


Khu Toán tư duy: thinking.js/thinking.css, 11 nhóm/110 câu gồm cộng trừ nhiều bước đến 9 và mật mã ≤8. Giữ tách tiến độ với 10 vần. Đọc mục Khu Toán tư duy trong DESIGN.md; QA check-thinking-game.cjs và check-thinking-flow.cjs.

Toán mới có3phần và độ dài riêng: Tìm bạn5/Sửa một điểm4/Quy luật5/Nhìn từ trên5; Cộng trừ6/Chuyện số4/Dưới305; Mật mã5/Hai bước4/Mật mã khó4/Sudoku3. Giữ deck7/5cũ, không cắt hoặc nối thêm. QA tests/validate-math-paths.cjs và .tools/check-math-paths.cjs; đọc docs/MATH_STRUCTURE.md trước khi sửa lưu/tiến độ.

Sudoku hình 5×5 nằm cuối phần Suy luận: lượt mới 3 bảng, ngân hàng 7 bảng; hàng/cột không lặp, không có ô vùng. QA hiện tại .tools/check-thinking-reasoning.cjs cho kiểm tra cả bảng, sửa hình và draft sudokuFilled/sudokuCell/boardNeedsReview; check-sudoku.cjs cũ có giả định tự điền 11 ô cần cập nhật trước khi dùng. Tổng ngân hàng toán 103 câu/bảng.

Reset toàn bộ là thao tác riêng được người dùng yêu cầu: trong Cài đặt → Tiến độ chơi, có xác nhận; xóa hoa/progress/deck cả 20 level, giữ âm thanh và nhật ký. Quy tắc giữ hoa khi Chơi lại bài vẫn áp dụng. QA .tools/check-reset-progress.cjs; không tự reset dữ liệu thật khi phát triển.

Ngân hàng Sudoku có7bảng với5,5,6,6,7,8,9ô. Lượt mới chỉ3bảng:5ô,6–7ô,8–9ô (19–21ô/lượt). Bé tự chọn ô/đổi hình, không tự chọn ô tiếp. Kiểm tra cả bảng, không chấm/bật mí từng ô. Giữ bộ đếm theo model.holes.length, nghiệm duy nhất và khả năng giải bằng single-candidate hàng/cột. Draft lưu mọi hình hợp lệ kể cả sai để sửa.

Cơ cấu lượt mới theo docs/MATH_STRUCTURE.md: Tìm bạn 3 thử thách + 2 quen; Quy luật bao phủ ma trận/dãy/vị trí; Cộng trừ 3 cộng + 3 trừ. Giữ ID/câu cũ cho draft. Kiểm tra portable: node tests/validate-thinking.cjs và node tests/validate-math-paths.cjs. Các QA lịch sử có giả định 7 câu phải cập nhật trước khi dùng.

Nền iPhone: safe-area.css xử lý inset; child-experience.css tải sau để đổi nền theo khu, root/body phải có ảnh nền, viewport-fit=cover và các inset cho HUD/Thỏ/điều hướng. Đọc mục Nền iPhone trong DESIGN.md; không hứa điều khiển hoàn toàn màu thanh Safari. QA .tools/check-safe-area.cjs dùng inset mô phỏng.

## Luồng trẻ nhỏ và ghi âm — 20/11/2026

- Tên hiển thị Vườn Bé Khám Phá; giữ origin và khóa vuon-van để không mất tiến độ. Manifest/app-mode.js/icon hỗ trợ mở từ Home Screen iPhone; không hứa giấu thanh Safari trong tab thường. Lưu trữ app cài có thể tách Safari.
- Câu nghe hai loa đã nghỉ dùng, ID :listen giữ dạng word-picture retired để migration, không chọn vào lượt mới. Không có bước chọn rồi xác nhận; chạm đáp án chấm ngay, chọn đôi chấm khi đủ hai hình; sai phải chọn lại cả cặp, không tiết lộ hình nào đúng.
- Giọng đọc phát .82 có giữ cao độ; cue giữ tốc độ gốc. Đánh vần ở phonics-spelling.js/audio/spelling chỉ sau turn.finished, cùng kết quả đúng. Không phát trước đáp án. Không xóa bản sửa âm vần ngắn.
- Hiện không còn thu âm/nghe lại sau kết quả: index không tải reading-practice.js và không có reading-practice section. Người dùng yêu cầu câu tập đọc riêng nhưng đang chọn phương án xử lý; chưa cho phép bật dịch vụ nhận giọng hoặc chấm tự động. Giữ connect-src none, không gửi giọng bé ra ngoài khi chưa chốt.
- QA micro phải dùng thiết bị giả trong Chrome riêng, không bật micro thật của người dùng. QA bố cục và safe-area mô phỏng không thay thế iPhone thật.

## Mở bài trực tiếp — phản hồi dùng thật 20/11/2026

- Người dùng quan sát bé4tuổi bấm nghe vần liên tục ở màn chào và chỉ chú ý hơn sau3câu. Đây là quan sát một lượt dùng, không phải kết luận hiệu quả học.
- Chọn level vào câu đầu ngay; không khôi phục màn Bắt đầu làm bước bắt buộc. Lượt mới có thứ tự kiểu: match,word-picture,sort/water,missing/build,memory/pair. Giữ nguyên deck/draft đã lưu.
- Mẫu vần trong câu chưa xong là span.reference-model, nghe lại qua Nghe mẫu. Không làm mẫu trông giống nút đáp án. Hai câu đầu có chỉ dẫn bàn tay ở cả vùng lựa chọn, không tiết lộ đúng/sai.
- Lời mở câu đi thẳng vào hướng dẫn/mẫu, bỏ lời chào dài trước thao tác. Đúng vẫn đánh vần sau kết quả; nút Chơi tiếp lớn, mũi tên và nằm trước các phần tùy chọn, không tự chuyển. Tôn trọng reduced motion, không khóa nút để bắt nghe hết.
- QA .tools/check-quick-start.cjs kiểm tra vào trực tiếp, mẫu tĩnh,4bố cục, giữ deck/chữ ghép dở và reduced motion. Portable validate-spelling kiểm tra thứ tự kiểu. Cần người dùng thử lại với bé để biết có giảm bấm lặp/thu hút sớm hơn hay không.

## Mốc bổ sung Mật mã/Cộng trừ và quy tắc chống dò — 20/11/2026

- Hai level mới thinking-codes-advanced và thinking-arithmetic-30, mỗi level7câu, tách tiến độ. Level cộng trừ dưới30 có4cộng/3trừ; toán hiện10nhóm/103câu. Giữ các level nhỏ trước đó. Tất cả key reset phải duyệt allLessons (20level).
- Sudoku bớt tải theo phản hồi người dùng: 5,5,6,6,7,8,9ô; lượt mới luôn dễ→khó, lượt cũ giữ ID/draft. Bé tự chọn ô, được sửa cả hình đã điền, không lời khen/tự chọn/gợi ý đúng sau từng ô. Đầy bảng mới kiểm tra hàng/cột; lỗi chỉ đánh dấu các hàng/cột có hình lặp, không chỉ ra đúng hình. Thỏ chỉ trợ giúp khi yêu cầu, không tô đáp án hình.
- Mọi dạng khác: không tự bật guided sau2lần sai. Nếu đã sai/nhờ Thỏ, chọn đúng chưa nhận hoa ngay: luyện độc lập theo mục Giảm bấm mò bên dưới: câu tương đương khác khi có, nếu không thì đổi vị trí mục tiêu. Clean pass mới nhận hoa; không mất hoa cũ/không timer/không thêm nút xác nhận. needsIndependentTry được lưu qua reload, kể cả lỗi ở chữ đầu của build. Đây là giảm dò, không chứng minh bé hiểu hay loại bỏ khả năng đoán đúng lần đầu.
- .tools/check-thinking-reasoning.cjs kiểm tra46ô/cả7bảng, hình sai reload/sửa được,14câu mới, lượt thử độc lập và16bố cục. validate-thinking portable kiểm tra82câu, số<30, nghiệm duy nhất/không cần đoán. Local check-reset-progress đã cập nhật12level. Không dùng old check-sudoku hoặc check-thinking-challenge làm gate nếu còn hardcode68/11ô/tự gợi ý.

## Năm vần mới — 20/11/2026

- Thêm im(chim/tim),it(vịt/mít),ut(bút/nút),uc(cúc/trúc),oc(cóc/sóc) sau5vần cũ, không đổi ID/thứ tự/dữ liệu cũ. Tổng10vần,100ID(90câu đang dùng),5câu/lượt. Cộng9nhóm toán là19level.
- Tranh thêm bằng SVG cùng phong cách trong garden-art.svg: bird/heart/duck/jackfruit/pen/button/daisy/bamboo/toad/squirrel. artwork() có queryversion để trình duyệt tải symbol mới.
- Âm mẫu Bắc54đoạn/Nam52đoạn, spelling30kếhoạch/giọng. Không chạy lại pipeline cũ ghi đè giọng/vần. .tools/generate-five-rhyme-voices.py bổ sung15mẫu; generate-spelling.py đọc lesson.js rồi phonics-spelling.js. North ép phonemes cho im/it/ut/uc/oc,i/u vì sea-g2p mặc định ra tiếng Anh; các vần đóng đọc theo ít/út/úc/óc, tương tự át trước đây.
- Portable validate-spelling kiểm tra10vần/10.000deck, chữ đúng vần, tranh/30spellplans/hash và âm vị Việt. QA check-new-rhymes chơi trọn5vần mới, last-map click và giữ run cũ; child-flow90câu, map-clearance10vần và reset19level. Không báo đã nghe giọng hoặc quan sát bé nếu chỉ kiểm tra file/phonemes/UI.

## Ngân hàng Hai bước theo ảnh — 20/11/2026

- Level thinking-two-step (Hai bước) có7câu:2đổi đồ chơi,2đổi bạn ngồi,2lá cờ,1robot. Tổng8nhóm toán/89câu và18level với10vần. Không đổi ID/pool cũ.
- Swap-task đổi theo danh tính đồ vật/bạn, không theo vị trí cố định sau bước đầu. Model chỉ có hàng ban đầu và2cặp cần đổi, không hiện trạng thái trung gian/đáp án. Phương án nhiễu là chỉ làm bước đầu hoặc đảo thứ tự hai bước.
- Change-task áp đúng2thay đổi và giữ chi tiết khác: cờ giữ số sao, robot giữ màu áo. Nhãn lựa chọn mô tả hình trung tính, không chứa đúng/sai. Ảnh cờ mẫu khoanhC nhưng yêu cầu thêm nơ/giữ1sao cho đáp ánA; không lấy vòng khoanh làm ground truth.
- Tranh dùng SVG local, hàng đáp án swap full-width thấp, không để aspect-ratio:1 làm thẻ cao. QA check-two-step.cjs kiểm tra7câu/16bố cục/lượt hoàn thành/tự thử lại, portable validate-thinking kiểm chứng phép đổi và giữ thuộc tính. Thinking speech94câu/giọng; generate-thinking-voices.py chỉ bổ sung WAV thiếu.

## Ngân hàng Chuyện số — 20/11/2026

- Level thinking-number-stories có7câu theo4dạng ảnh:2dâu bớt/thêm,2bãi xe ra/vào,1bóng bị che,2xu trong túi. Tổng9nhóm/96câu toán,10vần và19level. Không đổi ID cũ.
- Number-story chỉ hiện trạng thái đầu +hai thao tác, hoặc tổng số +phần thấy được. Không vẽ kết quả sau thao tác/số vật nằm sau tấm chắn hay trong túi. Hidden=total-visible, tình huống2lượt=total-removed+added. Phương án nhiễu là phần thấy được/tổng/bỏ quên một lượt; kiểm tra count SVG khớp metadata.
- story-count dùng ảnh đồ vật thay số đơn thuần, thẻ đáp án full-width thấp. Map icon3quả phải dùng grid nhỏ để không tràn biển level. WAV mới103thinkingSpeech/giọng; nguồn sinh local pipeline có sẵn.
- QA check-number-stories.cjs kiểm tra7câu/16bố cục/count thật/không lộ vật bị che/tự thử lại/full-round persist. Portable validate-thinking kiểm chứng số96câu. Reset duyệt19level, map9nhóm toán.

## Ngân hàng Nhìn từ trên xuống — 20/11/2026

- Level thinking-top-view có7câu tăng số tầng2,3,3,4,4,5,5. Lượt mới sort theo số tầng; lượt lưu giữ nguyên IDs/draft, không sort lại giữa lượt. Các câu tháp trong Xếp hình cũ vẫn giữ.
- Model.colors theo dưới→trên, đáp án rings.colors theo ngoài→trong cùng thứ tự. Nhiễu đảo toàn bộ hoặc đổi hai vòng trong cùng; cùng số tầng/màu để không đoán bằng đếm màu. Hai tầng chỉ có2hoán vị khác nhau; từ3tầng có3lựa chọn.
- Tower SVG5tầng dùng bước giảm width35 (thay45), giữ tầng nhỏ nhất38 và mọi width dương. Zoom viewBox cho câu level mới để năm vòng đọc được trên điện thoại; không đổi hình2–4tầng cũ. Giọng hướng dẫn/hint/success tái dùng đúng nội dung Bắc/Nam có sẵn, không cần WAV mới.
- QA check-top-view7câu/28bố cục, count tầng/vòng, width dương, thứ tự dễ→khó, thử lại/reload/full-round; validate-thinking103câu. Map/reset đã mở rộng10nhóm/20level.

## Phân phần và độ dài lượt — 20/11/2026

Cơ cấu mới, migration và QA được hợp nhất tại docs/MATH_STRUCTURE.md. Không áp lại yêu cầu7câu từ các mốc lịch sử. thinkingSections+thinkingLessons quản lý thứ tự/phần/roundSize; pool IDs giữ nguyên. Nav math-sections chỉ nhảy camera, vẫn một đường vườn; safe band đo cả nav. Luôn phân biệt cấu hình lượt mới với ids.length của lượt đang chơi. Không xóa hoa khi đổi độ dài; cache sessionCompleted phải được xóa trong Reset tất cả.


## Giảm bấm mò — 20/11/2026

- Sau sai/nhờ Thỏ, tìm đúng chỉ mở lượt luyện độc lập, chưa nhận hoa. Ưu tiên câu khác cùng dạng/kỹ năng và độ phức tạp tương đương trong chính pool của level; ưu tiên đáp án khác. Không có câu phù hợp thì làm lại với vị trí mục tiêu đổi, không chỉ xáo nhiễu.
- game.js chooseIndependentQuestion giữ family chuyện số, loại đồ chơi/bạn/cờ/robot, số tầng tháp, dấu và số hạng mật mã; câu thường không chuyển lên challenge. Không thay deck IDs, không thêm cánh hoa/số câu.
- Draft giữ questionId của slot gốc và practiceQuestionId tùy chọn; openQuestion giải quyết câu luyện trước restore optionOrder. Reload giữ nguyên câu luyện/thứ tự/needsIndependentTry; restart xóa draft đúng quy tắc cũ.
- Không gạch loại đáp án sai; cặp sai xóa cả cặp thay vì giữ riêng hình đúng. Chạm đáp án qua DOM có khoảng cách tối thiểu 300ms; sau lỗi/chuyển lượt luyện nghỉ phản hồi 650ms, không đợi hết audio hoặc có nút xác nhận. Timer chỉ tác động turn cũ khi còn đúng màn.
- Sudoku giữ kiểm tra cả bảng, không thêm câu xác minh. Không tính giờ, trừ hoa hay tuyên bố loại bỏ mọi khả năng đoán đúng. QA tests/check-independent-practice.cjs (186 câu,125 câu có biến thể khác, reload và click burst); child-flow và math-paths hồi quy.

UI hiện hành: xem DESIGN.md mục Làm rõ thao tác và phản hồi. Giữ feedback trước choices, nhãn Nghe lại đề/Bảng/Thu giọng con và vùng chạm44px; không chuyển thu âm sang dịch vụ bên ngoài.

## Địa chỉ và project — 20/11/2026

Folder chính C:\Anhtupham\job\VuonBeKhamPha; repo https://github.com/Kuro1726/vuon-be-kham-pha (đổi tên cùng repository ID, private). Web duy nhất https://vuon-be-kham-pha.pages.dev/, nối main. Project/URL vuon-van.pages.dev đã xóa theo yêu cầu người dùng ngày20/11/2026; không tạo lại. Không đổi khóa vuon-van trong storage vì đó là định danh dữ liệu cũ. LocalStorage tách theo origin; chưa có cơ chế chuyển tiến độ giữa hai URL.


## Sửa đúng một chi tiết — 20/11/2026

- Level thinking-one-detail nằm sau Tìm bạn trong Quan sát & hình;7câu (4mũ/3túi), lượt4câu (2mũ/2túi). Tổng11nhóm toán/110câu/21level. ID/key cũ giữ nguyên, reset duyệt allLessons.
- Model one-detail chứa object và target với color/bow/dots. Đáp án accessory khác target đúng1thuộc tính; nhiễu khác2và3, không có hình khớp0thuộc tính. Không coi màu từng chấm là thuộc tính riêng hoặc đếm mỗi chấm thành một sửa.
- Chỉ vẽ3yêu cầu rời (màu/nơ/chấm có hoặc không), không ghép sẵn hình đích. SVG mũ/túi nhất quán, kích thước giống nhau, nhãn đáp án trung tính. Chữ và giọng đọc nêu đầy đủ3yêu cầu, kể cả phủ định.
- Luyện độc lập chỉ đổi sang câu cùng loại mũ/túi; không hiện trước cần sửa chỗ nào. Clean pass mới nhận hoa theo luồng chung. Draft/practiceQuestionId/old decks giữ nguyên.
- Speech111câu/giọng, chỉ bổ sung8WAV mỗi vùng từ localmodel; không đổi giọng có sẵn. Sau đổi folder, editable vieneu finder local phải trỏ VuonBeKhamPha. Khi sinh Nam, OMP/MKL/OPENBLAS_NUM_THREADS=4 tránh quá nhiều luồng; vẫn32diffusionsteps.
- Portable validate-thinking kiểm tra khoảng cách thuộc tính1/2/3; validate-math-paths11.000deck. check-one-detail28bố cục/7câu/4câu hoàn thành; independent-practice193câu; map clearance144trạng thái và reset21level.

Căn tâm desktop: child-experience.css từ901px dành một cột cho bảng, Thỏ/hoa fixed bên trái và tách dọc, tính safe inset và chừa chỗ ở màn hẹp. Không phục hồi cột Thỏ làm lệch tâm. Sửa một điểm chỉ hiện sơ đồ con chọn→hình đích sau đúng; xem DESIGN.md và tests/check-lesson-layout.cjs.

Bản đồ mobile: icon/tên/chấm/số câu của thinking-node phải là các hàng riêng, không đặt tuyệt đối chồng nhau. Vùng an toàn đo mọi node (kể cả tên dài) và phần nền nhô ra. Scenery thu vừa khoảng ngang, ẩn khi đi sau HUD/Thỏ/nút điều hướng. tests/check-map-labels.cjs kiểm tra88vị trí nội bộ; map-clearance144 và safe-area60 hồi quy. Màn ngang<=360px ẩn nhãn phần/số câu phụ, giữ tên/dots. Không sửa nhạc nền theo yêu cầu người dùng.


## Đánh vần theo từ của câu — 20/11/2026

Áp dụng cả10vần. spellingTargets chỉ lấy từ cụ thể thuộc lesson.words của chính câu: word-picture dùng answerSpeech/sampleAudio/answer, sort dùng sampleAudio, pair dùng correctTexts. Không fallback sang lesson.rhyme hoặc lesson.words[0]. Match/build/missing/memory/water không có từ cụ thể thì không hiện/đọc đánh vần. spellingLines chỉ trả audio sau turn.finished. Câu nút chỉ đọc spell:nút, không tự đọc bút; điều kiện tương tự cho mọi vần.

Đã bỏ lời gọi renderReadingPractice và DOM/script thu âm sau đáp án. File recording cũ chưa dùng được giữ làm tham khảo, không được tải lại như một câu hỏi chấm phát âm. Chưa thêm câu tự chấm khi chưa chốt phương án nhận giọng. tests/check-word-specific-spelling.cjs kiểm tra90câu, đúng từ/không lộ audio trước đáp án/no recorder; tests/validate-spelling kiểm tra WAV cũ và10.000deck. Các QA cũ bắt mọi câu có đánh vần/micro sau kết quả cần cập nhật trước khi dùng.


## Cập nhật hiện hành — 21/11/2026

Người dùng chọn Đọc từ cho Thỏ nghe bằng nhận giọng trình duyệt, biết giọng có thể gửi tới dịch vụ hãng. reading-question.js dùng SpeechRecognition/webkitSpeechRecognition vi-VN, không MediaRecorder/upload API riêng/lưu bản ghi hoặc transcript vào storage/nhật ký. Chỉ khởi động khi bấm mic; dừng lời mẫu/cue trước nghe; abort khi rời màn, nghe mẫu, ẩn tab hoặc hết thời gian. So khớp đúng toàn bộ từ NFC có dấu; không phải điểm phát âm chuẩn. Sai phải luyện độc lập theo luồng chung; im lặng/lỗi không thưởng hoa. Không hỗ trợ hoặc lỗi quyền/dịch vụ có câu tranh thay thế cùng từ, không tự đánh dấu đúng.

Mỗi vần có12ID (1retired,11active),9kiểu. Lượt mới vẫn5câu: match→word-picture→sort/water→missing/build/memory/pair→read-word. Ưu tiên từ đọc khác câu tranh. Thêm2câu đọc mỗi vần; không đổi ID/deck/draft cũ. Lời hướng dẫn learningSpeech3đoạn/miền. Đánh vần chỉ từ thực sự của câu, không fallback vần/từ đầu; không còn recorder sau kết quả.

Scenery không còn tự ẩn khi đi sau HUD/Thỏ. Gà đi ở dải50% và căn giữa khoảng ngang, tách khỏi ao ở79%. Khu vần giữ cây/ao; khu Toán dùng tháp/vòng hình học với hiệu ứng sao. Thỏ ngoài vườn để chào/nhảy, có chú thích; trong bài vẫn là trợ giúp. Không sửa nhạc nền.

QA:20từ đọc dùng recognizer giả (không bật mic thật), sai/quyền bị từ chối/không hỗ trợ/lưu retry/kết quả muộn/4layout;193câu không giọng hồi quy,90câu chỉ đánh vần đúng từ;88vị trí bản đồ và144vùng an toàn. Chưa xác minh chất lượng nhận giọng bé trên iPhone thật. Các mục cũ nói chưa bật ASR hoặc ẩn scenery/9câu8kiểu đã bị thay thế bởi cập nhật này.


## Hai thẻ giống mẫu, không đoán thẻ úp — 21/11/2026

Sau phản hồi người dùng, dạng memory giữ ID cũ nhưng đổi thành Tìm hai thẻ giống mẫu: cả4thẻ mở sẵn, chọn đủ2mới chấm, không có lượt dò thông tin bị tính sai. Sai cặp thì xóa cả cặp; retry độc lập vẫn mở mặt chữ sau đổi vị trí. selected lưu mảng như pair, memoryOpen giữ tương thích draft/QA; không thay deck hoặc hoa cũ. Lời hướng dẫn memory được đưa vào learningSpeech (4đoạn mỗi miền). tests/check-visible-pairs.cjs kiểm tra10vần/mặt thẻ/không chấm thẻ đầu/đủ2mới qua/lựa chọn dở reload; các kiểm tra90câu và193câu hồi quy vẫn áp dụng.


## Micro sẵn sàng — 21/11/2026

Không báo sẵn sàng chỉ từ onstart của dịch vụ. Chờ audiostart (hoặc soundstart/speechstart/interim nếu hãng thiếu sự kiện) mới đổi nút xanh và bắt đầu cửa sổ15giây; chờ mở mic tối đa20giây. Có trạng thái đã nhận tiếng nói/đợi kết quả, interim không chấm. Không đặt ngưỡng âm lượng hoặc confidence, không tự bật lại mic; lỗi/im lặng không tính sai. Không tăng gain giả hay mở thêm getUserMedia vì recognizer quản lý nguồn mic. Vẫn cần thử iPhone thật; QA dùng recognizer giả. Không sửa nhạc nền.


## Vần thứ 11 — 22/11/2026

Hiện hành: an/am/en/at/on/im/it/ut/uc/oc/ai, tổng11vần và22level. Vần ai có tai/chai, tranh ear/bottle; thêm cuối danh sách, không đổi ID/deck/progress cũ. Mỗi vần vẫn12ID (1retired,11active), lượt5câu và câu cuối read-word. Mẫu Bắc57/Nam55đoạn; spelling33kế hoạch/miền. ai dùng phoneme Bắc ˈaːj.; đánh vần tai=a i ai tờ ai tai, chai=a i ai chờ ai chai. Các số lượng10vần/21level/30spellplans phía dưới là lịch sử.

Kiểm tra: validate-spelling11000deck, validate-thinking110câu toán, validate-app-shell; check-word-specific-spelling99câu; check-visible-pairs11vần; check-reading-question22từ dùng recognizer giả. .tools/check-eleventh-rhyme.cjs kiểm tra chạm level11, hết lượt/fallback đọc, reload, giữ tiến độ cũ và2layout. Hash tất cả mẫu/đánh vần cũ giữ nguyên; chưa nghe xác nhận giọng mới hoặc thử iPhone thật.


## Ba dạng theo ảnh — 22/11/2026

Thêm thinking-piece-fit (Ghép mảnh, Quan sát,7câu/4câu mỗi lượt), thinking-cube-count (Đếm khối, Số&tính,7câu/4câu mỗi lượt) và words-picture-join (Ghép từ, cuối bản đồ Học vần,8câu/5câu mỗi lượt). Không tính bài ghép từ thành vần thứ12. Giữ IDs/deck/hoa cũ; allLessons/reset bao gồm wordLessons. Tổng25level,124câu toán và8câu ghép từ riêng.

Ghép mảnh: chỉ xoay, không lật; mỗi phương án cùng tổng diện tích; fitPieces kiểm tra vừa kín/không chồng; không hiện cách ghép trước đúng. Tests dùng thuật toán bitmask exact cover độc lập. Đếm khối: ma trận chiều cao, cột kín từ mặt đất, không có cột thấp bị giấu hoàn toàn phía sau cột cao; không hiện số cột hoặc tổng trước đúng. Ghép từ: đu đủ/kệ gỗ/hồ cá/lá cờ/cái bát/cái quạt/bông sen/con sóc; nghe tên tranh, chạm từ chấm ngay; không kéo nối hay nút xác nhận. Sai/nhờ Thỏ vẫn phải luyện độc lập.

Giọng chung thinkingSpeech128đoạn/miền, gồm17đoạn mới cho3dạng và tên tranh. Giữ Trúc Ly/Thỏ Nam, không đổi audio cũ. QA mới: tests/validate-worksheet-activities.cjs, tests/check-worksheet-activities.cjs; math-paths13.000deck, map-labels104vị trí. Thuật toán/QA mô phỏng không thay thế quan sát trẻ hoặc kiểm tra iPhone thật.
