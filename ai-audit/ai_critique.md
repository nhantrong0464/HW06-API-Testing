# AI Critique

*Bản phân tích có AI hỗ trợ. Phần phản biện cá nhân cần phản ánh trải nghiệm của người làm bài.*

AI sinh nhanh các phân hoạch và giá trị biên cho ba API. Audit chỉ xác nhận 29 trong 122 ca gốc là VALID. Nhiều ca gắn “4xx” dù SRS chỉ mô tả hành vi nghiệp vụ, hoặc cần fixture chưa có cách dựng. Ca đọc lại đơn API3 còn trùng mục tiêu với ca chuyển trạng thái đầu tiên. Bảng audit cho thấy ca nào có căn cứ để chấm, ca nào cần sửa và ca nào đã có bằng chứng thực thi.

Ở API2, hai trường tiền có đúng kiểu số nhưng kết quả sai công thức giảm 10%. Kiểm kiểu dữ liệu sẽ bỏ sót lỗi này. Ở API3, phản hồi P-14 trả 400 cho thao tác giữ nguyên trạng thái nên chưa phân biệt được lỗi quyền với lỗi chuyển trạng thái. Ca thực thi mở rộng đã cô lập hai điều kiện và xác nhận BUG-007 qua trạng thái đơn lưu lại. Với BUG-005, bằng chứng cho thấy response để lộ chi tiết nội bộ. Căn cứ FR-02 chỉ hỗ trợ suy diễn cho login, còn CWE-209 dùng để phân loại lỗi.

Generator có thể yêu cầu mỗi expected trỏ về yêu cầu hoặc đặc tả, ghi riêng status quan sát và để tester duyệt fixture. Sau khi sinh ca, tester chọn khoảng trống cần bổ sung và kiểm bản nháp Postman trước khi xuất. Báo cáo đếm ID đã thực thi, assertion và ca review tĩnh theo từng nhóm.
