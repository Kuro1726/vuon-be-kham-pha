# Vườn Vần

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


## Giọng đọc đã duyệt

- **Thỏ Nhẹ**: giọng nữ miền Bắc được người dùng duyệt; file tham chiếu `voice-samples/tho-nhe.wav` (tên cũ `voicestudio-eef3b246.wav`). Khi người dùng yêu cầu giọng này, dùng WAV này làm tham chiếu. Bộ 32 đoạn đọc bài học và 4 lời khen ngắn hiện tại được tạo từ mẫu này; cấu hình nằm trong `audio/voice-manifest.json`, công cụ tạo lại tại `.tools/generate-game-voices.py`.

## Bộ giọng theo vùng

- Lựa chọn mặc định `bac`: Thỏ Nhẹ đã duyệt, giữ bộ WAV gốc trong `audio/`.
- Lựa chọn `nam`: bộ tổng hợp riêng hướng giọng miền Nam, mẫu `voice-samples/tho-mien-nam.wav`, bộ lời đọc `audio/nam/voice-manifest.json`. Chưa được người dùng duyệt chất giọng; không gọi đây là giọng đã duyệt.
- `audioFile()` chọn thư mục theo vùng cho lời đọc; `cue:` luôn dùng bộ âm hiệu ứng gốc. Script dựng giọng Nam `.tools/generate-southern-voices.py`, đối chiếu lời `.tools/check-southern-voices.py`, kiểm thử chọn giọng `.tools/check-voice-regions.cjs`.

- Bộ Nam phát 34 WAV (32 lời bài học, hai lời khen). `activePraises()` chọn bộ khen theo vùng. Không bật lại hai lời khen ngắn đã loại nếu chưa kiểm tra lời và nghe xác nhận.

- Trợ giúp: Thỏ lớn `#help` trong khu vườn là nút thật, không còn nút chữ trong panel. Lời nhắc “Nếu con cần giúp, chạm vào Thỏ nhé!” lưu riêng ở `audio/help-voice-manifest.json` và `audio/nam/help-voice-manifest.json`. Khi tạo lại giọng, nhớ chạy `.tools/generate-rabbit-help.py` và `.tools/check-apply-rabbit-help.py` cho lời bổ sung này; không ghi đè bộ gốc đã duyệt.
