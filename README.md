# Vườn Bé Khám Phá

Chơi tại **https://vuon-be-kham-pha.pages.dev/** · [GitHub](https://github.com/Kuro1726/vuon-be-kham-pha).

Game web tiếng Việt cho bé: học vần và toán tư duy trong một trang trại có thể kéo/vuốt.

## Chạy local

Web tĩnh HTML/CSS/JavaScript, không cần build hay API key. Từ thư mục gốc, chạy:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Mở http://127.0.0.1:4173/. Giọng đọc, hình, font và hiệu ứng âm thanh đều có trong repo. Model TTS và công cụ phát triển không cần để chơi.

## Nội dung

- Học vần: an/am/en/at/on/im/it/ut/uc/oc; 9 câu đang dùng/8 kiểu hỏi mỗi vần, chọn 5 kiểu khác nhau mỗi lượt. Giữ ID câu cũ để tiếp tục dữ liệu đã lưu.
- Toán: Tìm bạn (13), Sửa một điểm (7), Quy luật (16), Cộng trừ (16), Mật mã (16), Sudoku (7), Mật mã nâng cao (7), Cộng trừ dưới 30 (7), Hai bước (7), Chuyện số (7), Nhìn từ trên xuống (7), tổng 110 câu/bảng; mỗi lượt3–6câu/bảng tùy level (xem bảng bên dưới).
- Lượt toán ưu tiên bài thử thách: suy luận nhiều dấu hiệu, ma trận biến đổi, xoay/đổi chỗ hình, dãy lặp theo nhóm, tháp bốn tầng, cộng trừ nhiều bước và số còn thiếu. Cộng trừ cơ bản có3câu cộng/điền số và3câu trừ, kết quả đến9; Dưới30 có3cộng và2trừ. Mật mã dùng ba ký hiệu, tổng đến 8.
- Sudoku hình 5×5 theo hàng/cột, không có ô vùng: 3bảng mỗi lượt mới:5ô,6–7ô,8–9ô, tổng19–21ô; mỗi bảng có một nghiệm và giải được bằng suy luận hàng/cột. Bé chọn ô, điền/sửa hình; chỉ kiểm tra khi đầy bảng. Không tự chọn ô hoặc đọc lời khen sau mỗi ô.
- Hai giọng Bắc/Nam, điều chỉnh âm lượng, Thỏ gợi ý, lưu tiến độ trên thiết bị. Không có tài khoản hoặc backend.

Nút **Chơi lại bài** bắt đầu lượt mới của một bài và giữ hoa cũ. **Cài đặt → Tiến độ chơi → Reset toàn bộ level** xóa tiến độ cả hai khu sau xác nhận, giữ cài đặt âm thanh và nhật ký.

## Kiểm tra dữ liệu

Với Node.js có sẵn:

```sh
node tests/validate-math-paths.cjs
node tests/validate-thinking.cjs
node tests/validate-spelling.cjs
node tests/validate-app-shell.cjs
```

Kiểm tra ngân hàng, công thức, nghiệm duy nhất Sudoku và hash âm thanh. Kiểm thử trình duyệt khi phát triển được ghi trong DESIGN.md; các công cụ local tại `.tools/` không nằm trong repo.

Đọc DESIGN.md, AGENTS.md và docs/VOICE_PIPELINE.md trước khi phát triển. Giữ HTML/CSS/JS, font Nunito, tiến độ cũ, CSP trong `_headers` và nhật ký local opt-in. Chưa xác nhận hiệu quả học trên trẻ thật.

## Phối hợp ChatGPT Web khi mở rộng nội dung

Khi thêm vần mới, thiết kế dạng bài Toán tư duy mới hoặc tạo minh họa 3D storybook đồng bộ với game, có thể sử dụng **ChatGPT Web** (trên trình duyệt Chrome của người dùng) ở bất kỳ công đoạn nào cần thiết để cùng lên ý tưởng, rà lại từ/vần cho bé và tạo hình minh họa.

## Nghe, đánh vần và tập đọc

