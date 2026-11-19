# Vườn Vần — giao diện và âm thanh

Ứng dụng web học vần tiếng Việt cho bé khoảng 4 tuổi. Hai bài an/am, mỗi bài 5 câu chơi. Giữ HTML/CSS/JS tĩnh, không cần framework hoặc dịch vụ bên ngoài để chơi.

## Hướng thiết kế đã chọn

- Khu vườn 7 sắc cầu vồng, nền trời xanh sáng và panel giấy sáng, font Nunito tròn; Thỏ đeo khăn xanh là bạn cùng chơi.
- Minh họa SVG local dùng chung phong cách, không phụ thuộc emoji của thiết bị. Icon Phosphor có giấy phép tại assets/icons/LICENSE.
- Tiến độ lưu sau mỗi câu đúng trên thiết bị; về vườn hoặc tải lại có thể chơi tiếp đúng câu tiếp theo. Bài đang học có màu xanh lam, số câu đã xong và chấm tiến độ. Đủ 5 câu ghi nhận hoàn thành ngay; học lại không xóa dấu hoàn thành cũ. Nếu chặn lưu trữ, giữ tiến độ trong phiên trang hiện tại.
- Một nhiệm vụ trên mỗi màn; nút nghe mẫu riêng, đáp án lớn và tiến độ 5 bước. Chạm loa/tranh để nghe trước, nút xác nhận chỉ bật sau khi nghe xong lựa chọn. Trạng thái chờ ghi “Đang nghe…”. Tắt tiếng hoặc lỗi audio phải mở lại thao tác, không giữ bé ở trạng thái chờ.
- Màn ghép chữ phân nhóm thẻ của Thỏ và vùng con ghép, ô trống đánh số 1/2. Màn hoàn thành gợi ý vần tiếp theo và vẫn có chơi lại.
- Vùng chạm tối thiểu 44 px, nút chính 56 px; bố cục đã kiểm tra 320/390/768 px. Giữ focus bàn phím và nhãn cho nút icon. Màn thấp có bố cục gọn; xoay ngang dùng khu vườn bên trái, nội dung chơi bên phải. Chữ phóng 200% vẫn đọc và thao tác được.

- Màn chọn bài: mầm cây và vòng tiến độ rỗng cho bài chưa học xong; hoa nở, nền xanh, dấu tích lớn và 5 chấm đầy cho bài hoàn thành. Trạng thái chỉ hoàn thành khi đã xong 5 câu, được lưu trên thiết bị và vẫn cho chơi lại.

## Hiệu ứng

- Chuyển màn 240 ms, phản hồi chạm nhẹ; làm đúng thì hoa nở, Thỏ nhảy một lần và cánh hoa bay khoảng 1 giây.
- Chỉ chuyển động transform/opacity; không chớp sáng hoặc chạy cảnh nền liên tục.
- Tôn trọng prefers-reduced-motion, kể cả khi đổi giữa phiên. Trạng thái đang nghe dừng ngay khi ngắt audio.

- Theo yêu cầu người dùng: con trỏ lá SVG 32 px trên chuột, hotspot 4/3; chạm nút có 5 cánh hoa nhỏ. Theo yêu cầu mới, vệt lá theo chuột ở mọi vị trí trong trang, kể cả câu hỏi; mọi lượt bấm/chạm, kể cả chỗ trống, có hiệu ứng cánh hoa. Lá to 17×23 px, có gân lá, ba sắc xanh; tạo mỗi 45 ms khi chuột đi ít nhất 8 px. Giữ tối đa 24 cụm và tự dọn trong 1,2 giây. Không chặn thao tác chuột/chạm, tắt hiệu ứng với reduced motion.

## Âm thanh

- Nút “Âm thanh” điều khiển cả giọng và hiệu ứng bấm/khen; nhạc nền vẫn có nút riêng.
- Giọng đã duyệt: Thỏ Nhẹ, tham chiếu voice-samples/tho-nhe.wav. Không thay WAV hay thoại khi chỉ sửa UI.
- Âm mẫu an/am và tên tranh tách riêng khỏi hướng dẫn; không nối thêm lời nhắc bấm dấu tích vào nút loa.
- Nhạc nền tự tổng hợp bằng Web Audio trong music.js, giai điệu gốc không lời; mặc định bật mỗi lần mở web, bật/tắt riêng với giọng đọc. Khi bật, có thanh âm lượng 0–100%, mặc định 80%, lưu lựa chọn trên máy. Nốt triangle ngân rõ hơn; giảm còn 22% mức đã chọn khi Thỏ nói.
- Nhạc chỉ phát ở khu vườn, phần chào, làm đúng và hoàn thành; giảm âm khi có giọng, dừng tất cả nốt trong câu hỏi.
- Rời tab dừng giọng và nhạc; khi quay lại chỉ nhạc đã được bật mới có thể tiếp tục. Không dùng API âm nhạc/TTS trả phí tự động.

