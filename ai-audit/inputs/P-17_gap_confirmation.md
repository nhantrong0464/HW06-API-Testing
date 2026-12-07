# P-17 · Quyết định khoảng trống độ phủ

Bảng đối chiếu kết quả P-16 với [SRS](../../docs/spec/SRS_eshop_README.md), bộ TC gốc và [response P-14](P-14_responses.md). Số TC là số ca cần thêm mới. Các chỉnh sửa ca hiện có giữ nguyên ID.

| Mục | Khoảng trống | Quyết định | Căn cứ và cách xử lý | TC mới |
|---|---|---|---|---:|
| G1-1 | EP-12 và EP-21 chưa có ca riêng | Bác bỏ | API1-TC-001 thực thi cùng lúc mật khẩu đúng và JSON hợp lệ. API1-TC-028 đã tách biến thể charset. | 0 |
| G1-2 | EP-25–27, giá trị X-Student-Id | Bác bỏ | Đây là yêu cầu cấu hình bài. Kiểm header đã resolve trong Console, không đặt oracle phản hồi cho FR-02. | 0 |
| G1-3 | Content-Type vắng và rỗng | Thiếu thật | API1-TC-026 chỉ bỏ header. Tách kiểm trường hợp rỗng dưới dạng characterization parser. | 1 |
| G1-4 | Biên sát hết khóa 30 giây | Hoãn | FR-02 và API1-TC-034/035 đã mô tả hai phía. Cần đồng hồ kiểm soát để kiểm đúng mốc. | 0 |
| G1-5 | Hợp đồng lỗi response | Thiếu thật | P-14 có lỗi parser HTML/stack trace, khác 401 JSON trong API1-TC-003/015. Hai ca 401 có thể sửa oracle quan sát được, thêm một ca HTML. | 1 |
| G2-1 | Liên kết user_id với JWT | Hoãn | C4/C5 yêu cầu người dùng xác thực và giới hạn theo người. Cần chốt chính sách với user_id và fixture theo người dùng. | 0 |
| G2-2 | B-H2/B-H3/B-Q1 | Thiếu thật | Spec yêu cầu JSON. Tách vắng/rỗng/text/plain và một ca trường dư để ghi nhận chính sách tiếp nhận. | 4 |
| G2-3 | Múi giờ và mốc expired_at | Hoãn | FR-09 C2 quy định thời điểm hiện tại phải trước expired_at. API2-TC-033 đã có ca đúng mốc, còn thiếu đồng hồ và quy tắc múi giờ. | 0 |
| G2-4 | Ghi nhận thời điểm tăng lượt dùng | Hoãn | C5 định nghĩa ngưỡng. API2-TC-034–036 cần fixture có lượt sử dụng được xác nhận qua checkout. | 0 |
| G3-1 | C-I3 thiếu segment | Bác bỏ | Thiếu đoạn id làm URL khác mẫu route của FR-18. Có thể kiểm ở bộ định tuyến riêng. | 0 |
| G3-2 | C-I6 id dài | Thiếu thật | API3-TC-037–039 chưa phủ chuỗi id dài. Thêm ca characterization, đọc lại đơn đối chứng. | 1 |
| G3-3 | ID số âm và số lẻ | Thiếu thật | API3-TC-038 chỉ thử 0. Tách hai lớp giá trị và kiểm đơn đối chứng giữ nguyên. | 2 |
| G3-4 | Status boolean, mảng, object | Thiếu thật | API3-TC-032 chỉ thử số. FR-10 yêu cầu trạng thái trong enum. Kiểm từ chối và giữ trạng thái. | 3 |
| G3-5 | Trường dư và media type khác | Thiếu thật | Spec mô tả JSON chỉ với status. Tách hai ca characterization có bước đọc lại đơn. | 2 |
| G3-6 | X-Student-Id | Bác bỏ | Cùng phạm vi với G1-2. Kiểm ở cơ chế cấp collection và Console. | 0 |
| G3-7 | Admin shipping → canceled | Hoãn | FR-10 ghi user không tự hủy khi shipping. Sơ đồ không có cạnh admin shipping → canceled. FR-18 dẫn chiếu FR-10 nên cần chốt hợp đồng. | 0 |
| G3-8 | No-op X → X | Hoãn | API3-TC-021–025 đã có cả năm trạng thái. Capture confirmed → confirmed 400 chỉ mô tả một tổ hợp có JWT user. | 0 |
| G3-9 | Cạnh cấm mới ở mức review | Thiếu thật | FR-10 yêu cầu trả lỗi. Nâng API3-TC-006–019 thành ca HTTP với fixture riêng và đọc lại trạng thái. | 0 |

**Nguồn chuyển sang P-17:** G1-3, G1-5, G2-2, G3-2–G3-5 và G3-9. Tổng cộng 14 ca mới đề xuất (API1: 2, API2: 4, API3: 8) và 14 ca cạnh cấm cần sửa bước chạy. Đây là danh sách đề xuất, nên bộ AI ban đầu vẫn gồm 122 ID.

Khoảng trống phát hiện khi đọc response thật: P-14 chưa cô lập được SEC-03 vì request JWT user dùng cạnh no-op. Bộ mở rộng chọn một cạnh hợp lệ với fixture riêng và bước kiểm tra trạng thái sau lời gọi.
