# Vườn Bé Khám Phá — thiết kế hiện tại

Web tĩnh HTML/CSS/JavaScript cho bé khoảng 4 tuổi chưa biết đọc. Giữ khu vườn cầu vồng, font Nunito local, Thỏ và bộ SVG local. Không chuyển sang Unity/React/Tailwind chỉ để theo mặc định của skill.

## Bài học và một lượt chơi

- 11 vần: an, am, en, at, on, im, it, ut, uc, oc, ai. Tiếng mẫu cũ: bàn/đàn; cam/thảm; đèn/sen; bát/quạt; nón/lon. Mới: chim/tim; vịt/mít; bút/nút; cúc/trúc; cóc/sóc; tai/chai. Dấu thanh không đổi vần; dấu mũ/dấu trăng có thể đổi nguyên âm nên không bỏ chúng khi rà từ.
- Ngân hàng mỗi vần có9 câu đang dùng/8kiểu: thẻ giống mẫu, nghe tên chọn tranh (hai tiếng), ghép chữ, điền chữ thiếu, lật thẻ, đưa tiếng về nhà, tưới hoa, chọn đôi. Giữ10 ID để migration, câu nghe hai loa đã nghỉ dùng.
- Chọn 5 kiểu khác nhau theo nhóm: khởi động dễ; nghe; nhận diện/nhà/hoa; ghép/điền; thử thách nhẹ hoặc câu dễ. Tối đa một câu lật thẻ/chọn đôi. Không xáo lại khi chơi dở. Lượt mới tránh trùng nguyên bộ trước đó.
- Mỗi màn một nhiệm vụ, mẫu luôn ở trước mắt; nghe lại qua nút Nghe mẫu, thẻ tham khảo trong câu chưa xong không là nút, chạm thay kéo-thả. Ghép có tối đa 3 chữ chọn; điền chữ chỉ 2. Lật 4 thẻ không có đồng hồ hoặc tự úp nhanh; Thỏ có thể mở các thẻ đúng. Chọn đôi có hai ô giỏ minh họa và giữ lựa chọn đầu khi nghe tranh tiếp theo.
- Hoàn thành 5 câu là hoàn thành lượt chơi, không phải chứng nhận đã thuộc vần. Không tính giờ, không phạt, không khóa bài, không tự bắt đầu lượt kế tiếp.

## Trang trại xuyên suốt và màn nhỏ

- Màn chọn vần là bản đồ trang trại toàn màn hình, đường đất uốn lượn liên tục nối các điểm vần đánh số. Không chia nhóm luống hoặc trượt nội dung trong khung. `#choices` là camera cuộn ngang; `.farm-trail` chứa nền, đường SVG, cây/ao/nhà kho và nút vần cùng di chuyển.
- Vuốt cảm ứng native hoặc giữ chuột kéo; ngưỡng 9px phân biệt kéo với chạm. Không snap từng trang. Có mũi tên và phím trái/phải. Ghi nhớ vị trí gần điểm vần khi quay về/reload. Thêm vần làm đường dài thêm, không làm trang cao thêm. Không khóa vần theo số thứ tự.
- Hướng dẫn vuốt bằng bàn tay đặt phía trên đường, không che nhãn tiến độ. HUD đầu trang gom logo, tiến độ (desktop), nhạc, tắt tiếng và bánh răng; nhật ký nằm trong cài đặt âm thanh, không có bảng nổi riêng; nút vần và vật trang trí nằm trong cảnh. Điện thoại nhỏ giữ nút từ 44px, tiến độ nằm giữa cụm mũi tên dưới cùng; cài đặt/nhật ký có vùng cuộn riêng.
- Chạm cây tạo lá rơi và tiếng xào xạc; ao gợn trong mặt nước và tiếng giọt; nhà kho gõ gỗ, gà con chiếp, bướm đập cánh nhẹ, Thỏ nhảy có tiếng chân mềm. Vật tương tác dùng button có nhãn/focus; hiệu ứng ngắn, tối đa một cụm, tự dọn, không đổi tiến độ hoặc cắt voice. Reduced motion dùng phản hồi tĩnh. Tranh nền raster có vùng chạm phản hồi ngay nơi bấm; các sprite art riêng có thể chuyển động riêng.
- Màn mở bài/câu hỏi/đúng/kết thúc vẫn là bảng gỗ trong trang trại. Giữ vùng làm bài rõ, âm thanh/giọng nằm trong mục mở rộng dành cho người lớn. Không dùng chữ làm điều kiện hiểu thao tác.

## Tiến độ và tiếp tục

- `vuon-van:round-v2:<vần>` lưu 5 ID câu hỏi, số câu hoàn tất và trạng thái đang dở: thứ tự đáp án, lựa chọn, chữ đã ghép, thẻ lật, gợi ý và số lần thử.
- `vuon-van:<vần>:progress` và `completed` vẫn giữ dấu hoàn thành cũ; chuyển dữ liệu cũ an/am an toàn. Chơi lại không xóa hoa đã kiếm.
- Lưu sau thao tác và câu đúng; tải lại tiếp tục cùng bộ câu. Nếu chặn localStorage vẫn giữ trong phiên bằng Map.
- Ngân hàng hiện dùng vần 2 ký tự. Khi mở rộng vần dài hơn cần cập nhật ghép chữ/khôi phục ô; khi thay nội dung ngân hàng cần xét tăng phiên bản lưu lượt.

## Thỏ giúp bé

- Thỏ lớn trong cảnh là nút thật `#help`, có bàn tay gợi ý; không còn nút chữ “Thỏ giúp con”. Chạm ở màn chào nghe cách dùng; trong câu hỏi nhận gợi ý, không tự trả lời.
- Lần đầu vào bài có câu “Nếu con cần giúp, chạm vào Thỏ nhé!”. Khi sai Thỏ cử động một lần; sai hai lần mở gợi ý trực tiếp. Không lặp hiệu ứng liên tục.
- Thẻ đã thử có dấu nét đứt dịu, vẫn chạm/nghe lại được. Không trừ cánh hoa.
- Làm đúng có tranh đáp án trước nút đi tiếp; chạm tranh để nghe lại. Cuối lượt có vườn ba tiếng đã học để khám phá và nút nghỉ rõ ràng.

## Giọng và nhạc

- Bắc hiện tại: **Trúc Ly**, preset nữ miền Bắc VieNeu-TTS v3 Turbo, người dùng chọn ngày 20/11/2026. 39 WAV tại `audio/bac/`, thông tin tại `voice-manifest.json`. Làm chậm nhẹ 10% giữ cao độ.
- Nam hiện tại: **Thỏ Nam**, VoiceStudio/VoxCPM2, 37 WAV tại `audio/nam/`. Tham chiếu `voice-samples/tho-mien-nam.wav`. Giọng Nam chưa có xác nhận nghe về chất giọng từ người dùng.
- Thỏ Nhẹ cũ (`voice-samples/tho-nhe.wav`, WAV root `audio/`) được giữ để khôi phục; người dùng nhận xét lệch giọng Bắc, nên không dùng làm Bắc mặc định nữa. Hai mẫu VoxCPM2 Bắc Hà Nội 1/2 cũng bị người dùng loại.
- Chọn Bắc/Nam chỉ lưu và dừng giọng cũ; không tự phát. Muốn thử phải bấm Nghe thử. Giữ tiến độ khi đổi giọng. Âm lượng giọng 0–100%, mặc định 100%, lưu riêng; mức 0% vẫn chọn đáp án/chấm được ngay.
- Vần/tiếng riêng có WAV riêng, không nối thêm câu nhắc tích. Câu hướng dẫn cách âm mẫu 550ms. Bộ G2P song ngữ có thể coi an/am/at/cam là tiếng Anh; các âm mẫu này đã ép phoneme tiếng Việt trong bộ Bắc. Xem docs/VOICE_PIPELINE.md; không bỏ qua bước này khi tạo lại.
- SFX `cue:` luôn ở root `audio/`, không đổi theo vùng. Tiếng bấm nút dùng kênh Audio riêng; khoảng trống chỉ 25% mức nút thường, nhỏ thêm khi có giọng, không phát đôi ở cảm ứng. Tắt âm thanh dừng voice và SFX; nhạc có nút riêng.
- Nhạc Web Audio gốc mặc định bật; thử autoplay, nếu bị chặn thì chờ lần chạm/phím đầu. Chủ động tắt không bị chạm khác bật lại. Âm lượng 0–100%, mặc định 80%, nhớ mức chọn. Giảm còn 22% dưới lời đọc; dừng trong câu hỏi và khi ẩn tab.

