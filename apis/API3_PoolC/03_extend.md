# API3 – Test case bổ sung

Năm ca dưới đây là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Trạng thái hiện tại: chưa chạy.

Quyết định của người làm bài (2026-12-08): các ca này **chưa được tính vào chỉ tiêu ca tự viết**. Chỉ tính những ca người làm bài thực sự tự soạn và có mục tiêu riêng. API3-EXT-004 trùng mục tiêu với API3-TC-047 (P-17) nên đã gộp bước đối chứng vào API3-TC-047 và bỏ khỏi số đếm EXT. Còn 4 ca EXT đề xuất có mục tiêu riêng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API3-EXT-001 | Authorization / state | SEC-03 / FR-18 | Role user trên cạnh hợp lệ | Dựng hai đơn pending của fixture. Dùng JWT user đổi đơn A sang confirmed. Dùng JWT admin đổi đơn B sang confirmed. Đọc lại hai đơn qua admin. | A bị từ chối và vẫn pending. B thành công và là confirmed. Ghi mã HTTP theo quan sát. | P-14 dùng confirmed → confirmed nên lỗi có thể đến từ guard chuyển trạng thái. |
| API3-EXT-002 | State | FR-10 / FR-18 | Cạnh cấm không ngăn cạnh hợp lệ sau đó | Admin dùng một đơn pending. Gửi pending → delivered, đọc lại. Tiếp theo gửi pending → confirmed rồi đọc lại lần hai. | Lần một báo lỗi và đơn giữ pending. Lần hai thành công và đơn chuyển confirmed. | TC-007 dừng ở review guard. Chuỗi này kiểm cơ chế phục hồi sau lần từ chối. |
| API3-EXT-003 | State | FR-10 / FR-18 | Không đổi đơn đối chứng sau hủy | Tạo hai đơn confirmed độc lập A và B. Admin hủy A, sau đó đọc lại A và B bằng API quản trị. | A chuyển canceled, B vẫn confirmed. Kiểm kết quả theo đúng ID từng đơn. | Các ca cạnh hợp lệ chỉ đọc lại đơn mục tiêu. |
| API3-EXT-004 (đã gộp vào API3-TC-047) | EP / state | FR-10 / FR-18 | Mảng status chứa một giá trị hợp lệ | Admin dùng đơn pending. Gửi status là mảng chỉ có chuỗi confirmed rồi đọc lại đơn. Dùng fixture khác gửi confirmed kiểu chuỗi để đối chứng. | Mảng bị từ chối, đơn giữ pending. Chuỗi hợp lệ cập nhật đơn đối chứng sang confirmed. | TC-032 chỉ thử kiểu số, nên chưa kiểm cách parser xử lý mảng một phần tử. |
| API3-EXT-005 | State | FR-10 / FR-18 | Sau delivered, lần cập nhật sau bị từ chối | Admin dựng đơn shipping, chuyển sang delivered và đọc lại. Tiếp theo gửi trạng thái canceled, đọc lại đơn. | Lượt một thành công. Lượt hai báo lỗi và trạng thái cuối vẫn delivered. | TC-015 review một cạnh từ delivered. Ca này xác nhận trạng thái kết thúc sau thao tác thành công qua API. |

## Phân tích vì sao AI bỏ sót (P-25)

Claude Code chạy P-25 ngày 2026-12-08 ([log](../../ai-audit/logs/P-25_r2.md)). Cột "Khoảng trống của bộ AI ban đầu" ở trên là nhận định của người làm bài. Bảng dưới là phân tích của AI để đối chiếu. (a) prompt thiếu thông tin, (b) giới hạn model, (c) đặc thù API.

| TC | (a) Prompt | (b) Model | (c) API | Nguyên nhân chính |
|---|---|---|---|---|
| API3-EXT-001 | P-13 yêu cầu kiểm bảo mật phòng thủ, nên SEC-03 thành ca review (API3-TC-040). | Không lường được thứ tự guard có thể che lỗi quyền. | Cần hai fixture và hai role. | (a) |
| API3-EXT-002 | P-12 chỉ yêu cầu chuỗi 1-switch trên cạnh hợp lệ. | Sinh mỗi cạnh độc lập, không ghép cạnh cấm với cạnh hợp lệ. | — | (a) |
| API3-EXT-003 | Không yêu cầu oracle tác dụng phụ. | Oracle chỉ đặt trên đối tượng đích. | Cập nhật theo ID dễ nhầm đơn. | (b) |
| API3-EXT-004 | — | EP kiểu dữ liệu chọn một đại diện (số) cho lớp "sai kiểu". | Parser có thể ép mảng một phần tử thành chuỗi. | (b) |
| API3-EXT-005 | Không yêu cầu kiểm trạng thái kết thúc qua thực thi. | Ưu tiên review guard. | Cần ba bước dựng tới `delivered`. | (c) |

Đánh giá: điểm chung là bộ AI ban đầu kiểm từng cạnh và từng guard riêng lẻ, thiếu ca nhiều bước và oracle trên đối tượng không phải đích. API3-EXT-004 được P-17 sinh lại thành API3-TC-047 khi G3-4 được xác nhận.

### Tổng hợp 3 API

- 4/15 ca được P-17 sinh lại khi khoảng trống được nêu (API1-EXT-001/002, API2-EXT-004, API3-EXT-004): lỗi ở mô hình độ phủ, không ở khả năng sinh ca.
- 5/15 ca cần nhiều tác nhân hoặc đối tượng đối chứng (API1-EXT-003, API2-EXT-003, API2-EXT-005, API3-EXT-001, API3-EXT-003): prompt P-11/P-12 nên có câu hỏi bắt buộc về cô lập và tác dụng phụ.
- 3/15 ca cần chuỗi trạng thái nhiều bước hoặc endpoint khác (API2-EXT-002, API3-EXT-002, API3-EXT-005).
- 3/15 ca còn lại do kỹ thuật hoặc dữ liệu chưa có trong prompt: biên tại sự kiện gây khóa (API1-EXT-004), field thật của `user` (API1-EXT-005), quan hệ metamorphic (API2-EXT-001).
- Lưu ý quy trình: [03_extend.md](03_extend.md) ghi các ca EXT là "bản đề xuất có AI hỗ trợ", trong khi P-25 và PROMPTS.md (nhóm 3) giả định ca EXT do người làm bài tự viết. Quyết định của người làm bài: giữ ghi nhận bản đề xuất có AI hỗ trợ và chưa tính các ca này vào chỉ tiêu tự viết.
