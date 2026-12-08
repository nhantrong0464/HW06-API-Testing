# API1 – Generate với AI – POST /api/login

- Tool / model: OpenAI Codex (GPT-6)
- Thời gian P-10: 2026-12-03 23:00:29 +07:00 (Asia/Saigon)
- Log: [API1 P-10](../../ai-audit/logs/API1_P-10.md)

## 1.1 Phân tích tham số (P-10)

_Đã dùng bảng P-10 hiện tại làm đầu vào P-11 theo yêu cầu tiếp tục._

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

## 1.2 EP/BVA (P-11)

Ca EP độc lập dùng tài khoản thử nghiệm đã tồn tại, chưa bị khóa. Giữ các đầu vào còn lại hợp lệ và chỉ thay đổi đầu vào nêu trong hàng. Dùng dữ liệu thử riêng hoặc đưa tài khoản về trạng thái ban đầu giữa các ca.

- **S** — HTTP `200`, response có `token` và `user` theo API spec §1.2. Chưa có thông điệp thành công bắt buộc.
- **R** — Từ chối đăng nhập, không cấp token. FR-02 yêu cầu thông báo phù hợp, không lộ chi tiết nguyên nhân khi đăng nhập sai. Mã `4xx` là **giả định** cho test; chưa có mã và chuỗi thông báo chính xác. Với request sai cấu trúc, cách API báo lỗi cũng là **giả định**.
- **Q** — Thăm dò. Tài liệu chưa quy định status hoặc thông điệp. Kiểm theo thông tin đăng nhập sau quy tắc xử lý đầu vào thực tế và ghi nhận quy tắc quan sát được.
- **H** — Kiểm tra cấu hình HW06 trước khi gửi. Request phải chứa MSSV đã khai báo. Chưa có status hoặc thông điệp của backend cho trường hợp sai header.

| Tham số | Lớp | Mã | Giá trị đại diện | Kỳ vọng |
|---|---|---|---|---|
| email | Hợp lệ, đã đăng ký | EP-01 | {{loginEmail}} | S nếu mật khẩu khớp. |
| email | Không có tài khoản tương ứng | EP-02 | unregistered@example.test | R. Chuẩn bị fixture sao cho địa chỉ chắc chắn chưa đăng ký. |
| email | Thiếu trường | EP-03 | Bỏ khóa `email` | R. |
| email | Null | EP-04 | `null` | R. |
| email | Rỗng | EP-05 | `""` | R. |
| email | Sai kiểu JSON | EP-06 | `123`, `false`, `[]`, `{}` | R. Tách từng đại diện để chạy. |
| email | Sai định dạng theo UI | EP-07 | `abc` | R nếu không khớp tài khoản. API có validate định dạng riêng hay không vẫn cần xác nhận. |
| email | Có khoảng trắng ngoài | EP-08 | `␠{{loginEmail}}␠` | Q. Ghi nhận API có trim hay giữ nguyên. |
| email | Thay đổi hoa/thường | EP-09 | Tăng chữ hoa ở phần trước `@` của fixture | Q. Ghi nhận quy tắc so khớp. |
| email | Unicode/tiếng Việt | EP-10 | `thử@example.test` | Q. Cần fixture tương ứng nếu muốn xác nhận đăng nhập với email Unicode. |
| email | Chuỗi dài | EP-11 | 4.096 ký tự ASCII trước `@example.test` | Q. Giá trị thăm dò; không suy ra giới hạn từ kết quả một ca. |
| password | Hợp lệ, khớp tài khoản | EP-12 | {{loginPassword}} | S. |
| password | Sai, không khớp tài khoản | EP-13 | Chuỗi thử khác `{{loginPassword}}` | R. |
| password | Thiếu trường | EP-14 | Bỏ khóa `password` | R. |
| password | Null | EP-15 | `null` | R. |
| password | Rỗng | EP-16 | `""` | R. |
| password | Sai kiểu JSON | EP-17 | `123`, `false`, `[]`, `{}` | R. Tách từng đại diện để chạy. |
| password | Unicode/tiếng Việt | EP-18 | Một mật khẩu tiếng Việt khớp fixture, nếu tạo được | S khi có fixture đã xác nhận; nếu không có fixture, ghi ca là bị chặn. |
| password | Có khoảng trắng ngoài | EP-19 | `␠{{loginPassword}}␠` | Q. Đối chiếu xem có quy tắc trim đã được xác nhận hay không. |
| password | Chuỗi dài | EP-20 | Lặp `A` 4.096 lần, khác mật khẩu fixture | R vì không khớp. Giới hạn độ dài và mã lỗi riêng chưa được xác định. |
| Content-Type | Body JSON đúng media type | EP-21 | `application/json` | S khi thông tin đăng nhập hợp lệ. |
| Content-Type | Vắng mặt hoặc rỗng | EP-22 | Xóa header, rồi đặt giá trị rỗng ở ca riêng | Q. Xem console để bảo đảm client không tự thêm header. |
| Content-Type | Media type khác | EP-23 | `text/plain` cho cùng body | Q. Chính sách parse và mã lỗi chưa được công bố. |
| Content-Type | JSON có charset | EP-24 | `application/json; charset=utf-8` | Q. Tài liệu chỉ mô tả body JSON. |
| X-Student-Id | Đúng cấu hình bài tập | EP-25 | {{studentId}} | H đạt. Hành vi đăng nhập theo các đầu vào nghiệp vụ. |
| X-Student-Id | Thiếu, rỗng hoặc môi trường chưa phân giải biến | EP-26 | Vắng header, `""`, hoặc gửi nguyên `{{studentId}}` | H không đạt. Sửa cấu hình bộ chạy trước khi gửi SUT. |
| X-Student-Id | Giá trị khác MSSV được cấu hình | EP-27 | Chuỗi giả lập trên kiểm tra cấu hình | H không đạt. Tài liệu không cung cấp mẫu định dạng để làm BVA. |
| Authorization | Vắng mặt | EP-28 | Bỏ header và xóa cấu hình auth kế thừa | S với thông tin hợp lệ. Đây là endpoint cấp token theo FR-02. |
| Authorization | Có header tùy chọn | EP-29 | Bearer của chính tài khoản thử | Q. Đặc tả chưa quy định cách endpoint xử lý header này. |
| JSON body | Có trường thừa | EP-30 | Thêm `note: "kiểm thử"` | Q. Ghi nhận API bỏ qua hay từ chối trường dư. |
| Query | Có tham số thừa | EP-31 | `?note=kiem-thu` | Q. Ghi nhận API bỏ qua hay từ chối. |