## Hình ảnh và phản hồi

- Giữ màu cầu vồng tươi, Nunito mềm. Nền trang trại minh họa AI tại `assets/farm/world-desktop.webp` và `world-mobile.webp`; luống và nhân vật là SVG/HTML tương tác thật. Cảnh meadow cũ chỉ giữ Thỏ/hoa, ẩn phần trời/đồi/cầu vồng cũ.
- Con trỏ lá và vệt lá dùng chuột; chạm ở mọi nơi có cánh hoa. Tối đa 24 cụm, tự dọn khoảng 1 giây, pointer-events none. Giữ cursor lá trên summary nhật ký và cài đặt.
- Đúng có pop/bloom, lời khen luân phiên, giải thích và âm mẫu; mảnh màu bay vào hoa, Thỏ nhảy. Không nháy, không đánh giá điểm thưởng theo số lần sai, không kéo dài bắt buộc.
- Giữ có chủ đích những cảnh báo detector về cầu vồng, cánh hoa, chuyển động nở và đất dưới luống vì chúng là phần hình vườn đã chọn; không tự đổi sang dashboard đơn sắc.

## Nhật ký và kiểm thử

- Nhật ký bật thủ công, lưu local, tối đa 200 lượt, xuất CSV; không gửi dữ liệu bé lên server. Nhật ký có nhà/hoa/thẻ/cặp đúng sai theo cơ chế mới.
- `_headers` CSP tự-host và `connect-src 'none'`; giữ cùng cách kiểm tra trên server .tools/serve-ui-check.py (4174). Server xem nhanh 4173 không tự áp dụng `_headers`.
- Kiểm tra chính hiện tại: `.tools/check-expanded-game.cjs`, `.tools/check-expanded-audio.cjs`; xem thêm kiểm tra autoplay, âm lượng, con trỏ theo thay đổi. Các script cũ có giả định 2 vần/5 câu cố định, cần cập nhật trước khi dùng như gate cho bản mở rộng.
- Đã kiểm tra Chrome riêng với viewport điện thoại/tablet/ngang, chuột/cảm ứng mô phỏng, lưu/khôi phục và lỗi audio. Chưa quan sát bé thật hoặc xác nhận trên thiết bị iOS/Android thật; không khẳng định hiệu quả học hay giữ chân đã được chứng minh.

- Nút Nghe mẫu trong mọi câu chỉ phát mẫu âm/tên tranh đang làm, không trộn lại câu hướng dẫn; nhờ Thỏ để nghe gợi ý.

- QA giao diện trang trại: `.tools/check-farm-world.cjs` kiểm tra 5 giai đoạn × 5 viewport, nền dọc/ngang, nút tối thiểu 44px, điều hướng màn thấp và reduced motion.


- QA bản đồ hiện tại: `.tools/check-farm-trail.cjs` (đường cong/toàn cảnh/vuốt/chạm đồ vật), `.tools/check-farm-world.cjs` (5 giai đoạn × 5 viewport), cùng kiểm tra expanded game/edge/audio. `check-farm-pan.cjs` là kiểm tra bản nhóm luống cũ, không dùng làm gate mới.

## Art trang trại — lượt tinh chỉnh 20/11/2026

- Art được tạo bằng công cụ imagegen tích hợp trong phiên Codex, có ảnh nền làm tham chiếu; không tuyên bố đã hỏi ChatGPT web hoặc biết model ảnh phía sau.
- `assets/farm/props-atlas.webp`: atlas trong suốt 1536×1024, lưới 3×2. Hàng trên cây/ao/nhà kho, hàng dưới đất mầm/đất hoa/cụm cỏ. CSS chọn từng ô, không dùng art vector phẳng cũ trên bản đồ. 273200 byte.
- `assets/farm/characters-atlas.webp`: atlas trong suốt 2172×724, ba ô Thỏ/gà/bướm. SVG chỉ làm cửa sổ cắt atlas raster, giữ nguyên cấu trúc nút và hoạt ảnh. 211150 byte. Thỏ vẫn trắng, khăn xanh, có bàn tay gợi ý.
- Đường đất nhiều lớp màu cát dịu, sỏi nhỏ thay vạch đứt đường xe. Bệ vần là mảng đất có viền cỏ, nhãn vần rõ ở phía trước. Trạng thái hoa dùng sprite riêng; không xóa tiến độ.
- PNG nguồn chỉ giữ local (`props-master.png`, `characters-master.png`, gitignore); WebP dùng trong game và gói bàn giao. Kiểm thử UI không xác nhận hiệu quả học với bé thật.
- Scan Impeccable đã chạy; các nhắc về hoa nở, bảng gỗ, màu cầu vồng và chiều sâu màu xanh thuộc phong cách game có chủ đích. Một số pseudo-element cũ bị ẩn bởi farm.css; không đổi toàn game sang giao diện đơn sắc theo detector.

## Bố cục thống nhất — 20/11/2026

- Nền đang hoạt động là `assets/farm/world-map.webp` (1774×887, 224770 byte). Cảnh được bố cục lại với nhà kho/vườn cây ở rìa trên, đất chơi thoáng và không có hàng rào/cổng chắn điểm vần. Dùng chung cho camera bản đồ và nền màn học. `world-desktop.webp`/`world-mobile.webp` là art phiên bản trước, giữ để tham khảo.
- `farm.css` đã viết lại thành một lớp giao diện thống nhất, thay các override tích lũy. Cùng vật liệu kem, viền nâu nhạt, xanh lá và đổ bóng mềm trên thanh điều khiển, bảng câu hỏi, cài đặt và điều hướng.
- Màn chính không có ba bảng tiêu đề/lời nhắc/gesture rải giữa cảnh. H1 và lời nhắc vẫn có trong accessibility tree; gợi ý kéo nằm cạnh Thỏ. Giảm vật trùng lặp (không thêm nhà kho tí hon giữa đất), tăng độ rõ của biển vần; cây/hoa và năm chấm thể hiện trạng thái.
- Bướm/gà là con của `.farm-trail`, cuộn cùng đất. Khi đổi màn phải đưa chúng về body TRƯỚC `choices.replaceChildren`, rồi gắn lại khi mở bản đồ; tránh mất con vật sau lần vào bài đầu.
- Hoa tiến độ và Thỏ trong hướng dẫn nghe dùng cùng atlas art, giữ DOM cánh hoa và đích bay phần thưởng. Năm chấm màu vẫn phản ánh số câu đúng, hoa nở đủ khi hoàn thành lượt.
- Nhật ký `#observer` được chuyển vào `#audio-settings`; IDs, opt-in, giới hạn 200 dòng và CSV giữ nguyên. Không đưa nó trở lại lớp nổi che cảnh.