Giọng hướng dẫn/mẫu đọc ở tốc độ phát 0.82, giữ cao độ và có khoảng nghỉ giữa câu. Bé chạm đáp án để chấm ngay; câu chọn đôi chấm sau hình thứ hai, ghép chữ/lật thẻ vẫn cần các bước của trò chơi. Bỏ bài nghe chọn giữa hai loa và nút xác nhận đáp án. Nút Câu tiếp theo vẫn do bé chủ động bấm.

Sau đáp án đúng, Thỏ chúc mừng bằng âm thanh vỗ tay tổng hợp/pháo giấy rồi đọc đánh vần, ví dụ “a · mờ · am”, “e · nờ · en · đờ · en · đen · huyền · đèn”. Nút Nghe Thỏ đánh vần cho nghe lại. Khi sai có âm báo nhẹ và chỉ dẫn thử lại, không phạt.

Phần Đọc thử chỉ xin micro khi bấm, ghi tối đa 6 giây và cho nghe lại trên máy. Không dùng nhận giọng/chấm phát âm tự động, không gửi bản ghi lên Apple/Microsoft hay server, không lưu bản ghi vào nhật ký/storage. Bản ghi tạm mất khi rời bài/ẩn tab; micro dừng khi thoát. Cần HTTPS hoặc localhost và trình duyệt hỗ trợ MediaRecorder. Từ chối micro vẫn chơi bình thường.

Khu học vần dùng vườn cỏ; khu toán dùng vườn xanh bạc hà với cây hình học. Icon nhạc là nốt nhạc, giọng/hiệu ứng là loa; trạng thái tắt có gạch chéo riêng.

## Mở toàn màn trên iPhone

Trong Safari, chọn Chia sẻ (có thể nằm trong menu …) → Thêm vào Màn hình chính, rồi mở icon Vườn Bé Khám Phá. Manifest/icon và meta iOS đã cấu hình để mở dạng ứng dụng, khu vườn phủ vùng nền và điều khiển tránh tai thỏ/home indicator. Tab Safari thông thường vẫn có giao diện trình duyệt do iOS quản lý. Tiến độ ở ứng dụng màn hình chính có thể tách với tab Safari; giữ bản Safari cũ nếu còn bài đang chơi. Chưa xác nhận trên iPhone thật; QA dùng Chrome mô phỏng.

## Vào chơi trực tiếp

Chạm một cây/vần là vào câu đầu hoặc tiếp tục đúng câu đang làm, không cần nút Bắt đầu. Lượt học vần mới đi từ tìm thẻ giống mẫu → nghe tên chọn tranh → nhà/hoa → điền/ghép chữ → lật thẻ/chọn đôi; hai câu đầu chỉ một chạm để hoàn thành. Thẻ mẫu là giấy tham khảo, nghe lại qua Nghe mẫu. Bàn tay chỉ vùng đáp án ở hai câu đầu, không chỉ đáp án đúng. Sau khi làm đúng, nút Chơi tiếp có mũi tên lớn nằm trước nghe lại/đánh vần/ghi âm; bé chủ động sang câu, không tự chuyển.

## Hai level nâng cao và giảm dò đáp án

Mật mã2 có7câu với ba ký hiệu, biểu thức cộng/trừ và hình lớn hơn. Cộng trừ2 có7câu (4cộng,3trừ), số/kết quả không âm dưới30, gồm tính một hoặc hai bước. Hình số trên9 gom theo nhóm10 và chấm lẻ để không bị cắt mất trong SVG.

Sau khi sai hoặc dùng Thỏ trợ giúp, bé làm một câu tương tự khác cùng dạng khi có thể trước khi nhận hoa; nếu chưa có câu tương đương thì làm lại với vị trí đáp án đổi. Không gạch loại các thẻ sai hoặc giữ riêng nửa đúng của một cặp. Các cú chạm dồn trong lúc phản hồi được bỏ qua. Tự làm đúng ngay vẫn được thưởng sau một lượt. Không tự bật gợi ý sau vài lần sai, không phạt/mất hoa hoặc tính giờ. Riêng Sudoku kiểm tra cả bảng, cho sửa ô sai và chỉ chỉ ra hàng/cột có hình lặp. Trắc nghiệm vẫn có thể được đoán đúng, cơ chế này không phải chứng nhận đã hiểu bài.