### Giá trị biên

- Email và mật khẩu có các đại diện độ dài **0 và 1** để thăm dò khác biệt giữa rỗng và có dữ liệu. Độ dài 1 không chứng minh một email có định dạng hợp lệ hoặc một mật khẩu hợp lệ. Với cùng fixture, mật khẩu một ký tự khác mật khẩu đã đăng ký thuộc lớp R. Cả hai trường chưa có cận độ dài API được công bố.
- FR-01 có cận 8 ký tự khi **đặt mật khẩu**. Dùng `7/8/9` để kiểm thử quy tắc đó ở luồng đặt mật khẩu. Nếu cần khảo sát `POST /api/login` quanh 8 ký tự, phải xác nhận được fixture riêng và đánh giá theo việc khớp mật khẩu đã lưu.
- Các header không có cận độ dài trong tài liệu. `Content-Type` phân hoạch theo media type, `Authorization` theo sự hiện diện và `X-Student-Id` theo cấu hình bài tập.
- `/api/login` là đường dẫn cố định. Query thừa thuộc nhóm thăm dò. Các mốc số lần sai và thời gian khóa là biên trạng thái, sẽ được phân tích ở P-12.

## 1.3 State transition (P-12)

### Mô hình trạng thái FR-02

Dùng tài khoản thử nghiệm do người làm bài kiểm soát. Mỗi ca dùng một fixture độc lập hoặc xác nhận tài khoản đã về trạng thái ban đầu. `Đ` là một lượt đăng nhập với thông tin đúng. `S` là một lượt đăng nhập với mật khẩu thử sai. Cả hai dùng body JSON hợp lệ và header MSSV đã cấu hình như P-11.

| Trạng thái | Sau sự kiện Đ | Sau sự kiện S | Sau khi hết 30 giây |
|---|---|---|---|
| Mở, 0 lần sai | Mở, 0 lần sai. HTTP 200, có JWT và `user`. | Mở, 1 lần sai. Từ chối và không cấp JWT. | Không có bộ hẹn giờ khóa đang chạy. |
| Mở, 1 lần sai | Mở, 0 lần sai. HTTP 200, có JWT và `user`. | Mở, 2 lần sai. Từ chối và không cấp JWT. | Không có bộ hẹn giờ khóa đang chạy. |
| Mở, 2 lần sai | Mở, 0 lần sai. HTTP 200, có JWT và `user`. | Bị khóa. Từ chối và không cấp JWT. | Không có bộ hẹn giờ khóa đang chạy. |
| Bị khóa, chưa hết hạn | Tiếp tục khóa. Từ chối và không cấp JWT. | Tiếp tục khóa tại thời điểm phản hồi. Từ chối và không cấp JWT. Cách xử lý bộ đếm và mốc hết hạn sau lượt này chưa được nêu. | Mở lại. Một lượt Đ hợp lệ sau khi hết hạn phải đăng nhập được. Giá trị bộ đếm sau hết hạn chưa được nêu. |