- Cài đặt mở thành panel dưới thanh HUD, nút bánh răng giữ nguyên vị trí; không che nút tắt tiếng. Đóng bằng Esc hoặc chạm ra ngoài. Kiểm tra `.tools/check-unified-ui.cjs` gồm 5 viewport, nhật ký, hit test nút âm thanh và giữ con vật. Bộ audio 39 Bắc/37 Nam cùng 10 lượt ngẫu nhiên đã kiểm tra sau đổi bố cục.

## Phản hồi đồ vật — 20/11/2026

- Đã sửa lỗi CSS `button:active` làm mất translate(-50%,-50%) của vùng chạm cây/hồ, khiến vật trượt khỏi ngón tay. Scene hit target giữ nguyên hình chữ nhật lúc ấn/thả; chỉ sprite con chuyển động.
- Hồ đứng yên, ripple clip trong ellipse mặt nước (tọa độ local theo atlas), không nhảy/nhấp nháy cả đảo. Cây chỉ xoay nhẹ quanh gốc, lá rơi từ tán có trọng lực. Hiệu ứng là con của vật nên di chuyển cùng camera; không còn cụm hạt cố định trên viewport.
- `farm-sound.js` quản lý kênh audio riêng với 8 WAV trong `audio/farm/`; một tiếng mỗi lần, 2 biến thể gà và nước, không trộn click nút chung lên đồ vật. Giảm tiếng dưới lời đọc, không đổi voice/music volume và không ngắt speaker.
- Gà: bản ghi thật CC0 AGFX, nguồn và chỉnh sửa trong `audio/farm/SOURCES.md`; các foley nước/lá/gỗ/chân/cánh khác là tổng hợp local, không giả nhận là bản thu. Dữ liệu WAV mono 32kHz, tổng 383712 byte, manifest hash đi kèm.
- Chạm liên tục có ngưỡng 280ms/vật; chỉ tối đa 4 cụm hiệu ứng, tự dọn sau 1.1 giây. Tắt tiếng dừng ngay; rời màn/ẩn tab dừng và dọn. Reduced motion giữ phản hồi tĩnh và tiếng; không tự phát khi tab hiện lại.
- Hướng dẫn kéo tự ẩn sau lần khám phá đầu trong phiên, không tiếp tục lắc khi bé đã biết. Kéo cảnh không kích hoạt vật, không phát cả tiếng chạm khoảng trống, không vào bài nhầm.
- QA `.tools/check-farm-play.cjs`: hình chữ nhật lúc giữ tay, hồ/cây/6 loại tiếng, thực phát WAV, một kênh, voice duck/mute, không tiếng khi kéo, dọn lúc đổi màn/ẩn tab, giảm chuyển động và cảm ứng. Chưa thử với bé thật.


## Khu Toán tư duy — 20/11/2026

- Nút Học vần / Toán tư duy trên bản đồ dùng chung trang trại. Mỗi khu giữ vị trí camera, deck, tiến độ và hoa riêng; không xóa dữ liệu học vần.
- thinking.js/thinking.css có 68 câu/bảng: Tìm bạn (13), Xếp hình (16), Cộng trừ (16), Mật mã hình (16), Sudoku hình 5×5 (7). Mỗi lượt toán 7 câu. Cộng trừ chọn 4 câu cộng và 3 câu trừ trong phạm vi 5; mật mã đến tổng 8, có ba số hạng.
- Hai hoặc ba đáp án bằng hình. Bé chạm hình để đếm, chạm lại không đếm trùng; phần trừ gạch những hình đã bớt. Đếm dở được lưu. Không tính giờ/phạt, không tự chuyển bài.
- assets/thinking/objects.webp là atlas 4×3; events.webp là ba cảnh bóng lăn/rơi/bay. Art mới từ imagegen; hình toán và sơ đồ tạo bằng SVG để giữ số lượng chính xác.
- audio/thinking/bac và nam dùng cùng Trúc Ly/Thỏ Nam, manifest hash và câu đọc đầy đủ. Không đọc ID thinking-*. Mọi tài nguyên self-host theo CSP hiện có.
- QA .tools/check-thinking-game.cjs kiểm tra 33 câu sai/gợi ý/đúng, 28 bố cục, đổi khu, chạm đếm và khôi phục; .tools/check-thinking-flow.cjs kiểm tra lượt hoàn thành, deck, audio, vùng chạm và CSP. Vẫn cần đánh giá với bé thật.


## Điều hướng chọn khu — 20/11/2026

- Học vần / Toán tư duy giữ nhãn một dòng trên màn nhỏ. Hover chuột chỉ hiện aura xanh nhạt, không đổi khu hoặc phát lời; aria-pressed=true giữ nền xanh hiện có. Có focus bàn phím riêng, tôn trọng reduced motion và không dùng hover dính trên cảm ứng.
- Nút Về vườn kèm ngôi nhà hiện ở vị trí chọn khu khi đang mở bài (giới thiệu/câu hỏi/kết thúc). Gọi chung returnToGarden, giữ deck, câu đang làm và hình đã đếm; không phụ thuộc vào nhận biết logo là nút về nhà.
- Đã kiểm tra Chrome ở 320×568, 390×844, 844×390 và 1440×900: aura/selected, vùng chạm nút về vườn, không tràn ngang, phục hồi bài dở và reduced motion. Chưa kiểm tra trên điện thoại thật.


## Vùng an toàn bản đồ — 20/11/2026

- Không đặt level theo phần trăm chiều cao cố định. farm.js đo kích thước thật của HUD, chọn khu, Thỏ, gợi ý và điều hướng để tính dải đặt level/đường đi. Tính lại khi viewport đổi kích thước; tính cả sprite đất vượt ra ngoài nút.
- Màn thấp có Thỏ nhỏ hơn bên trái, điều hướng riêng bên phải. Giảm độ uốn đường và kích thước đất ở chiều cao 500/360px để không đè mục tiêu. Màn rất thấp ẩn gợi ý kéo, vẫn có mũi tên. Nhãn chọn khu một dòng ở cỡ chữ mặc định; được xuống dòng khi tăng chữ để tránh tràn.
- farm-trail clip phần tử trang trí vượt mép để không sinh vùng cuộn trống ở cuối bản đồ.
- .tools/check-map-clearance.cjs kiểm tra 144 trạng thái: 8 kích thước × 2 khu × 9 vị trí camera, sprite level không chạm Thỏ/HUD/điều hướng/gợi ý và biển bài bấm được. Các kiểm tra farm-trail, farm-play, unified-ui cũng đã qua. Bằng chứng Chrome mô phỏng, chưa phải điện thoại thật.


- Chơi lại bài: nút cạnh Về vườn trong .lesson-navigation, hiện trên mọi màn của level. Bắt đầu lượt mới ngay ở câu đầu (học vần 5 câu, toán 7 câu), xóa draft của lượt cũ (đếm/chữ/lựa chọn), giữ hoa hoàn thành và dữ liệu các bài khác. Đã kiểm tra cả toán/học vần và vùng bấm ở 4 viewport.


- Toán 7 câu/lượt: lời mở đầu/kết thúc Bắc và Nam nói bảy câu/cánh hoa. Lượt toán v2 cũ có 5 ID chưa xong giữ nguyên thứ tự, câu và draft, nối thêm 2 ID khác. Hoa hoàn thành cũ vẫn giữ. Đọc độ dài theo roundSize(entry), không dùng 5 cố định cho tiến độ, bản đồ hay resume. QA .tools/check-math-seven.cjs.


