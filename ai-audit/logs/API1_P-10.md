# Log API1 – P-10

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:00:29 +07:00 (Asia/Saigon)
- Bước HW: P-10 · Pool A · `POST /api/login`

## Prompt

```text
Với API Pool A `POST /api/login` vừa được chốt, hãy đọc mục 1.2 của API specification, FR-02 của SRS và quy định header của HW06. Liệt kê riêng body, header, path và query. Với mỗi trường, nêu kiểu dữ liệu, tính bắt buộc, căn cứ trong tài liệu và chi tiết chưa có hợp đồng. Phân biệt kiểm tra định dạng email ở giao diện với quy tắc phía API, và phân biệt yêu cầu mật khẩu khi đặt mật khẩu với lúc đăng nhập. Nêu tiền điều kiện để chạy một ca đăng nhập độc lập, kể cả trạng thái khóa theo FR-02. Chỉ phân tích đầu vào và tiền điều kiện ở bước này.
```

## AI output

| Đầu vào | Vị trí | Kiểu | Bắt buộc | Ràng buộc (FR/SEC) | Chưa xác định |
|---|---|---|---|---|---|
| `email` | JSON body | Chuỗi | Có | FR-02 yêu cầu email để đăng nhập. Quy tắc `type="email"` và kiểm tra HTML5 được mô tả ở UI. | Mức kiểm tra định dạng phía API, phân biệt hoa thường, chuẩn hóa khoảng trắng, độ dài và cách xử lý email chưa đăng ký. |
| `password` | JSON body | Chuỗi | Có | FR-02 yêu cầu mật khẩu khớp tài khoản. SEC-01 yêu cầu hệ thống lưu mật khẩu dưới dạng không phải plaintext. FR-01 quy định độ mạnh khi đặt mật khẩu. | Độ dài tối đa, chuẩn hóa đầu vào và phản hồi khi thiếu trường, sai kiểu hoặc rỗng. FR-02 chưa quy định kiểm tra lại độ mạnh tại tuyến đăng nhập. |
| `Content-Type` | Header | Chuỗi | Dùng `application/json` để gửi body theo API spec | Đặc tả mô tả body JSON. | Mã lỗi và cách xử lý khi header trống, sai media type hoặc không có header. |
| `X-Student-Id` | Header | Chuỗi | Có, theo yêu cầu HW06 | Gắn MSSV vào mọi request chạy kiểm thử. | Đặc tả API và SRS không mô tả cách backend xử lý khi thiếu hoặc sai định dạng. |
| `Authorization` | Header | Chuỗi nếu gửi | Không | FR-02 quy định token được cấp sau khi đăng nhập thành công và gửi bằng Bearer ở các yêu cầu có xác thực. | Hành vi của endpoint nếu client gửi kèm header này. |
| Path và query | URL | — | Không có trường được đặc tả | Tuyến cố định `POST /api/login`. | Hành vi với query thừa. |

### Tiền điều kiện

- Backend EShop khả dụng và tài khoản thử nghiệm đã tồn tại, có thông tin đăng nhập chính xác.
- Tài khoản ở trạng thái cho phép đăng nhập. Với các ca độc lập, chuẩn bị tài khoản thử riêng hoặc xác nhận trạng thái ban đầu để số lần sai từ ca trước không ảnh hưởng ca sau.
- Vai trò admin không phải điều kiện đăng nhập. Có thể dùng tài khoản user thường để thiết lập luồng cơ bản.
- FR-02 mô tả khóa 30 giây sau ít nhất ba lần sai liên tiếp. Lần sai tăng bộ đếm đúng một. Cách quan sát bộ đếm trực tiếp và mã lỗi theo từng trạng thái chưa có trong tài liệu.

## Nhận xét của tôi / chỉnh sửa

_Chờ người làm bài xác nhận hoặc chỉnh sửa bảng trước P-11._