- Bấm nút bằng chuột, chạm hoặc bàn phím có tiếng gõ 85 ms, phát bằng kênh Audio riêng không ngắt giọng. Khi đang đọc hoặc bấm loa/đáp án, tiếng gõ nhỏ hơn để không lấn âm học. Bấm nhanh dùng lại một kênh, không chồng nhiều tiếng; tắt giọng hoặc rời tab dừng tiếng gõ.

## Phản hồi khi làm đúng

- Tham khảo cảm giác đặt khối/xóa hàng và lời khen mà người dùng thích ở Block Blast; âm thanh và hình ảnh của Vườn Vần được tạo riêng.
- Ghép đúng một chữ: tiếng gỗ/bubble 160 ms và ô chữ bật nhẹ. Trả lời đúng: pop 420 ms hoặc bloom 680 ms → lời khen Thỏ Nhẹ → giải thích đáp án. Hoàn thành bài: đoạn nhạc 1,15 giây → lời khen → lời kết bài.
- Bốn lời khen luân phiên, không lặp ngay câu khen đã có trong giải thích. Nghe lại chỉ đọc giải thích, không phát lại cả phần thưởng.
- Mảnh màu bay về bông hoa, hoa bật/nở và Thỏ nhảy; màn cuối có 20 cánh hoa. Không nháy màn hình. Rời màn hoặc bật reduced motion phải dọn các mảnh màu.
- Mức hiệu ứng thay đổi theo tiến độ bài, không theo số lần bé trả lời sai. Dừng/tắt tiếng/chuyển câu hủy chuỗi âm đang phát.
- Mã tạo SFX: `.tools/make-reward-sounds.py`; kiểm tra: `.tools/check-rewards.cjs`; metadata: `audio/reward-sounds.json`. Nghe nhanh 3 mức: `voice-samples/reward-preview.wav`.

## Kiểm tra

Chạy server có security headers tại .tools/serve-ui-check.py, rồi node .tools/check-ui.cjs. Bộ kiểm tra dùng Chrome riêng, không tác động phiên đăng nhập của người dùng. Ảnh và báo cáo nằm tại .tools/ui-check/. Bản trước lượt chỉnh được giữ tại .tools/ui-garden-before/.

## Ghi chú rà thiết kế bằng skill

- Dùng Impeccable polish/harden và UI UX Pro Max cho trạng thái, lưu tiến độ, vùng chạm và responsive; không thêm skill trong lượt này.
- Detector Impeccable đã chạy. Các lưu ý về dải cầu vồng đầu trang, cánh hoa vẽ bằng shadow và chuyển động hoa nở được giữ có chủ đích theo hình ảnh/hiệu ứng người dùng đã chọn. Đây không phải viền trang trí một bên của thẻ nội dung. Đã bỏ lớp bóng cứng phía dưới panel, giữ bóng mềm.
- Kiểm thử bằng Chrome riêng, CSP giống bản deploy, chuột/bàn phím và mô phỏng cảm ứng. Chưa xác nhận trên thiết bị iOS/Android thật.

## Trải nghiệm chơi cùng Thỏ

- Bé có thể chạm trực tiếp nhân vật Thỏ lớn trong khu vườn ngay khi bí: phát lời làm mẫu đã duyệt, chỉ thẻ viền xanh, không tự trả lời và không trừ cánh hoa. Các lựa chọn đã thử sai có viền nét đứt dịu, vẫn nghe lại/chọn được. Ghép sang ô mới xóa dấu thử cũ.
- Dòng nhắc nghe/chọn có đường dẫn biểu tượng loa → lựa chọn → dấu tích, không thêm màn chờ hoặc tự chuyển câu.
- Cuối bài có ba hoa biết nói: vần và hai tiếng có tranh đã học. Chạm để nghe lại đúng WAV Thỏ Nhẹ có sẵn; không tạo điểm/quà ngẫu nhiên. Hoa chỉ chuyển động một lần khi được chạm, tôn trọng tắt tiếng/reduced motion.
- Sau 5 câu có nút nghỉ về vườn, vẫn lưu tiến độ; không tự vào bài mới, không đếm ngược, không tạo phạt bỏ chơi. Không thay giọng hoặc WAV trong lượt này.

- Viền xanh dưới luống hoa kết bài thể hiện mặt đất theo chủ đề vườn, giữ có chủ đích sau rà detector; không dùng làm viền nhấn cho thẻ.