## Sudoku hình 5×5 — 20/11/2026

- Nhóm thứ năm trong Toán tư duy; 7 bảng/lượt. Đây là Sudoku hình theo hàng/cột (Latin square), không có ô vùng 3×3. Năm ký hiệu khác nhau cả hình lẫn màu; mỗi hàng và cột có đủ năm ký hiệu, không lặp.
- 7 bảng gốc, mỗi bảng 11 ô thiếu, có đúng một nghiệm theo kiểm tra backtracking. Chạm ô trống để chọn, chọn một trong 5 hình phía dưới. Không tính câu hoàn thành cho đến khi điền hết bảng. Chọn sai giữ nguyên bảng, Thỏ chỉ hàng/cột và gợi ý đúng ô hiện tại.
- Draft lưu sudokuFilled và sudokuCell; reload giữ ô đang chọn và các hình đúng đã điền. Reset tạo lượt mới, không xóa hoa cũ. Ô trống tối thiểu 44×44px; màn thấp được cuộn dọc để giữ kích thước chạm.
- thinking.js/thinking.css dùng SVG, không thêm thư viện hay ảnh ngoài. Audio toán 76 đoạn/giọng, gồm 4 câu Sudoku. QA .tools/check-sudoku.cjs kiểm tra nghiệm duy nhất, hàng/cột, sai/gợi ý, điền ngoài thứ tự, reload, 4 viewport, hoàn thành 7 bảng và reset.


## Reset toàn bộ tiến độ — 20/11/2026

- Cài đặt → Tiến độ chơi → Reset toàn bộ level; cần bấm Reset tất cả ở phần xác nhận trong panel. Giữ tiến độ hủy thao tác, đóng cài đặt cũng đóng xác nhận.
- Reset toàn bộ khác Chơi lại bài: xóa completed/progress/round của mọi level (cả khóa level cũ), bộ nhớ session và vị trí camera cả hai khu; về bản đồ với các level mới. Giữ giọng/âm lượng/nhạc, nhật ký và dữ liệu khác trên cùng origin. Không dùng localStorage.clear().
- Nếu trình duyệt không cho xóa storage, chỉ xác nhận reset trong phiên và nói rõ dữ liệu lưu chưa xóa được. Không tự chạy reset trên dữ liệu thật của người dùng khi thêm tính năng.
- QA .tools/check-reset-progress.cjs: hủy giữ nguyên dữ liệu, xóa 10 level/bản lưu/khóa cũ/bộ nhớ, giữ tùy chọn và nhật ký, reload cùng 4 bố cục cài đặt. Dữ liệu kiểm tra trong Chrome riêng.


- Sudoku cập nhật: mỗi bảng đúng 11 ô cần điền và 14 ô cho sẵn. Bộ đếm Đã điền x/11 ô tách riêng tiến độ 7 bảng; chọn ô rồi chọn hình, tự chuyển sang ô trống tiếp theo. Các ô trống cũ được giữ trong mẫu mới nên draft đang chơi không mất hình đã điền. Mỗi hàng/cột có tối đa 3 ô trống; 7 bảng đều có nghiệm duy nhất.


## Tăng độ khó theo ảnh mẫu — 20/11/2026

- Giữ toàn bộ ID cũ để tiếp tục lượt đã lưu. Thêm 28 câu thử thách, tổng 68. Không xóa hoa/draft khi nâng ngân hàng.
- Tìm bạn có điều kiện phủ định và vé xanh/hai chấm/cắt góc; đáp án nhiễu sai từng chi tiết. Xếp hình có ma trận đổi chỗ, xoay mũi tên, bớt hai hình, thu nhỏ, nhóm AAB/ABC, tháp bốn tầng và vị trí ba hình. Tiêu đề ma trận không tiết lộ phép biến đổi.
- Cộng trừ đến 9, phép tính hai bước và số hạng còn thiếu, vẫn có hình/chạm đếm hỗ trợ. Mật mã có ba ký hiệu, ba số hạng và phép trừ liên tiếp. Sudoku giữ đúng 11 ô trống và nghiệm duy nhất.
- Lượt mới Tìm bạn/Xếp hình/Mật mã chọn ít nhất 5 câu challenge + 2 câu quen. Cộng trừ chọn 4 addition và 3 subtraction từ challenge. Lượt đang lưu vẫn giữ câu cũ.
- Audio thinking có 85 câu/giọng; bổ sung lời hướng dẫn theo dạng, dùng lại đoạn đúng nội dung. UI đã kiểm tra 61 câu không phải Sudoku, 4000 deck và 36 bố cục; Sudoku/reset/tiến độ được kiểm tra riêng. tests/validate-thinking.cjs dùng Node chuẩn, không cần thư viện/model, có thể chạy sau clone.


## Nền iPhone và safe area — 20/11/2026

- index.html bật viewport-fit=cover; safe-area.css tải sau các lớp giao diện. Root và body dùng cùng ảnh world-map.webp thay vì chỉ màu xanh pastel; màu dự phòng/theme-color #98c70d lấy gần màu cỏ thực trong ảnh. Backdrop cao ít nhất viewport và dùng 100lvh để không hụt nền khi thanh Safari co giãn.
- Chỉ điều khiển được inset: HUD/cài đặt/chọn khu/nút về vườn theo safe-area-inset-top; Thỏ/điều hướng theo bottom; bề ngang né trái/phải khi xoay. Dải đặt level vẫn đo vị trí DOM thực nên tự theo các khoảng này. Không khóa zoom và không giả lập/vẽ đè thanh Safari.
- Safari có thể tự tô màu giao diện trình duyệt; không cam kết ảnh nền sẽ thay thế hoàn toàn vùng status/address bar. Cần kiểm chứng trên phiên bản iOS thật của người dùng. Tham khảo chính thức: https://webkit.org/blog/7929/designing-websites-for-iphone-x/ và https://webkit.org/blog/11989/new-webkit-features-in-safari-15/.
- QA .tools/check-safe-area.cjs: Chrome, 6 cỡ màn hình, mô phỏng inset 20–59px trên/21–34px dưới và inset ngang; 60 trạng thái bản đồ, màn bài/cài đặt. check-map-clearance và check-unified-ui kiểm tra hồi quy inset=0. Đây không phải kiểm chứng Safari trên thiết bị thật.

## Cập nhật trải nghiệm bé — 20/11/2026

Quy tắc trong mục này thay thế các hướng dẫn cũ về nghe hai loa/chọn rồi xác nhận. Tên hiển thị là Vườn Bé Khám Phá, không đổi khóa localStorage/origin. Mỗi vần giữ 10 ID migration, 9 câu được chọn/8 kiểu, mỗi lượt 5 kiểu khác nhau. :listen nghỉ dùng, bản lưu cũ hiển thị dạng nghe tiếng chọn tranh và bỏ draft loa cũ.

Chạm một đáp án là chấm; chọn đôi đủ hai hình là chấm, sai thì chọn lại cả cặp để không lộ nửa đúng; ghép chữ và lật thẻ vẫn cần nhiều chạm theo nội dung. Không tự chuyển bài. Sai có màu hổ phách, ký hiệu thử lại và chime nhẹ; đúng có dấu tích lớn, 26 hạt giấy, tiếng vỗ tay tổng hợp, lời khen và đánh vần sau kết quả. Reduced motion giữ dấu tích nhưng bỏ chuyển động. Không gọi hiệu ứng tổng hợp là bản ghi vỗ tay thật.

