# Log API1 · P-13

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-13

## Prompt

```text
Rà soát mức áp dụng SEC-01 đến SEC-07 cho API1. Tập trung vào điều kiện bảo vệ, kiểm tra phòng thủ và assertion trên dữ liệu fixture hợp lệ.
```

## AI output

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

## Nhận xét của tôi / chỉnh sửa

Dùng FR-02 để chấm hành vi đăng nhập. Tách kiểm tra rò rỉ dữ liệu trong response khỏi kiểm tra cách lưu mật khẩu.
