# Vườn Vần

Game web tiếng Việt cho bé: học vần và toán tư duy trong một trang trại có thể kéo/vuốt.

## Chạy local

Web tĩnh HTML/CSS/JavaScript, không cần build hay API key. Từ thư mục gốc, chạy:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Mở http://127.0.0.1:4173/. Giọng đọc, hình, font và hiệu ứng âm thanh đều có trong repo. Model TTS và công cụ phát triển không cần để chơi.

## Nội dung

- Học vần: an/am/en/at/on; 10 kiểu hỏi mỗi vần, 5 câu mỗi lượt.
- Toán: Tìm bạn (13), Xếp hình (16), Cộng trừ (16), Mật mã (16), Sudoku (7), tổng 68 câu/bảng; 7 câu mỗi lượt.
- Lượt toán ưu tiên bài thử thách: suy luận nhiều dấu hiệu, ma trận biến đổi, xoay/đổi chỗ hình, dãy lặp theo nhóm, tháp bốn tầng, cộng trừ nhiều bước và số còn thiếu. Cộng trừ có 4 câu cộng/điền số và 3 câu trừ, kết quả đến 9. Mật mã dùng ba ký hiệu, tổng đến 8.
- Sudoku hình 5×5 theo hàng/cột, không có ô vùng: 11 ô trống và 14 ô cho sẵn; mỗi bảng có đúng một nghiệm.
- Hai giọng Bắc/Nam, điều chỉnh âm lượng, Thỏ gợi ý, lưu tiến độ trên thiết bị. Không có tài khoản hoặc backend.

Nút **Chơi lại bài** bắt đầu lượt mới của một bài và giữ hoa cũ. **Cài đặt → Tiến độ chơi → Reset toàn bộ level** xóa tiến độ cả hai khu sau xác nhận, giữ cài đặt âm thanh và nhật ký.

## Kiểm tra dữ liệu

Với Node.js có sẵn:

```sh
node tests/validate-thinking.cjs
```

Kiểm tra ngân hàng, công thức, nghiệm duy nhất Sudoku và hash âm thanh. Kiểm thử trình duyệt khi phát triển được ghi trong DESIGN.md; các công cụ local tại `.tools/` không nằm trong repo.

Đọc DESIGN.md, AGENTS.md và docs/VOICE_PIPELINE.md trước khi phát triển. Giữ HTML/CSS/JS, font Nunito, tiến độ cũ, CSP trong `_headers` và nhật ký local opt-in. Chưa xác nhận hiệu quả học trên trẻ thật.