Giọng nói phát .82 giữ cao độ, nghỉ thêm160ms giữa câu; cue phát1. Đặt defaultPlaybackRate trước src và playbackRate sau src để trình duyệt không reset tốc độ. phonics-spelling.js có15 kế hoạch cho5 vần/10 tiếng; audio/spelling có15 đoạn/giọng, audio/learning có2 lời chỉ dẫn mới/giọng. Trên màn đúng chỉ giữ một nút Nghe Thỏ đánh vần, ẩn mẫu/đáp án trùng để rút chiều dài.

Tập đọc là ghi âm/nghe lại, không chấm. Người dùng đã từ chối dịch vụ bên ngoài ở giai đoạn này. Bấm Đọc thử mới xin micro; tối đa6giây, MediaRecorder/Blob tạm trong RAM, URL bị hủy khi đổi màn/ẩn tab. Track dừng cả khi quyền mic trả về trễ sau điều hướng. Không gửi audio/transcript, không lưu audio vào nhật ký. Nhạc và lời dừng trong lúc ghi; thiết bị từ chối/không hỗ trợ vẫn bấm Câu tiếp theo bình thường. QA dùng fake device, không micro thật.

child-experience.css tải sau safe-area.css, đổi ảnh bằng --farm-scene theo html[data-subject]. Toán có math-world.webp xanh bạc hà với cây hình học; học vần giữ world-map.webp. Logo hai dòng ở màn hẹp; nốt nhạc và loa có icon tắt riêng. Nền vẫn phủ cả root/body/safe area khi cuộn màn kết quả.

manifest.webmanifest + meta apple-mobile-web-app-capable/status-bar-style black-translucent + icon180/192/512 cấu hình mở toàn màn từ Home Screen. app-mode.js chỉ hướng dẫn trên iOS tab thường, ẩn khi installed. Không thêm service worker/offline cache; không hứa kiểm soát Safari chrome. Ứng dụng Home Screen có thể dùng storage riêng; hướng dẫn cài nói rõ điều này.

Kiểm chứng hiện tại: tests/validate-thinking.cjs, validate-spelling.cjs, validate-app-shell.cjs portable; .tools/check-child-flow.cjs kiểm tra45câu và2500deck, âm đánh vần sau đúng/tốc độ thực. check-child-platform kiểm tra4trạng thái icon, guide iOS/installed và từ chối micro. Hồi quy safe-area60trạng thái, map144trạng thái, cài đặt5viewport, Sudoku/reset. Ảnh mô phỏng320/390/ngang/desktop đã rà; chưa nghe thử với bé hoặc kiểm tra iPhone thật. Script expanded game/audio cũ có giả định xác nhận, cần cập nhật trước khi dùng lại.

## Rút ngắn thao tác đầu tiên — 20/11/2026

Sau khi cho bé4tuổi chơi, người dùng báo bé chạm nghe vần liên tục thay vì bấm Bắt đầu, và chú ý hơn sau3câu. Màn chào cũ có mẫu âm tương tác nổi bật và nút vào chơi riêng; thiết kế mới loại bước này. Chạm cây vào thẳng câu1, lời đầu là hướng dẫn nhiệm vụ và mẫu; không chèn giới thiệu Thỏ trước thao tác.

Lượt vần mới mở bằng match rồi word-picture; mỗi câu một đáp án, tiếp đến nhà/hoa, điền/ghép chữ, cuối cùng lật/chọn đôi. Không đổi deck/draft cũ. Mẫu vần là span giấy nhạt, nghe lại qua nút Nghe mẫu. Vùng đáp án của2câu đầu có nét viền và bàn tay nhắc chạm hai nhịp, không chỉ riêng thẻ đúng, pointer-events none, không hoạt động liên tục. Trên điện thoại thu gọn Thỏ/phần chữ hướng dẫn lặp (vẫn có lời và nội dung hỗ trợ đọc màn hình),3thẻ match cùng hàng.

Nút Chơi tiếp có mũi tên28px/vùng chạm62px và hai nhịp sáng, đặt ngay dưới kết quả đúng trước nghe đánh vần/ghi âm. Không chuyển tự động và không ép chờ nghe hết. Đánh vần vẫn chỉ sau đúng. Reduced motion bỏ nhắc động; giữ viền/bàn tay tĩnh. QA Chrome4viewport, giữ bài ghép dở và kiểm tra lỗi JS. Đây là thay đổi dựa trên quan sát, chưa xác nhận cải thiện chú ý ở lượt bé chơi lại.

## Giảm dò đáp án và độ dài Sudoku — cập nhật20/11/2026

Mục này thay thế quy tắc Sudoku11ô/tự chuyển ô/chấm từng ô và tự guided sau2lần sai trước đây. Người dùng thấy7bảng×11ô dễ nản và việc chọn sẵn ô + báo đúng/sai từng ô khuyến khích dò. Lượt Sudoku mới có5,5,6,6,7,8,9ô (46lần điền tối thiểu thay vì77), sắp theo độ khó; mỗi bảng đều một nghiệm và giải được bằng single-candidate hàng/cột. ID/solution giữ nguyên, holes là subset của mẫu11ô cũ, lượt đã lưu giữ thứ tự/hoa. Hình đã lưu ở các ô chuyển sang given được thay bằng given đúng; hình ở ô còn trống giữ nguyên kể cả sai, không tự sửa cho bé.

Không tự chọn ô đầu/ô tiếp theo. Bé chạm ô cần điền hoặc sửa rồi chọn hình; sau điền bỏ chọn, mọi ô cần điền đều chỉnh được. Không chấm từng hình, không phát câu khen lặp. Khi đủ bảng kiểm tra tất cả hàng/cột; chỉ các dòng có lặp được tô hổ phách và chỉ dẫn sửa. Chỉ một lời nhắc lỗi cho cả đợt sửa, không lặp mỗi lần thay hình. Đúng cả bảng mới có hoa/chúc mừng. boardNeedsReview và mọi giá trị0..4 được lưu trong draft. Chạm Thỏ chỉ hướng dẫn hàng/cột của ô bé tự chọn; không tô đáp án.

Các dạng khác lưu needsIndependentTry khi sai hoặc nhờ Thỏ. Sau khi tìm đúng thì giữ cùng slot, xóa hỗ trợ/tried/memory/letters và đổi vị trí thẻ (bảo đảm khác), chưa cộng hoa; bé tự làm lại mới cộng. Bản lưu giữ cờ này để reload không né được. Không giảm hoa cũ/timer/nút xác nhận. Vẫn có thể đoán đúng lần đầu hoặc hai lần, nên không gọi đây là đo/chấm mức hiểu.

Thêm thinking-codes-advanced và thinking-arithmetic-30, mỗi nhóm7câu, tổng7nhóm/82câu và12level tính cả vần. Nhóm cộng trừ mới4addition/3subtraction, mọi giá trị trung gian/kết quả0..29; số hai chữ số dùng nhóm10+chấm lẻ trong SVG tránh clipping. Mật mã phóng to symbol/legend/biểu thức và bỏ bố cục hai cột ép nhỏ ở landscape. Thứ tự level cũ giữ nguyên, hai level mới ở cuối; reset duyệt allLessons nên xóa cả12.

QA portable validate-thinking kiểm tra82câu, uniqueness và single-candidate Sudoku, phạm vi dưới30, đủ85audio/giọng. check-thinking-reasoning kiểm tra46ô, sai/sửa/reload, no-auto-pick/no-per-cell-oracle,14câu mới với thử lại độc lập,16bố cục; child-flow kiểm tra45câu vần; map-clearance144trạng thái với7nhóm toán. Chưa kiểm chứng lần chơi lại của bé.