FR-02 quy định mỗi lần đăng nhập sai làm tăng bộ đếm một đơn vị và dùng cụm “liên tiếp” để xác định ngưỡng khóa. Việc một lượt Đ ngắt chuỗi sai là hệ quả của điều kiện này, có thể kiểm bằng hành vi sau đó. Bảng mô hình hóa trạng thái nghiệp vụ. Đặc tả chưa có endpoint đọc bộ đếm, mã HTTP lỗi chính xác hoặc thông điệp lỗi nguyên văn. Ca từ chối kiểm tra không cấp JWT đăng nhập và thông báo không tiết lộ nguyên nhân chi tiết. HTTP `4xx` chỉ là giả định như ở P-11.

### Ca 0-switch

| Mã | Tiền trạng thái và cách dựng | Sự kiện kiểm | Kỳ vọng quan sát |
|---|---|---|---|
| ST-01 | Tài khoản mới, chưa có lần đăng nhập sai | Đ | HTTP 200, có JWT và `user`. |
| ST-02 | Tài khoản mới, chưa có lần đăng nhập sai | S | Từ chối lượt S. Dùng ST-04/ST-10 để đối chiếu việc tích lũy tới ngưỡng khóa. |
| ST-03 | Một lần S kể từ trạng thái mở ban đầu | Đ | HTTP 200, có JWT. ST-12 kiểm riêng việc ngắt chuỗi. |
| ST-04 | Một lần S kể từ trạng thái mở ban đầu | S | Từ chối lượt S. Lượt Đ tiếp theo vẫn thành công theo ST-05. |
| ST-05 | Hai lần S liên tiếp kể từ trạng thái mở ban đầu | Đ | HTTP 200, có JWT. Hai lần S vẫn dưới ngưỡng khóa. |
| ST-06 | Hai lần S liên tiếp kể từ trạng thái mở ban đầu | S | Từ chối lượt S. Xác nhận khóa qua quan sát ST-07 hoặc ST-10. |
| ST-07 | Tài khoản thử ở trạng thái bị khóa theo ST-06 | Đ khi chắc chắn chưa hết 30 giây | Bị từ chối dù thông tin đúng, không cấp JWT. |
| ST-08 | Tài khoản thử ở trạng thái bị khóa theo ST-06 | S khi chắc chắn chưa hết 30 giây | Bị từ chối, không cấp JWT. Tác động lên thời điểm hết hạn để thăm dò riêng. |
| ST-09 | Tài khoản thử ở trạng thái bị khóa theo ST-06, không thử thêm trong khi chờ | Đ sau khi chắc chắn đã hết 30 giây | HTTP 200, có JWT. |

### Chuỗi 1-switch và kiểm chứng quy tắc

| Mã | Tiền trạng thái | Hai sự kiện liên tiếp | Kỳ vọng |
|---|---|---|---|
| ST-10 | Đã có hai lượt S liên tiếp | S → Đ trước khi hết hạn | Lượt S chạm ngưỡng. Lượt Đ bị từ chối. Loại trừ trường hợp vẫn mở sau lần sai thứ ba. |
| ST-11 | Đã có một lượt S | S → Đ | Lượt S nâng chuỗi lên hai. Lượt Đ thành công. Loại trừ khóa sớm ở ngưỡng hai. |
| ST-12 | Đã có hai lượt S liên tiếp | Đ → S | Lượt Đ thành công và ngắt chuỗi. Lượt S bắt đầu chuỗi mới. Xác nhận bằng một lượt Đ bổ sung trong ca kiểm chứng. |
| ST-13 | Đang bị khóa, chưa thử thêm trong thời gian chờ | Hết hạn → Đ | Lượt Đ thành công. Loại trừ tình trạng khóa kéo dài quá thời hạn đã quy định. |
| ST-14 | Đã có một lượt S | Đ → S | Lượt Đ ngắt chuỗi. Có thể dùng thêm một lượt S rồi Đ trên cùng fixture để xác nhận khóa chưa xảy ra sau hai lượt sai thuộc chuỗi mới. |

