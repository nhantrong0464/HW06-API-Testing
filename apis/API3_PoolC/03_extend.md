# API3 – Test case bổ sung

Năm ca dưới đây là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Trạng thái hiện tại: chưa chạy.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API3-EXT-001 | Authorization / state | SEC-03 / FR-18 | Role user trên cạnh hợp lệ | Dựng hai đơn pending của fixture. Dùng JWT user đổi đơn A sang confirmed. Dùng JWT admin đổi đơn B sang confirmed. Đọc lại hai đơn qua admin. | A bị từ chối và vẫn pending. B thành công và là confirmed. Ghi mã HTTP theo quan sát. | P-14 dùng confirmed → confirmed nên lỗi có thể đến từ guard chuyển trạng thái. |
| API3-EXT-002 | State | FR-10 / FR-18 | Cạnh cấm không ngăn cạnh hợp lệ sau đó | Admin dùng một đơn pending. Gửi pending → delivered, đọc lại. Tiếp theo gửi pending → confirmed rồi đọc lại lần hai. | Lần một báo lỗi và đơn giữ pending. Lần hai thành công và đơn chuyển confirmed. | TC-007 dừng ở review guard. Chuỗi này kiểm cơ chế phục hồi sau lần từ chối. |
| API3-EXT-003 | State | FR-10 / FR-18 | Không đổi đơn đối chứng sau hủy | Tạo hai đơn confirmed độc lập A và B. Admin hủy A, sau đó đọc lại A và B bằng API quản trị. | A chuyển canceled, B vẫn confirmed. Kiểm kết quả theo đúng ID từng đơn. | Các ca cạnh hợp lệ chỉ đọc lại đơn mục tiêu. |
| API3-EXT-004 | EP / state | FR-10 / FR-18 | Mảng status chứa một giá trị hợp lệ | Admin dùng đơn pending. Gửi status là mảng chỉ có chuỗi confirmed rồi đọc lại đơn. Dùng fixture khác gửi confirmed kiểu chuỗi để đối chứng. | Mảng bị từ chối, đơn giữ pending. Chuỗi hợp lệ cập nhật đơn đối chứng sang confirmed. | TC-032 chỉ thử kiểu số, nên chưa kiểm cách parser xử lý mảng một phần tử. |
| API3-EXT-005 | State | FR-10 / FR-18 | Sau delivered, lần cập nhật sau bị từ chối | Admin dựng đơn shipping, chuyển sang delivered và đọc lại. Tiếp theo gửi trạng thái canceled, đọc lại đơn. | Lượt một thành công. Lượt hai báo lỗi và trạng thái cuối vẫn delivered. | TC-015 review một cạnh từ delivered. Ca này xác nhận trạng thái kết thúc sau thao tác thành công qua API. |