## Mở rộng thành10vần — 20/11/2026

Append im,it,ut,uc,oc vào lessons, giữ5vần đầu cùng ID/deck/progress. Các vần mới đều hai chữ, dùng cơ chế ghép/điền hiện có không cần thay hợp đồng lưu. Hai tiếng/vần và một tranh nhiễu: chim/tim(mèo),vịt/mít(cam),bút/nút(cua),cúc/trúc(nón),cóc/sóc(đàn). Kiểm tra bỏ dấu thanh vẫn kết thúc bằng đúng vần, không bỏ dấu mũ/trăng để né khác vần.10tranh SVG mới kế thừa nét viền/màu hiện có, không thêm thư viện/raster hoặc asset ngoài.

Giữ câu đầu match, câu2word-picture rồi mới tăng thao tác;5câu/lượt. Tổng90câu đang dùng/100ID,30kếhoạch spelling(10vần+20tiếng) cho mỗi giọng. Bắc thêm15mẫu thành54, Nam thành52; không ghi đè mẫu cũ. North sea-g2p hiểu im/it/ut/uc/oc/i/u là English nên ép âm vị Việt; manifest ghi phonemes. Spelling dùng cùng mẫu vần và token mới(i,u,chờ,trờ,vờ,vít), chỉ sau đúng. Cách đọc vần kết thúc t/c theo ít/út/úc/óc như mẫu át đã dùng; không thêm lời hướng dẫn vào âm mẫu.

Bản đồ vẫn camera ngang liên tục,10điểm tự tính chiều rộng và safe band. Reset duyệt17level; giữ các khóa cũ. QA validate-spelling10.000deck/30spellplans/ảnh và âm/hash, child-flow90câu, check-new-rhymes trọn5lượt mới/giữ run an/bấm oc cuối bản đồ, map144trạng thái và reset17level. Tranh đã rà ở browser riêng; chưa xác nhận nghe cùng người dùng hoặc thử với bé.

## Hai bước theo4bài mẫu mới — 20/11/2026

Thêm level thinking-two-step/Hai bước ở cuối bản đồ toán,7câu gồm2swap đồ chơi,2swap bạn,2cờ,1robot. Tổng8nhóm/89câu toán,18level cả10vần. Các ID cũ giữ nguyên. Ảnh lá cờ có vòng khoanhC nhưng điều kiện thêm nơ/giữ1sao cho đáp ánA, dữ liệu dùng quy tắc thay vì vòng khoanh.

Swap lưu initial và2cặp tên; applySwaps tìm vị trí hiện tại của từng đồ vật ở mỗi bước. Hàng ban đầu cùng chip bước1/2 hỗ trợ nghe/nhìn, không tự chạy demo đáp án hoặc hiện trung gian. Phương án nhiễu là chỉ swap đầu và đảo thứ tự; vì hai phép đổi chung một đối tượng, ba kết quả khác nhau. Change-task lưu initial và hai thuộc tính cần đổi; target giữ mọi thuộc tính khác. Cờ đổi nền/thêmnơ/giữsao, robot đổi mũ/thêmnơ/giữáo. Nhãn aria mô tả từng hình, không bật mí lựa chọn đúng.

SVG thêm toy-ball/toy-car/toy-bear/seat-bear/seat-fox vào cùng atlas code-native; cờ/robot vẽ SVG qua thinkingSvg, giữ palette/viền. Thẻ đáp án swap một hàng ngang mỗi phương án, rộng cả panel, chiều cao dưới145px; phải override aspect-ratio cả outer và inner visual. Thu gọn meadow trên điện thoại; vẫn cho cuộn để giữ hình/chữ đủ lớn. Chọn đáp án chấm ngay, dùng cùng cơ chế tự thử lại sau sai/gợi ý.

Portable validate-thinking kiểm tra applySwaps và mergechanges đúng, không trùng phương án; check-two-step kiểm tra7câu/sai/đúng/tựthử/16bố cục/whole-round persist. Map-clearance và reset mở rộng8nhóm/18level. Bắc/Nam thinkingSpeech94đoạn (9câu đọc mới); không đổi giọng hay vần cũ. Chưa kiểm tra4dạng mới với bé thật.

## Chuyện số theo4bài ảnh mới — 20/11/2026

Thêm thinking-number-stories/Chuyện số ở cuối bản đồ,7câu gồm2dâu bớt-rồi-thêm,2bãi xe ra-rồi-vào,1bóng bị che và2xu trong túi. Ví dụ mẫu:4−1+2=5,4−2+1=3,5−2=3,4−3=1. Giữ trạng thái đầu/2thao tác hoặc tổng/phần thấy được làm dữ kiện, không trực quan hóa sẵn đáp án. Tổng9nhóm/96câu toán và19level với10vần.

number-story lưu family/item/total/removed/added/visible, answer tính theo loại. Dữ liệu phần bị che không được render thành từng vật sau màn/trong túi; chỉ vẽ màn hoặc túi dấu?. Tổng được minh họa ở ô tham khảo riêng, cảnh dưới chỉ có phần nhìn thấy. Đáp án dùng story-count group cùng đồ vật, không cần đọc chữ/số. Nhiễu gồm số ban đầu, số sau lượt đầu hoặc phần nhìn thấy; ba count khác nhau. Không tự gợi ý sau sai, cùng independent retry đã có.

SVG thêm strawberry/coin cùng palette; xe/bóng dùng toy-car/toy-ball. Thẻ đáp án một cột, height không thành ô vuông; model có thứ tự bước1/2 và từRa/Vào hoặcBớt/Thêm. Giữ vùng chạm44px, cho cuộn để không thu nhỏ dữ kiện. Story map icon có layout riêng tránh3ảnh tràn nhãn.

QA portable validate-thinking96câu và công thức story; check-number-stories so sánh count DOM với model/đáp án, scene không vẽ vật ẩn, thử sai/đúng/tựthử,16bố cục và7câu hoàn thành. Map-clearance144trạng thái, reset19level. ThinkingSpeech103đoạn/giọng, thêm7prompt/2hint bằng mô hình local. Chưa thử nhóm câu mới với bé thật.

## Level Nhìn từ trên xuống — 20/11/2026

Thêm thinking-top-view ở cuối bản đồ,7câu với số tầng2,3,3,4,4,5,5; tối đa5. Lượt mới shuffle rồi sort theo số tầng để tăng dần, hai câu cùng mức có thể đổi thứ tự. Không đổi deck đã lưu hoặc ba câu tháp trong Xếp hình cũ. Tổng10nhóm toán/103câu,20level cả10vần.

Colors lưu dưới→trên; target vòng ngoài→trong phải cùng thứ tự. Reverse và swap hai màu trong tạo nhiễu, không đổi palette/count. Hai tầng dùng2phươngán khác nhau, các câu3–5tầng có3. Bản vẽ cũ width178−45i sẽ âm ở tầng5, nên riêng5tầng giảm35/tầng, top38. Câu level mới có zoom viewBox để năm vòng hiện rõ, model tower240×210desktop/220×195mobile; không tự hiện hình top-view đúng cạnh tháp. Giữ cơ chế chạm chấm trực tiếp và thử lại sau sai/gợi ý.

Tái dùng prompt/hint/success của dạng tháp cũ nên không sinh/đổi file âm thanh. QA portable kiểm tra count/hoánvị/đáp án103câu, check-top-view28bố cục và positive geometry, thứ tự mức/reload/full7câu; map144trạng thái và reset20level. Đã rà hình5tầng ở320px, chưa thử level mới với bé thật.