- Giọng đọc có thanh âm lượng riêng 0–100%, mặc định 100%, lưu `vuon-van:voice-volume`; thay đổi có hiệu lực ngay khi đang đọc. Không đổi âm lượng nhạc hoặc SFX/cue. Tắt tiếng ẩn thanh giọng; bật lại giữ mức đã chọn. Giọng 0% không khóa nút xác nhận để chờ âm không nghe được.

## Chọn giọng Bắc / Nam

- Bộ miền Bắc mặc định là Thỏ Nhẹ đã duyệt, giữ nguyên toàn bộ WAV và manifest `audio/voice-manifest.json`. Bộ miền Nam là giọng tổng hợp riêng bằng VoiceStudio/VoxCPM2, yêu cầu giọng nữ Sài Gòn nhẹ nhàng, lưu tại `audio/nam/`; mẫu tại `voice-samples/tho-mien-nam.wav`.
- Chọn giọng và nghe thử ngay phía trên thanh âm lượng. Lưu `vuon-van:voice-region` (`bac`/`nam`); giá trị không hợp lệ về mặc định miền Bắc, vẫn hoạt động nếu chặn localStorage.
- Đổi giọng chỉ lưu lựa chọn và dừng lời đọc cũ, không tự phát mẫu hay đọc lại màn hiện tại. Muốn nghe mẫu phải bấm “Nghe thử”; các lần bấm nghe trong bài sau đó dùng giọng mới. Giữ câu đang làm, lựa chọn, chữ ghép, tiến độ và trạng thái tắt tiếng.
- Mọi hướng dẫn, âm mẫu, tên tranh, lời khen và kết bài theo giọng đã chọn. Cue và SFX dùng chung, không thay file hoặc âm lượng. Âm lượng giọng hiện tại áp dụng cho cả hai giọng.
- Kiểm tra nhận dạng local chỉ đối chiếu nội dung, không xác nhận phương ngữ hoặc độ tự nhiên. Không dùng ASR để kết luận độ đúng của các vần/tiếng riêng lẻ; cần người nghe đánh giá. Giọng Nam mới chưa có xác nhận nghe của người dùng.

- Giọng Nam dùng 34 WAV: 32 lời bài học và hai lời khen “Giỏi lắm, con ơi!”, “Con làm được rồi!”. Hai lời khen quá ngắn “Hay quá!”, “Tuyệt vời!” chưa đạt đối chiếu đáng tin nên không đưa vào bộ Nam; bộ Bắc vẫn có đủ bốn lời khen.

- Chạm/bấm khoảng trống cũng phát SFX chạm trên kênh buttonTap, tự nhỏ khi đang có lời đọc. Dùng sự kiện click hoàn tất để chuột/chạm không phát hai lần; thao tác kéo thanh âm lượng, menu chọn giọng, liên kết và nút disabled không tạo tiếng khoảng trống. Tắt âm thanh hoặc rời tab vẫn im lặng.

- Nhạc thử tự phát khi mở trang. Nếu trình duyệt chặn autoplay, giữ trạng thái bật nhưng chỉ phát khi có lần chạm/bấm phím đầu tiên; không chạy bộ hẹn nhạc khi AudioContext còn suspended. Tắt nhạc trong phiên không bị chạm ở chỗ khác bật lại. Rời tab hoặc vào câu hỏi vẫn dừng nhạc; âm lượng đã chọn được giữ qua tải lại.

- Tiếng chạm khoảng trống dùng 25% mức tiếng bấm nút thông thường, và vẫn tự giảm thêm khi Thỏ đang nói. Tiếng nút giữ mức cũ.

- Đã bỏ nút chữ “Thỏ giúp con”. Nhân vật Thỏ là button thật (có nhãn cho trình đọc màn hình, focus bàn phím, vùng chạm ít nhất 44px), có biểu tượng bàn tay khi tương tác được. Bỏ aria-hidden ở vùng chứa Thỏ, chỉ ẩn các hình trang trí.
- Lần đầu vào bài trong phiên, có lời “Nếu con cần giúp, chạm vào Thỏ nhé!” bằng giọng đã chọn, cùng một cử động ngắn. Chạm Thỏ ở màn chào để nghe lại cách dùng; trong câu hỏi để nhận gợi ý. Khi trả lời sai Thỏ cử động một lần; không lặp liên tục. Reduced motion vẫn có biểu tượng và lời đọc.
- Thỏ không hoạt động ở màn chọn bài, làm đúng hoặc kết bài; vẫn giữ nguyên minh họa. Không thêm màn hướng dẫn bắt buộc hoặc trì hoãn thao tác chơi.