### Chuyển hoặc kết quả không hợp lệ

| Mã | Kỳ vọng bị vi phạm nếu quan sát được | Ca dùng để đối chiếu |
|---|---|---|
| ST-N01 | Một lượt sai duy nhất làm khóa tài khoản đang mở, hoặc làm bộ đếm nhảy đến ngưỡng khóa. | ST-02 và một lượt Đ trên fixture dành riêng cho ngưỡng một. |
| ST-N02 | Hai lượt sai liên tiếp làm khóa trước ngưỡng ba. | ST-05, ST-11. |
| ST-N03 | Ba lượt sai liên tiếp nhưng lượt Đ ngay sau vẫn được cấp JWT. | ST-10. |
| ST-N04 | Đăng nhập đúng khi đang khóa làm mở khóa sớm hoặc cấp JWT. | ST-07. |
| ST-N05 | Chuỗi sai cũ vẫn làm tài khoản bị khóa sau khi một lần đăng nhập đúng đã ngắt chuỗi. | ST-12, ST-14. |
| ST-N06 | Trạng thái khóa vẫn chặn lượt Đ sau khi 30 giây đã hết. | ST-09, ST-13. |

### Giá trị biên của trạng thái

- Ngưỡng số lần sai `2/3/4`. Ở 2 lần, lượt Đ vẫn thành công. Lần thứ 3 đưa tài khoản vào trạng thái khóa. Lần thử tiếp theo trong thời gian khóa phải bị từ chối, còn tác động của lượt đó lên bộ đếm hoặc hạn khóa chưa xác định.
- Thời gian khóa `29/30/31 giây`, dùng fixture riêng cho từng mốc. Ưu tiên đo từ thời điểm server ghi nhận lần sai thứ ba. Nếu chỉ đo ở client, lưu thời điểm gửi/nhận và cân nhắc độ trễ trước khi kết luận. Kỳ vọng 29 giây còn khóa và 31 giây đã mở khi khoảng đo đủ tin cậy. Ca đúng 30 giây cần đồng hồ đủ chính xác để xác định request rơi trước hoặc sau thời điểm hết hạn.
- Các mã ST là mã thiết kế. Những hàng trỏ lại cùng một quan sát được dùng cho truy vết, tránh nhân đôi ca ở P-15.

## 1.4. Security (P-13)

| SEC | Phạm vi | Kiểm tra phòng thủ |
|---|---|---|
| SEC-01 | Áp dụng ở tầng lưu trữ | Review luồng lưu và xác minh mật khẩu tại cấu hình thử nghiệm. Kiểm response đăng nhập của fixture không trả password/hash; điều này không chứng minh cách lưu. |
| SEC-02 | Gián tiếp | Login cấp JWT; dùng token đúng của fixture với một endpoint đọc cần auth để xác nhận luồng chính thống. |
| SEC-03 | Ngoài endpoint | Login không phải thao tác dành riêng cho admin. |
| SEC-04 | Ngoài phần response API | Đánh giá escape ở trình hiển thị thông báo lỗi; kiểm dữ liệu vô hại có dấu tiếng Việt ở UI. |
| SEC-05 | Áp dụng nếu handler truy vấn CSDL | Review source hoặc kiểm tra tĩnh để xác nhận dùng tham số bind cho email. |
| SEC-06 | Ngoài endpoint | Không cập nhật hồ sơ. |
| SEC-07 | Ngoài endpoint | Thuộc luồng OTP. |

Trong Postman, chỉ chạy assertion trên dữ liệu thử thành công và kiểm các trường nhạy cảm khi có response JSON. Các kiểm tra guard, truy vấn tham số hóa và escaping dùng review code hoặc kiểm tra kiểm soát trong môi trường thử nghiệm. Không kết luận đạt SEC chỉ từ một response.

## 1.5. Schema (P-14)

Chạy lại P-14 ngày 2026-12-08 với 4 response thật trong [P-14_responses.md](../../ai-audit/inputs/P-14_responses.md) (Claude Code, [log](../../ai-audit/logs/API1_P-14_r2.md)). Bản chạy 2026-12-03 chỉ có schema theo tài liệu và được giữ trong [log cũ](../../ai-audit/logs/API1_P-14.md).

### Đối chiếu response thật với spec/SRS