## Tổ chức3phần và lượt ngắn theo thao tác — 20/11/2026

Theo yêu cầu mới không cố định7câu, cơ cấu hiện hành được hợp nhất ở docs/MATH_STRUCTURE.md (thay các độ dài trước đó). Nhóm Quan sát&hình:observe5,logic5,top-view5; Số&phép tính:arithmetic6,number-stories4,arithmetic-305; Suy luận:codes5,two-step4,codes-advanced4,sudoku3. Ngân hàng/ID/103câu không đổi. Quy luật không chọn tháp trong deck mới để không trùng level nhìn từ trên, vẫn khôi phục câu tháp cũ. Stories/Two-step mỗi lượt đủ4họ dạng, tính có cơ cấu cộng/trừ, tháp2/3/4/5/5, Sudoku19–21ô.

Nav3nút math-sections nhảy camera tới đầu phần, không lọc vào khung mới/khóa tiến độ. Tên phần và độ dài xuất hiện trên biển. Active phần theo tâm camera; safe band có tính thanh này, màn ngang từ500px với chiều cao<=500px đặt chọn khu/chọn phần song song. Thêm tap SFX, focus và reduced motion. Ẩn nav trong bài/Học vần.

ReadRun nhận math deck3..7, không còn nối deck5lên7. Run đã xong xét done với ids.length, không với roundSize mới. Giữ deck7dở kể cả done6trong Sudoku mới3. Completion bằngflag/runxong/terminalcount cũ được bảo toàn qua cache và materialize key, rawpartial4không được xem là completed vì mục tiêu mới4. Chơi lại tạo goalmới; reset xóa cache. Lời mở/kết thúc chung không nói7để đúng cảlegacy/new. Chi tiết và QA tại tài liệu cơ cấu.


## Cải thiện chống bấm mò — 20/11/2026

Tìm ra đáp án sau một lần sai/trợ giúp chưa nhận hoa. Bé làm một lượt độc lập: ưu tiên câu tương tự khác cùng dạng, cùng level và không nâng từ thường lên challenge; nếu không có biến thể thì đổi vị trí đáp án của câu cũ. Không thêm nút xác nhận hoặc tăng số cánh hoa. Sai ở lượt luyện cũng cần luyện độc lập tiếp. Câu luyện lưu riêng practiceQuestionId trong draft, deck gốc không đổi.

Không gạch các thẻ sai để bé loại dần; câu chọn đôi sai phải chọn lại cả cặp, không bật mí một nửa đúng. Hấp thụ cú chạm dồn trong 650ms phản hồi, giữa các chạm đáp án tối thiểu300ms; không khóa để bắt nghe hết lời. Sudoku vẫn chỉ kiểm tra bảng hoàn chỉnh. Đây là giảm khả năng bấm mò, không phải chứng nhận bé hiểu bài; cần quan sát bé dùng thật để điều chỉnh tải luyện tập.


## Làm rõ thao tác và phản hồi — 20/11/2026

Thông báo thử lại/luyện tương tự đứng ngay trước vùng đáp án, không dưới các thẻ. Luyện tương tự dùng nền xanh nhạt, biểu tượng mầm và nhãn Tự thử cạnh số câu; sai giữ màu hổ phách. Feedback là live region polite/atomic. Về vườn có nền xanh, Chơi lại là tác vụ phụ màu kem; cả hai giữ vùng chạm tối thiểu44px. Focus bàn phím rõ trên các nút.

Bài toán dùng Nghe lại đề, Sudoku dùng Bảng thay Câu. Màn dọc cao từ600px thu nhỏ khoảng trang trí Thỏ/hoa và padding bảng toán, giữ nguyên tranh và vùng chạm đáp án. Thu âm sau kết quả đổi nhãn Đọc thử thành Thu giọng con, trạng thái dừng vẫn rõ; chỉ ghi/nghe trên máy. CSS child-experience.css, không thay cơ chế chấm/lưu.

QA Chrome15bố cục câu hỏi/luyện/kết quả ở5kích thước, safe-area mô phỏng60trạng thái, child-flow90câu và micro giả; chưa thử với bé hoặc iPhone thật.


## Sửa đúng một chi tiết — 20/11/2026

Level Sửa một điểm thuộc Quan sát & hình, sau Tìm bạn.7câu trong ngân hàng, lượt4câu gồm2mũ/2túi. Mẫu ảnh được chuyển thành bài gốc bằng SVG: yêu cầu gồm màu, có/không nơ, có/không chấm; chọn đồ vật khác đúng1thuộc tính. Hai nhiễu cần2và3thay đổi. Chỉ dùng3yêu cầu tách rời, không hiện hình đích hoàn chỉnh hoặc chỉ điểm cần sửa trước đáp án.

Mỗi câu có giọng đọc đủ3điều kiện Bắc/Nam. Luyện độc lập sau sai đổi câu cùng object. Giữ một chạm/chọn, không kéo thả, không thêm xác nhận. Bản đồ thêm1node, reset21level tự duyệt chung; không xóa/deck/key cũ. UI28bố cục và logic khoảng cách thuộc tính được kiểm chứng, chưa thử với bé thật.


## Căn tâm bài học và giải thích sửa một điểm — 20/11/2026

Màn desktop từ901px dùng một cột cho bảng chính trong child-experience.css; cột Thỏ cũ không còn đẩy bảng lệch tâm. Tâm bảng theo tâm vùng an toàn của HUD. Thỏ/chậu hoa thành hai vị trí tách dọc bên trái, không chồng nhau hoặc chắn bảng. Khi vùng an toàn hẹp, giới hạn chiều rộng bảng để chừa đủ chỗ cho Thỏ; mobile giữ bố cục cũ. Không đổi bản đồ hay dữ liệu tiến độ.

Sau khi trả lời đúng Sửa một điểm, hiển thị hình con chọn → hình đáp ứng yêu cầu và ghi đúng thao tác duy nhất (đổi màu/thêm,bỏ nơ/chấm). Sơ đồ chỉ xuất hiện sau turn.finished; không chỉ đáp án trước khi bé làm, không thay điều kiện luyện độc lập/giọng có sẵn. Nút Chơi tiếp giữ vị trí ưu tiên trước phần giải thích.

QA tests/check-lesson-layout.cjs:30bố cục bài/luyện/kết quả và9cấu hình safe inset bất đối xứng, kiểm tra tâm với HUD, không tràn ngang/Thỏ-chậu-bảng không chồng; check-one-detail28bố cục và independent-practice193câu hồi quy. Vẫn cần thử trên thiết bị thật.


## Sửa chữ bản đồ bị che trên điện thoại — 20/11/2026

Thinking-node dùng luồng flex dọc: icon, biển tên, chấm tiến độ, số câu/bảng; không xếp các phần bằng tọa độ tuyệt đối trùng nhau. Vòng số level ở bên trái icon. SVG Sudoku bị giới hạn đúng khung icon, tên dài được xuống dòng. Ở chiều cao<=360px bỏ nhãn phần và số câu phụ, còn tên bài/chấm; thanh phần vẫn có phía trên.

farm.js đo chiều cao lớn nhất của tất cả node và độ nhô thật của nền trang trí để tính safe band. Đồ vật và bạn nhỏ nằm giữa hai node, kích thước giới hạn theo khoảng ngang; ẩn khi đi qua HUD/Thỏ/điều hướng để không chen vào vùng chạm. Không thay trạng thái chấm/lưu/âm thanh.

