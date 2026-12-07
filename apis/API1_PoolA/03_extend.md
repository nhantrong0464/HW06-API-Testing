# API1 – Test case bổ sung

Năm ca dưới đây là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Trạng thái hiện tại: chưa chạy.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API1-EXT-001 | Schema / security | FR-02 | JSON hỏng trả lỗi an toàn | Dùng fixture tài khoản đang mở, gửi raw JSON thiếu dấu đóng, sau đó gửi login chuẩn đối chứng. | Từ chối body hỏng, không JWT. Không trả stack trace hay đường dẫn nội bộ. Đối chứng vẫn đăng nhập được. | Bộ gốc chỉ kiểm response JSON của ca thành công và các biến thể giá trị. |
| API1-EXT-002 | EP | FR-02 | Content-Type rỗng | Gửi cùng body login hợp lệ cho hai request. Một request đặt header Content-Type rỗng và tắt tự sinh header. Request đối chứng dùng application/json. | Ghi status, media type và có/không JWT của cả hai. Khi bị từ chối, response không chứa JWT. Header rỗng được kiểm riêng khỏi header vắng. | TC-026 chỉ bỏ hẳn header. Chính sách Media type rỗng chưa được mô tả. |
| API1-EXT-003 | State | FR-02 | Bộ đếm giữa hai tài khoản độc lập | Dùng hai user fixture A và B. Gửi hai lượt sai cho A, một lượt sai cho B, rồi đăng nhập đúng B và A. | Cả B và A nhận JWT. Lượt sai của B không cộng vào ngưỡng của A. | Các ca chuỗi gốc chỉ dùng một tài khoản. |
| API1-EXT-004 | State / BVA | FR-02 | Lượt đúng ngay sau lần sai thứ ba | Dùng user fixture đang mở. Gửi đúng ba lượt sai liên tiếp, rồi gửi mật khẩu đúng ngay khi lượt thứ ba hoàn tất và trước 30 giây. | Lượt đúng bị từ chối và không cấp JWT. Chạy fixture đối chứng với hai lượt sai để xác nhận thông tin đúng. | TC-034 bắt đầu từ tài khoản đã khóa. Ca này xác minh thao tác kích hoạt khóa. |
| API1-EXT-005 | Schema / privacy | FR-02 / SEC-01 | Phạm vi dữ liệu user trong hai role | Đăng nhập bằng hai fixture riêng user/admin. Kiểm cấu trúc JSON trả về mà không in giá trị token hay dữ liệu bí mật. | Cả hai trả JWT. Không có trường password, password_hash, reset_token, OTP hoặc secret tại mọi cấp trong user. | TC-037 chỉ nêu mật khẩu và hash, chưa kiểm dữ liệu khôi phục trên hai role. |