| Field | Spec §1.2 / SRS | Response thật (200) | Nhận xét |
|---|---|---|---|
| `token` | Có, chuỗi JWT (FR-02) | Có, chuỗi | Khớp. |
| `user` | Có, chưa liệt kê field | Có, object | Khớp ở mức object. |
| `message` | Không nhắc | `"Login successful"` | Thừa nhưng vô hại. |
| `user.id`, `name`, `email`, `role`, `shipping_address`, `phone` | Không liệt kê | Có | Thông tin hồ sơ bình thường. |
| `user.password` | Không được lộ (SEC-01 về lưu trữ; FR-19 "không lộ mật khẩu" ở màn quản trị) | Có, giá trị dài 9 ký tự (đã che) | Lộ mật khẩu dạng plaintext: BUG-004. |
| `user.reset_token` | Dữ liệu khôi phục mật khẩu (SEC-07) | Có (`null` lúc chụp) | Không nên trả về client. |
| `user.login_attempts`, `user.locked_until` | Trạng thái nội bộ của FR-02 | Có | Lộ cơ chế khóa; FR-02 yêu cầu "không để lộ chi tiết nguyên nhân". |

Lỗi: sai mật khẩu và thiếu email trả 401 JSON `{"error":"Invalid email or password"}`; thông điệp chung, không lộ nguyên nhân (đạt FR-02). JSON hỏng trả 400 `text/html` kèm stack trace và đường dẫn nội bộ.

### Schema response thành công (theo spec, không theo response thật)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "API1 POST /api/login – 200",
  "type": "object",
  "required": ["token", "user"],
  "properties": {
    "message": { "type": "string" },
    "token": { "type": "string", "pattern": "^[A-Za-z0-9_-]+[.][A-Za-z0-9_-]+[.][A-Za-z0-9_-]+$" },
    "user": {
      "type": "object",
      "required": ["id", "email", "role"],
      "properties": {
        "id": { "type": "integer", "minimum": 1 },
        "name": { "type": "string" },
        "email": { "type": "string", "format": "email" },
        "role": { "type": "string", "enum": ["user", "admin"] },
        "shipping_address": { "type": ["string", "null"] },
        "phone": { "type": ["string", "null"] }
      },
      "not": {
        "anyOf": [
          { "required": ["password"] },
          { "required": ["password_hash"] },
          { "required": ["reset_token"] },
          { "required": ["otp"] },
          { "required": ["login_attempts"] },
          { "required": ["locked_until"] }
        ]
      },
      "additionalProperties": true
    }
  },
  "additionalProperties": false
}
```

Giả định cần người làm bài duyệt: `user.required` gồm `id`, `email`, `role` (spec chỉ nói "thông tin user"; `role` suy từ FR-12). Hai field `login_attempts`, `locked_until` bị cấm dựa trên FR-02 "không để lộ chi tiết", không phải câu chữ trực tiếp của SRS.

### Schema response lỗi (chung cho 3 API, theo mẫu quan sát)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Lỗi JSON quan sát được (API1/API2/API3)",
  "type": "object",
  "required": ["error"],
  "properties": {
    "error": { "type": "string", "minLength": 1, "not": { "pattern": "(SyntaxError|node_modules|[(][A-Za-z]:|    at )" } }
  },
  "not": { "anyOf": [ { "required": ["token"] }, { "required": ["stack"] }, { "required": ["discount_amount"] } ] },
  "additionalProperties": false
}
```

Spec không định nghĩa envelope lỗi. Schema này mô tả hợp đồng quan sát được và cần được duyệt trước khi dùng làm oracle Pass/Fail.

### Kiểm schema trên response thật (Ajv 8, draft-07)

Token đã che được thay bằng chuỗi dạng JWT giả và email đã che được thay bằng email hợp lệ trước khi validate, để kết quả chỉ phản ánh cấu trúc.

| Response | Status | Schema | Kết quả | Lý do |
|---|---|---|---|---|
| `API1_ok_login` | 200 | thành công | FAIL | `user` chứa `password`, `reset_token`, `login_attempts`, `locked_until`. |
| `API1_err_wrong_password` | 401 | lỗi | PASS | — |
| `API1_err_missing_email` | 401 | lỗi | PASS | — |
| `API1_err_malformed_json` | 400 | lỗi | FAIL | Content-Type `text/html`, body là stack trace. |

### Ca kiểm schema đề xuất

Đây là assertion gắn vào request đã có, không tăng số TC của P-15.

