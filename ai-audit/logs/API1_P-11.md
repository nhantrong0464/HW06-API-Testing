# Log API1 – P-11

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:03:14 +07:00 (Asia/Saigon)
- Bước HW: P-11 · Pool A · `POST /api/login`

## Prompt

```text
Dựa vào bảng P-10 đang dùng cho API Pool A POST /api/login, lập bảng EP/BVA theo từng đầu vào. Dùng biến fixture cho thông tin đăng nhập, giữ các trường còn lại hợp lệ và chỉ rõ cách xử lý mỗi ca độc lập. Phủ trường thiếu, null, rỗng, sai kiểu, Unicode, chuỗi dài và dữ liệu dư. Ghi status và kỳ vọng thông điệp theo API spec §1.2 và FR-02. Với hành vi chưa được đặc tả, phân biệt kiểm thử thăm dò với giả định dùng để đánh giá. Xem header MSSV là yêu cầu cấu hình HW06 và không áp quy tắc độ dài của đăng ký sang đăng nhập.
```

Đầu vào: bảng P-10 trong [01_generate.md](../../apis/API1_PoolA/01_generate.md). Yêu cầu “tiếp theo” được hiểu là dùng bảng hiện tại để thực hiện P-11.

## AI output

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

## Nhận xét của tôi / chỉnh sửa

_Chờ người làm bài duyệt trước P-12._
