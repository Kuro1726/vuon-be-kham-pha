# Cơ cấu Toán tư duy hiện hành

Áp dụng cho lượt mới. Ngân hàng Toán có 231 câu/bảng trong 26 nhóm. Game có 58 level gồm 30 vần, 2 bài ghép từ/vần và 26 nhóm Toán. ID và tiến độ cũ được giữ khi thêm bài. Số câu mỗi lượt dựa trên độ dài thao tác.

| Phần | Level theo thứ tự | Mỗi lượt mới | Cơ cấu |
| --- | --- | --- | --- |
| Quan sát & hình | Tìm bạn | 5 câu | 3 thử thách +2 quen, khi đủ dữ liệu |
| Quan sát & hình | Sửa một điểm | 4 câu | 2 mũ +2 túi; chọn hình cần sửa đúng1thuộc tính |
| Quan sát & hình | Quy luật | 5 câu | Có ma trận, dãy lặp, vị trí/kích thước; không lấy tháp vào lượt mới |
| Quan sát & hình | Nhìn từ trên | 5 câu | 2,3,4,5,5tầng |
| Quan sát & hình | Ghép mảnh | 4 câu | 7 câu trong ngân hàng, từ 6 đến 9 ô; chỉ xoay, không lật |
| Số & phép tính | Cộng trừ | 6 câu | 3 cộng/điền số +3 trừ |
| Số & phép tính | Chuyện số | 4 câu | Một câu mỗi dạng: dâu,xe,bóng bị che,xu |
| Số & phép tính | Đếm khối | 4 câu | 7 hình, từ 4 đến 18 khối, cột kín; dễ đến khó |
| Số & phép tính | Dưới 30 | 5 câu | 3 cộng +2 trừ |
| Số & phép tính | Phép nhân | 4 câu | Chọn từ 7 câu về các khay dâu bằng nhau, từ 4 đến 16 quả. Sau khi trả lời đúng, hiện phép nhân và phép cộng lặp tương ứng. |
| Suy luận từng bước | Mật mã | 5 câu | 3 cộng +2 trừ |
| Suy luận từng bước | Hai bước | 4 câu | Một câu mỗi dạng: đồ chơi,bạn,cờ,robot |
| Suy luận từng bước | Mật mã khó | 4 câu | 2 cộng +2 trừ |
| Suy luận từng bước | Sudoku | 3 bảng | 5ô,6–7ô,8–9ô; tổng19–21ô |

Dạng chọn nhanh có5–6câu để thay đổi ví dụ. Chuyện số/Hai bước cần nghe và giữ nhiều dữ kiện nên4câu đủ bao phủ cả4dạng. Sudoku mỗi bảng có nhiều lượt chọn/sửa, vì vậy chỉ3bảng. Các câu còn lại tiếp tục nằm trong ngân hàng và được luân phiên ở lượt khác.

## Điều hướng

Giữ một khu vườn ngang liên tục. Ba nút Quan sát/Số&tính/Suy luận đưa camera tới level đầu phần đó; không khóa level hoặc chia thành khung dashboard. Đánh dấu phần hiện tại theo tâm camera. Biển level có nhãn phần và số câu/bảng. Thanh nhóm chỉ ở bản đồ toán; ẩn trong bài và Học vần. Farm safe band phải đo cả thanh này; màn ngang thấp để chọn khu và chọn phần cùng hàng, có safe inset.

## Bảo toàn dữ liệu

- Giữ khóa round-v2, version2, IDs,done,draft,options/letters/Sudoku và cờ needsIndependentTry. Chấp nhận math deck dài3..7; vần vẫn5.
- Lượt cũ đang dở giữ nguyên độ dài và thứ tự kể cả đã làm4/7 mà cấu hình mới chỉ3/4. Không cắt hoặc tự đánh dấu hoàn thành, không nối thêm hai câu cho deck5cũ.
- UI câu hỏi/hoa/dấu tiến độ dùng độ dài deck đang chơi; bản đồ dùng số cũ nếu còn lượt dở, dùng cấu hình mới khi bắt đầu lượt mới.
- roundSize(entry) là cấu hình lượt mới, không dùng để quyết định lượt lưu đã xong. Run xong khi done===ids.length.
- Hoàn thành cũ được nhớ qua completed key, run xong hoặc count terminal cũ7/5. Bằng chứng này được giữ ở sessionCompleted và materialize completed key khi vào lại, tránh mất hoa lúc ghi lượt mới. Raw count4..6 không chứng minh hoàn thành chỉ vì mục tiêu mới ngắn hơn.
- Raw legacy progress không có deck: dựng lại legacyQuestions7cho toán/5cho vần, giữ số đã làm. Nếu count không đủ bằng chứng hoàn thành thì tiếp tục, không tặng hoa.
- Chơi lại bài dùng độ dài mới và giữ hoa. Reset toàn bộ xóa cả sessionCompleted cùng các round/progress/completed keys, giữ tùy chọn/nhật ký.
- Lời mở/kết thúc toán dùng câu chung không nói bảy, đúng cả lượt cũ và mới. Audio Bắc/Nam cùng103câu hiện hành, chỉ đổi2đoạn này.

## Quy tắc giữ nguyên

Không tính giờ/phạt/khóa bài hoặc tự chuyển câu. Giữ independent retry sau sai/trợ giúp; không biến hoàn thành lượt thành chứng nhận hiểu bài. Sudoku tự chọn ô, điền/sửa, kiểm tra cả bảng, không đọc khen từng ô hoặc tự chọn ô tiếp theo. Mọi bảng có nghiệm duy nhất và giải bằng suy luận hàng/cột.

## Kiểm chứng

- Portable: tests/validate-math-paths.cjs kiểm tra11.000deck đúng count/cơ cấu/tầng/19–21ô; validate-thinking.cjs kiểm tra110câu/công thức/Sudoku/audio, validate-spelling và app-shell hồi quy.
- .tools/check-math-paths.cjs: bảo toàn deck7/5cũ/Sudoku sai đang dở/hoa cũ thiếu flag; hoàn thành cả10độ dài mới; reload; nút nhóm5viewport/ẩn trong bài.
- check-map-clearance144trạng thái và check-safe-area60trạng thái đã tính thanh phần mới; reset đủ21level và cache hoa. child-flow90câu/ghi âm giả vẫn qua.
- Các script round cũ check-math-seven/check-sudoku/check-top-view/check-number-stories/check-two-step có giả định7câu. Chỉ dùng sau khi đổi sang entry.roundSize hoặc chủ ý seed deck legacy7; không lấy chúng làm gate cho cấu trúc mới khi chưa cập nhật.


22/11: 13nhóm toán/124câu, mỗi lượt Ghép mảnh/Đếm khối4câu; bài Ghép từ ở Học vần dùng wordLessons riêng, không đưa vào thinkingLessons. Inventory audio chung128câu/miền. Các lượt cũ vẫn giữ7/5câu và deck đã lưu. Kiểm tra mới validate-worksheet-activities dùng exact cover độc lập, check-worksheet-activities chơi22câu mới, sai→luyện độc lập/reload/hoàn thành và15bố cục.

Ba màn mới: Hình khác (5 câu, Quan sát), Hình gương (4 câu, Quan sát), Cân bằng (4 câu, Số & tính). Mỗi màn có 7 câu trong ngân hàng.