| ID | Gắn vào | Kiểm | Expected | Căn cứ |
|---|---|---|---|---|
| API1-SCH-01 | API1-TC-001 | Đúng kiểu, đủ field bắt buộc | Body khớp schema thành công. | Spec §1.2, FR-02 |
| API1-SCH-02 | API1-TC-037 | Không có field nhạy cảm ở mọi cấp của `user` | Không có `password`, `password_hash`, `reset_token`, `otp`. | FR-19, SEC-01, SEC-07 |
| API1-SCH-03 | API1-TC-039 | Content-Type | `application/json` (cho phép `; charset=utf-8`). | Spec §1.2 |
| API1-SCH-04 | API1-TC-003, API1-TC-015 | Lỗi 401 khớp schema lỗi | `error` là chuỗi, không có `token`. | FR-02 |
| API1-SCH-05 | API1-TC-042 (P-17) | Lỗi parser | Content-Type JSON, khớp schema lỗi, không stack trace. | FR-02 (không lộ chi tiết) |

## 1.6. Bảng test case AI (P-15)

Tổng số: **40 ca AI dự thảo**. Cột nhãn audit và kết quả chạy ở CSV để trống. Các hàng review là kiểm tra tĩnh có chứng cứ riêng. Dòng có status “chưa xác định” hoặc “giả định” cần đối chiếu trước khi đưa vào bộ chạy.

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API1-TC-001 | EP | FR-02 | Đăng nhập bằng thông tin hợp lệ | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Body dùng email và mật khẩu fixture | 200 | Có token và user. |
| API1-TC-002 | EP | FR-02 | Email chưa đăng ký | Email dự phòng chưa được đăng ký | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Dùng địa chỉ email dự phòng | 4xx (giả định) | Không cấp token. |
| API1-TC-003 | EP | FR-02 | Thiếu email | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Bỏ email | 4xx (giả định) | Không cấp token. |
| API1-TC-004 | EP | FR-02 | Email null | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email=null | 4xx (giả định) | Không cấp token. |
| API1-TC-005 | EP | FR-02 | Email rỗng | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email="" | 4xx (giả định) | Không cấp token. |
| API1-TC-006 | EP | FR-02 | Email kiểu số | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email=123 | 4xx (giả định) | Không cấp token. |
| API1-TC-007 | EP | FR-02 | Email kiểu boolean | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email=false | 4xx (giả định) | Không cấp token. |
| API1-TC-008 | EP | FR-02 | Email kiểu mảng | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email=[] | 4xx (giả định) | Không cấp token. |
| API1-TC-009 | EP | FR-02 | Email kiểu đối tượng | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email={} | 4xx (giả định) | Không cấp token. |
| API1-TC-010 | EP | FR-02 | Email thiếu phần miền | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email=abc | 4xx (giả định) | Không cấp token nếu không có tài khoản phù hợp. |
| API1-TC-011 | EP | FR-02 | Email có khoảng trắng biên | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Thêm một khoảng trắng ở mỗi đầu email | Chưa xác định | Ghi nhận có trim hay giữ nguyên. |
| API1-TC-012 | EP | FR-02 | Thay case phần local của email | Fixture có ký tự thường ở phần local | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Thay case của phần local | Chưa xác định | Ghi nhận quy tắc so khớp. |
| API1-TC-013 | EP | FR-02 | Email tiếng Việt | Fixture email Unicode nếu tạo được | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | email=thử@example.test | Chưa xác định | Ghi nhận hỗ trợ Unicode. |
| API1-TC-014 | BVA | FR-02 | Email dài 4096 ký tự ở phần local | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Dùng địa chỉ dài làm giá trị thăm dò | Chưa xác định | Ghi nhận phản hồi parser và giới hạn nếu có. |
| API1-TC-015 | EP | FR-02 | Mật khẩu sai | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Dùng mật khẩu thử khác mật khẩu fixture | 4xx (giả định) | Không cấp token. |
| API1-TC-016 | EP | FR-02 | Thiếu mật khẩu | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Bỏ password | 4xx (giả định) | Không cấp token. |
| API1-TC-017 | EP | FR-02 | Mật khẩu null | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | password=null | 4xx (giả định) | Không cấp token. |
| API1-TC-018 | EP | FR-02 | Mật khẩu rỗng | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | password="" | 4xx (giả định) | Không cấp token. |
| API1-TC-019 | EP | FR-02 | Mật khẩu kiểu số | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | password=123 | 4xx (giả định) | Không cấp token. |
| API1-TC-020 | EP | FR-02 | Mật khẩu kiểu boolean | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | password=false | 4xx (giả định) | Không cấp token. |
| API1-TC-021 | EP | FR-02 | Mật khẩu kiểu mảng | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | password=[] | 4xx (giả định) | Không cấp token. |
| API1-TC-022 | EP | FR-02 | Mật khẩu kiểu đối tượng | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | password={} | 4xx (giả định) | Không cấp token. |
| API1-TC-023 | EP | FR-02 | Mật khẩu tiếng Việt khớp fixture | Có fixture Unicode xác nhận được | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Dùng mật khẩu tiếng Việt đã đăng ký | 200 | Có token. |
| API1-TC-024 | EP | FR-02 | Mật khẩu có khoảng trắng biên | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Thêm khoảng trắng ở hai đầu | Chưa xác định | Quan sát chính sách bảo toàn ký tự. |
| API1-TC-025 | BVA | FR-02 | Mật khẩu rất dài | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Giá trị dài 4096 ký tự, khác fixture | 4xx (giả định) | Không cấp token. |
| API1-TC-026 | EP | FR-02 | Body JSON thiếu Content-Type | Tắt tự động thêm Content-Type | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Bỏ header Content-Type | Chưa xác định | Ghi nhận parser. |
| API1-TC-027 | EP | FR-02 | Body JSON với media type text/plain | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đặt Content-Type text/plain | Chưa xác định | Ghi nhận parser. |
| API1-TC-028 | EP | FR-02 | Media type có charset UTF-8 | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đặt application/json; charset=utf-8 | Chưa xác định | Ghi nhận parser. |
| API1-TC-029 | EP | FR-02 | Tuyến đăng nhập không cần Authorization | Không kế thừa auth | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đăng nhập hợp lệ, bỏ Authorization | 200 | Có token. |
| API1-TC-030 | EP | FR-02 | Đăng nhập có sẵn token hợp lệ | Có token từ chính fixture | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Gửi kèm Bearer fixture | Chưa xác định | Ghi nhận header có ảnh hưởng hay không. |
| API1-TC-031 | EP | FR-02 | Body có trường ghi chú | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Thêm note tiếng Việt | Chưa xác định | Ghi nhận chính sách trường dư. |
| API1-TC-032 | EP | FR-02 | Query có tham số ghi chú | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Thêm query note | Chưa xác định | Ghi nhận chính sách query thừa. |
| API1-TC-033 | State | FR-02 | Vẫn mở sau hai lần sai | Fixture có 2 lần sai liên tiếp | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đăng nhập đúng | 200 | Có token. |
| API1-TC-034 | State | FR-02 | Còn khóa ở khoảng giây 29 | Fixture bị khóa và đồng hồ đo đủ tin cậy | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Quan sát phép đăng nhập đúng trước khi hết hạn | 4xx (giả định) | Không cấp token khi chưa hết 30 giây. |
| API1-TC-035 | State | FR-02 | Mở lại sau mốc 30 giây | Fixture bị khóa, không có lượt thử xen giữa | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đăng nhập đúng sau giây 31 | 200 | Có token. |
| API1-TC-036 | State | FR-02 | Lượt đúng ngắt chuỗi sai | Fixture đã có hai lượt sai | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đối chiếu trạng thái sau một lượt đúng và chuỗi mới dưới ngưỡng | 200 tại lượt đúng cuối chuỗi | Có token. |
| API1-TC-037 | Security | SEC-01 | Response không chứa dữ liệu mật khẩu | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đăng nhập hợp lệ | 200 | Không có password/hash trong JSON. |
| API1-TC-038 | Review | SEC-05 | Truy vấn đăng nhập dùng tham số bind | Có source hoặc báo cáo kiểm tra tĩnh | `POST /api/login` | — | Review handler đăng nhập | Không áp dụng | Email được truyền qua tham số thay vì ghép chuỗi. |
| API1-TC-039 | Schema | FR-02 | Content-Type phản hồi thành công | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đăng nhập hợp lệ | 200 | Response JSON. |
| API1-TC-040 | Schema | FR-02 | Kiểu của token | Tài khoản thử đang mở và body hợp lệ ngoài trường đang kiểm | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Đăng nhập hợp lệ | 200 | token là chuỗi không rỗng. |

