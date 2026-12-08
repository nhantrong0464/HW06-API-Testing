# API1 – Test case bổ sung

Năm ca dưới đây là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Trạng thái hiện tại: chưa chạy.

Quyết định của người làm bài (2026-12-08): các ca này **chưa được tính vào chỉ tiêu ca tự viết**. Chỉ tính những ca người làm bài thực sự tự soạn và có mục tiêu riêng. API1-EXT-001 trùng mục tiêu với API1-TC-042 (P-17) nên đã gộp bước đối chứng vào API1-TC-042 và bỏ khỏi số đếm EXT. API1-EXT-002 trùng mục tiêu với API1-TC-041 (P-17) nên đã gộp bước đối chứng vào API1-TC-041 và bỏ khỏi số đếm EXT. Còn 3 ca EXT đề xuất có mục tiêu riêng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API1-EXT-001 (đã gộp vào API1-TC-042) | Schema / security | FR-02 | JSON hỏng trả lỗi an toàn | Dùng fixture tài khoản đang mở, gửi raw JSON thiếu dấu đóng, sau đó gửi login chuẩn đối chứng. | Từ chối body hỏng, không JWT. Không trả stack trace hay đường dẫn nội bộ. Đối chứng vẫn đăng nhập được. | Bộ gốc chỉ kiểm response JSON của ca thành công và các biến thể giá trị. |
| API1-EXT-002 (đã gộp vào API1-TC-041) | EP | FR-02 | Content-Type rỗng | Gửi cùng body login hợp lệ cho hai request. Một request đặt header Content-Type rỗng và tắt tự sinh header. Request đối chứng dùng application/json. | Ghi status, media type và có/không JWT của cả hai. Khi bị từ chối, response không chứa JWT. Header rỗng được kiểm riêng khỏi header vắng. | TC-026 chỉ bỏ hẳn header. Chính sách Media type rỗng chưa được mô tả. |
| API1-EXT-003 | State | FR-02 | Bộ đếm giữa hai tài khoản độc lập | Dùng hai user fixture A và B. Gửi hai lượt sai cho A, một lượt sai cho B, rồi đăng nhập đúng B và A. | Cả B và A nhận JWT. Lượt sai của B không cộng vào ngưỡng của A. | Các ca chuỗi gốc chỉ dùng một tài khoản. |
| API1-EXT-004 | State / BVA | FR-02 | Lượt đúng ngay sau lần sai thứ ba | Dùng user fixture đang mở. Gửi đúng ba lượt sai liên tiếp, rồi gửi mật khẩu đúng ngay khi lượt thứ ba hoàn tất và trước 30 giây. | Lượt đúng bị từ chối và không cấp JWT. Chạy fixture đối chứng với hai lượt sai để xác nhận thông tin đúng. | TC-034 bắt đầu từ tài khoản đã khóa. Ca này xác minh thao tác kích hoạt khóa. |
| API1-EXT-005 | Schema / privacy | FR-02 / SEC-01 | Phạm vi dữ liệu user trong hai role | Đăng nhập bằng hai fixture riêng user/admin. Kiểm cấu trúc JSON trả về mà không in giá trị token hay dữ liệu bí mật. | Cả hai trả JWT. Không có trường password, password_hash, reset_token, OTP hoặc secret tại mọi cấp trong user. | TC-037 chỉ nêu mật khẩu và hash, chưa kiểm dữ liệu khôi phục trên hai role. |

## Phân tích vì sao AI bỏ sót (P-25)

Claude Code chạy P-25 ngày 2026-12-08 ([log](../../ai-audit/logs/P-25_r2.md)). Cột "Khoảng trống của bộ AI ban đầu" ở trên là nhận định của người làm bài. Bảng dưới là phân tích của AI để đối chiếu. (a) prompt thiếu thông tin, (b) giới hạn model, (c) đặc thù API.

| TC | (a) Prompt | (b) Model | (c) API | Nguyên nhân chính |
|---|---|---|---|---|
| API1-EXT-001 | P-11 chỉ liệt kê giá trị của `email`/`password`, không có tầng parse body. | Mô hình suy luận trên giá trị JSON, mặc định body luôn parse được. | Spec không mô tả lỗi; trang HTML stack trace chỉ thấy khi chạy thật. | (b), (c) |
| API1-EXT-002 | Content-Type được cho như hằng số trong bảng header. | Gộp "vắng" và "rỗng" thành một lớp. | Postman tự thêm header, khó tạo trạng thái rỗng. | (b) |
| API1-EXT-003 | P-12 mô hình hóa một tài khoản, không hỏi về cô lập giữa nhiều người dùng. | FSM một thực thể. | FR-02 không nói rõ bộ đếm theo từng tài khoản. | (a) |
| API1-EXT-004 | P-12 yêu cầu 0-switch/1-switch, không yêu cầu biên tại sự kiện kích hoạt. | Chọn trạng thái "đã khóa" làm tiền điều kiện thay vì kiểm lượt gây khóa. | Phụ thuộc thời gian thực. | (b) |
| API1-EXT-005 | Prompt chưa có danh sách field của `user` vì lúc đó chưa có response thật. | Không biết dữ liệu thật, chỉ nghĩ tới `password`. | Spec không liệt kê field `user`. | (a), (c) |

Đánh giá: hai ca đầu nằm ở tầng HTTP/parser mà prompt không đưa vào mô hình tham số. P-17 sinh lại được chúng (API1-TC-041, API1-TC-042) khi khoảng trống được nêu rõ, nên chỗ thiếu là mô hình độ phủ chứ không phải khả năng sinh ca. Ca 3 và 5 cho thấy prompt nên luôn hỏi về nhiều tác nhân và nên có response thật trước P-15.