QA nội bộ88vị trí trên8kích thước,144trạng thái bản đồ và60safe-inset. Kiểm tra cả icon-đè-nhãn/number-đè-nhãn, không chỉ việc nút level bị HUD che như kiểm tra cũ. Chrome mô phỏng, chưa kiểm tra trên iPhone thật.


## Chỉ đánh vần từ thực sự thuộc câu — 20/11/2026

Người dùng yêu cầu bỏ thu âm ở màn kết quả và muốn câu tập đọc riêng. Bản sửa hiện bỏ DOM/script/lời gọi thu âm sau đáp án; không thêm dịch vụ tự chấm khi chưa thống nhất nơi xử lý giọng. Không thay nhạc nền.

Cả10vần dùng cùng quy tắc: có từ cụ thể trong câu thì chỉ đánh vần đúng từ đó sau kết quả đúng (nút→nút, sen→sen, cặp hai tranh→hai từ của cặp). Các câu chỉ nhận diện/ghép vần không thêm từ ví dụ và không hiện khung đánh vần rỗng. Không lấy mặc định từ đầu tiên của lesson. Màn kết quả không có lời mời đọc bút khi câu không hỏi bút. Câu tập đọc riêng/chấm đúng từ hoặc phát âm là hạng mục đang chốt phương án, chưa bật.


## Cập nhật hiện hành — 21/11/2026

Người dùng chọn Đọc từ cho Thỏ nghe bằng nhận giọng trình duyệt, biết giọng có thể gửi tới dịch vụ hãng. reading-question.js dùng SpeechRecognition/webkitSpeechRecognition vi-VN, không MediaRecorder/upload API riêng/lưu bản ghi hoặc transcript vào storage/nhật ký. Chỉ khởi động khi bấm mic; dừng lời mẫu/cue trước nghe; abort khi rời màn, nghe mẫu, ẩn tab hoặc hết thời gian. So khớp đúng toàn bộ từ NFC có dấu; không phải điểm phát âm chuẩn. Sai phải luyện độc lập theo luồng chung; im lặng/lỗi không thưởng hoa. Không hỗ trợ hoặc lỗi quyền/dịch vụ có câu tranh thay thế cùng từ, không tự đánh dấu đúng.

Mỗi vần có12ID (1retired,11active),9kiểu. Lượt mới vẫn5câu: match→word-picture→sort/water→missing/build/memory/pair→read-word. Ưu tiên từ đọc khác câu tranh. Thêm2câu đọc mỗi vần; không đổi ID/deck/draft cũ. Lời hướng dẫn learningSpeech3đoạn/miền. Đánh vần chỉ từ thực sự của câu, không fallback vần/từ đầu; không còn recorder sau kết quả.

Scenery không còn tự ẩn khi đi sau HUD/Thỏ. Gà đi ở dải50% và căn giữa khoảng ngang, tách khỏi ao ở79%. Khu vần giữ cây/ao; khu Toán dùng tháp/vòng hình học với hiệu ứng sao. Thỏ ngoài vườn để chào/nhảy, có chú thích; trong bài vẫn là trợ giúp. Không sửa nhạc nền.

QA:20từ đọc dùng recognizer giả (không bật mic thật), sai/quyền bị từ chối/không hỗ trợ/lưu retry/kết quả muộn/4layout;193câu không giọng hồi quy,90câu chỉ đánh vần đúng từ;88vị trí bản đồ và144vùng an toàn. Chưa xác minh chất lượng nhận giọng bé trên iPhone thật. Các mục cũ nói chưa bật ASR hoặc ẩn scenery/9câu8kiểu đã bị thay thế bởi cập nhật này.


## QA câu đọc từ màn ngang — 21/11/2026

Câu read-word dùng panel block để không thừa cột đáp án của layout cũ. Trên màn ngang từ600px/cao<=540px, tranh/từ ở cột trái, mic/trạng thái ở cột phải, chú thích trải hết chiều rộng. Khối bài đọc được căn tâm trong bảng; màn dọc giữ một cột. tests/check-reading-question.cjs kiểm tra thêm tâm khối ở4kích thước, quyền mic/lỗi và kết quả giả lập. Không thay xử lý âm thanh hoặc tiêu chí nhận từ.


## Hai thẻ giống mẫu, không đoán thẻ úp — 21/11/2026

Sau phản hồi người dùng, dạng memory giữ ID cũ nhưng đổi thành Tìm hai thẻ giống mẫu: cả4thẻ mở sẵn, chọn đủ2mới chấm, không có lượt dò thông tin bị tính sai. Sai cặp thì xóa cả cặp; retry độc lập vẫn mở mặt chữ sau đổi vị trí. selected lưu mảng như pair, memoryOpen giữ tương thích draft/QA; không thay deck hoặc hoa cũ. Lời hướng dẫn memory được đưa vào learningSpeech (4đoạn mỗi miền). tests/check-visible-pairs.cjs kiểm tra10vần/mặt thẻ/không chấm thẻ đầu/đủ2mới qua/lựa chọn dở reload; các kiểm tra90câu và193câu hồi quy vẫn áp dụng.


## Micro sẵn sàng — 21/11/2026

Không báo sẵn sàng chỉ từ onstart của dịch vụ. Chờ audiostart (hoặc soundstart/speechstart/interim nếu hãng thiếu sự kiện) mới đổi nút xanh và bắt đầu cửa sổ15giây; chờ mở mic tối đa20giây. Có trạng thái đã nhận tiếng nói/đợi kết quả, interim không chấm. Không đặt ngưỡng âm lượng hoặc confidence, không tự bật lại mic; lỗi/im lặng không tính sai. Không tăng gain giả hay mở thêm getUserMedia vì recognizer quản lý nguồn mic. Vẫn cần thử iPhone thật; QA dùng recognizer giả. Không sửa nhạc nền.


## Vần ai — 22/11/2026
Bài11 thêm cuối bản đồ, tranh tai/chai, lượt5câu gồm câu đọc từ. Hai từ có mẫu Bắc/Nam và đánh vần sau đúng theo từ thực tế; không đánh vần mặc định cho câu chỉ có vần. Giữ ID/tiến độ/deck của10vần cũ; không thay ngân hàng toán. 33kế hoạch đánh vần mỗi miền; mẫu Bắc57/Nam55.


## Ba dạng theo ảnh — 22/11/2026
- Ghép mảnh: nằm trong Quan sát, chọn một bộ gồm2mảnh để ghép kín hình lưới. Có thể xoay, không lật. 7câu trong ngân hàng,4câu mỗi lượt, tăng dần từ6đến9ô. Tất cả phương án của cùng câu có cùng diện tích. Sau đúng mới hiện cách ghép hai màu.
- Đếm khối: nằm trong Số&tính,7câu/4câu mỗi lượt từ4đến18khối, tối đa4tầng. Vẽ SVG chiếu trục đo từ ma trận cột kín, nói rõ không có khoảng rỗng. Cột cao ở sau, thấp dần về phía nhìn để bé suy được phần đỡ bị che; sau đúng mới hiện chiều cao các cột và phép cộng tổng.
- Ghép từ theo tranh: bài riêng ở cuối Học vần,8câu/5câu mỗi lượt. Tranh+tiếng đầu+ô trống; nghe tên tranh qua Nghe mẫu, chạm từ hoàn thành để chấm ngay. Giữ chọn đúng chưa thưởng ngay sau sai/nhờ Thỏ. Không tăng số vần từ11lên12.
- Giữ bộ SVG và Nunito hiện có, vùng chạm>=44px, ba hàng phương án ghép mảnh gọn trên điện thoại; không cần kéo thả. Bản đồ và reset gồm25level.