## 1.7. Ma trận truy vết (P-16)

| Tham số, EP, cạnh hoặc quy tắc | TC_ID |
|---|---|
| EP-01 | API1-TC-001 |
| EP-02 | API1-TC-002 |
| EP-03 | API1-TC-003 |
| EP-04 | API1-TC-004 |
| EP-05 | API1-TC-005 |
| EP-06 | API1-TC-006, API1-TC-007, API1-TC-008, API1-TC-009 |
| EP-07 | API1-TC-010 |
| EP-08 | API1-TC-011 |
| EP-09 | API1-TC-012 |
| EP-10 | API1-TC-013 |
| EP-11 | API1-TC-014 |
| EP-13 | API1-TC-015 |
| EP-14 | API1-TC-016 |
| EP-15 | API1-TC-017 |
| EP-16 | API1-TC-018 |
| EP-17 | API1-TC-019, API1-TC-020, API1-TC-021, API1-TC-022 |
| EP-18 | API1-TC-023 |
| EP-19 | API1-TC-024 |
| EP-20 | API1-TC-025 |
| EP-22 | API1-TC-026 |
| EP-23 | API1-TC-027 |
| EP-24 | API1-TC-028 |
| EP-28 | API1-TC-029 |
| EP-29 | API1-TC-030 |
| EP-30 | API1-TC-031 |
| EP-31 | API1-TC-032 |
| ST-05/ST-11 | API1-TC-033 |
| ST-07/ST-10 | API1-TC-034 |
| ST-09/ST-13 | API1-TC-035 |
| ST-12/ST-14 | API1-TC-036 |
| SEC-01 | API1-TC-037 |
| SEC-05 | API1-TC-038 |
| Schema | API1-TC-039, API1-TC-040 |