## Năm vần bổ sung

| Vần | Tiếng minh họa |
| --- | --- |
| im | chim, tim |
| it | vịt, mít |
| ut | bút, nút |
| uc | cúc, trúc |
| oc | cóc, sóc |

Hiện có10vần, mỗi vần9câu đang dùng với8kiểu, chọn5kiểu mỗi lượt. Tranh SVG, âm mẫu và đánh vần sau đúng có đủ Bắc/Nam. Bản đồ kéo dài ngang, giữ nguyên tiến độ vần cũ. Reset toàn bộ bao gồm20level (10vần+10toán).

## Thử thách Hai bước

Level mới gồm7câu theo4dạng: đổi chỗ đồ chơi hai lượt, đổi chỗ bạn hai lượt, thay màu/thêm nơ lá cờ mà giữ số sao, đổi mũ/thêm nơ robot mà giữ áo. Màn chơi có trạng thái ban đầu và hai bước minh họa; bé chọn kết quả cuối. Đáp án nhiễu thường bỏ một bước hoặc đổi nhầm chi tiết. Không tự hiển thị trạng thái sau từng bước.

## Chuyện số

7câu theo4dạng: thêm/bớt dâu qua hai lượt, xe ra/vào bãi, bóng bị che và đồng xu trong túi. Có tranh số lượng/lời đọc Bắc–Nam; đáp án là nhóm đồ vật để bé đếm. Màn hỏi giữ lại dữ kiện, không vẽ sẵn kết quả hoặc phần bị che. Dùng cùng cơ chế tự thử lại sau sai/trợ giúp.

## Nhìn từ trên xuống

Level riêng gồm7câu, tháp lần lượt2,3,3,4,4,5,5tầng. Bé chọn các vòng màu khi nhìn từ trên xuống: tầng dưới thành vòng ngoài, tầng trên ở giữa. Nhiễu đổi thứ tự màu, giữ nguyên các màu/số tầng. Tháp tối đa5tầng, có hướng dẫn nghe lại Bắc/Nam. Các câu tháp cũ vẫn nằm trong Xếp hình và giữ tiến độ.

## Các phần Toán tư duy

| Phần | Level và số câu mỗi lượt mới |
| --- | --- |
| Quan sát & hình | Tìm bạn5 · Quy luật5 · Nhìn từ trên5 |
| Số & phép tính | Cộng trừ6 · Chuyện số4 · Dưới305 |
| Suy luận từng bước | Mật mã5 · Hai bước4 · Mật mã khó4 · Sudoku3bảng |

Ba nút trên bản đồ đưa nhanh tới từng phần; biển bài ghi số câu/bảng. Chuyện số và Hai bước chọn đủ một câu cho mỗi dạng. Sudoku giảm số lượt điền để không kéo dài buổi chơi. Ngân hàng103câu vẫn giữ và luân phiên, không bỏ câu.

Bài đang dở giữ số câu/đáp án/thứ tự cũ. Chơi lại bài để dùng ngay cấu trúc mới, hoa đã có vẫn giữ. Xem docs/MATH_STRUCTURE.md cho cơ cấu và quy tắc migration. Các phần ghi số7câu ở dưới là mốc ngân hàng lúc bổ sung, không còn là độ dài lượt mới hiện hành.


Sửa một điểm nằm trong Quan sát & hình:7câu về mũ/túi, mỗi lượt4câu. Bé nghe3yêu cầu (màu, nơ, chấm) rồi chọn hình chỉ cần sửa đúng1chi tiết. Nhiễu cần sửa2hoặc3chi tiết. Tổng hiện hành11nhóm toán/110câu,10vần và21level; giữ nguyên tiến độ cũ.
