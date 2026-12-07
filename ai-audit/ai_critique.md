# AI Critique

*Bản nháp do AI hỗ trợ. Người làm bài cần đối chiếu và viết phần phản biện cá nhân theo trải nghiệm của mình.*

AI sinh nhanh nhiều phân hoạch cho ba API, nhưng số dòng khiến tôi dễ nhầm độ rộng của danh sách với độ phủ thực tế. Nhiều ca điền “4xx” hoặc “chưa xác định” dù SRS chỉ mô tả hành vi nghiệp vụ. Sau khi đối chiếu đặc tả, tôi phải ghi riêng điều kiện có thể kiểm, mã HTTP quan sát và giả định cần xác nhận. Ca đọc lại đơn API3 còn gần như trùng với ca chuyển trạng thái đầu tiên.

Hai ví dụ cho thấy model bỏ sót ngữ cảnh. Ở API2, response có đủ hai trường tiền kiểu số nhưng sai công thức 10%. Kiểm schema đơn thuần sẽ cho pass. Ở API3, ca dùng JWT user nhận 400 khi yêu cầu chuyển confirmed sang confirmed. Lỗi trạng thái có thể che khuất lỗi phân quyền. Cần một đơn đang pending, cạnh hợp lệ, đối chứng admin và bước đọc lại trạng thái. AI có xu hướng suy rộng từ một response khi prompt thiếu chi tiết fixture và điều kiện trước lúc gọi.

Quy trình phù hợp hơn là chốt nguồn cho mỗi kỳ vọng trước, dùng AI để đề xuất ca và rà độ phủ, rồi duyệt các khoảng trống theo bằng chứng. Với ca bị từ chối, cần kiểm cả dữ liệu giữ nguyên. Báo cáo nên ghi rõ ca nào thực sự chạy và đếm assertion riêng.

Số từ theo khoảng trắng: 236.
