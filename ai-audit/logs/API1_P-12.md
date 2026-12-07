# Log API1 – P-12

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:06:02 +07:00 (Asia/Saigon)
- Bước HW: P-12 · Pool A · `POST /api/login`

## Prompt

```text
Từ kết quả P-10 và P-11 cho POST /api/login, mô hình hóa trạng thái đăng nhập theo FR-02 và biến thể Pool A trong P-12. Liệt kê các trạng thái ở ngưỡng ba lần sai liên tiếp, tác động của một lượt đúng và việc mở khóa sau 30 giây. Lập bảng trạng thái theo sự kiện, ca 0-switch, chuỗi 1-switch, kết quả không hợp lệ và biên theo số lần sai/thời gian. Với từng ca, ghi tiền trạng thái, sự kiện và kết quả quan sát được trên tài khoản thử nghiệm do người làm bài kiểm soát. Tách kỳ vọng có căn cứ khỏi chi tiết chưa công bố như mã lỗi, mốc đo, việc cập nhật bộ đếm hoặc kéo dài khóa khi có lượt thử trong thời gian khóa.
```

Đầu vào: mục 1.1 và 1.2 trong [01_generate.md](../../apis/API1_PoolA/01_generate.md). Yêu cầu tiếp tục được hiểu là dùng P-11 hiện tại cho P-12.

## AI output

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

## Nhận xét của tôi / chỉnh sửa

_Chờ người làm bài nhận xét trước P-13._