### Khoảng trống và trường hợp phủ yếu

Các EP-12 và EP-21 nằm trong fixture hợp lệ EP-01. EP-25–EP-27 kiểm ở cấu hình bài tập, chưa có TC HTTP. Cần tách ca thăm dò media type vắng/rỗng, kiểm mốc sát hết khóa khi có đồng hồ đủ chính xác và xác nhận quy tắc response lỗi.

Các ca có cùng request nhưng kiểm điều kiện khác, như response JSON và kiểu trường, có thể dùng chung một lần chạy với nhiều assertion. Các ca thăm dò cần xác nhận expected trước khi dùng để chấm Pass/Fail.

## 1.8. Bổ sung có xác nhận (P-17)

Chạy P-17 ngày 2026-12-08 với hai mục người làm bài xác nhận "Thiếu thật" trong [P-17_gap_confirmation.md](../../ai-audit/inputs/P-17_gap_confirmation.md): G1-3 và G1-5 (Claude Code, [log](../../ai-audit/logs/API1_P-17_r2.md)). Các mục bác bỏ (G1-1, G1-2) và hoãn (G1-4) không sinh ca.

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API1-TC-041 | EP | FR-02 | Content-Type rỗng | Tài khoản thử đang mở. Tắt tự động thêm Content-Type. Request đối chứng dùng `application/json`. | `POST /api/login` | Content-Type: (giá trị rỗng); X-Student-Id: {{studentId}} | Body login hợp lệ, header Content-Type có mặt nhưng rỗng | Chưa xác định | Characterization: ghi status, media type và có/không token. Nếu không phải 200 thì body không có `token`. Đối chứng JSON vẫn trả 200 và token. Ghi kết quả cạnh API1-TC-026 (header vắng) để tách hai lớp vắng và rỗng. |
| API1-TC-042 | Schema / Security | FR-02 | Lỗi parser JSON không lộ chi tiết | Tài khoản thử đang mở | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Raw body `{"email":` (JSON thiếu dấu đóng), sau đó gửi login chuẩn đối chứng trên cùng tài khoản | Theo quan sát | Từ chối, không JWT, không lộ chi tiết nội bộ. Đối chứng JSON hợp lệ cấp JWT. Ghi mã, media type và schema lỗi theo quan sát. |

Chỉnh sửa ca hiện có theo G1-5 (giữ nguyên ID, không tính thêm): API1-TC-003 và API1-TC-015 đổi Status từ `4xx (giả định)` thành `401` và Expected thành `error = "Invalid email or password"`, không có `token`, khớp schema lỗi. Căn cứ: P-14 và FR-02 (thông báo lỗi không lộ nguyên nhân).

Quyết định trùng lặp (người làm bài, 2026-12-08): giữ API1-TC-041 và API1-TC-042 làm ca chính. Bước đối chứng hữu ích từ API1-EXT-002 và API1-EXT-001 đã gộp vào hai ca này. Hai ca EXT bị bỏ khỏi số đếm EXT, xem [03_extend.md](03_extend.md).

Tổng sau P-17: 40 ca P-15 đã audit + 2 ca P-17 = 42 ID.  Nhãn P-17: 0 VALID, 2 INCOMPLETE. [Chi tiết audit](02_audit.md).
