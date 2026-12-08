# Log API2 · P-13

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-13

## Prompt

```text
Rà soát mức áp dụng SEC-01 đến SEC-07 cho API2. Tập trung vào điều kiện bảo vệ, kiểm tra phòng thủ và assertion trên dữ liệu fixture hợp lệ.
```

## AI output

| SEC | Phạm vi | Kiểm tra phòng thủ |
|---|---|---|
| SEC-01 | Ngoài endpoint | Không lưu hoặc thay đổi thông tin mật khẩu. |
| SEC-02 | Áp dụng | Đối chiếu guard JWT với FR-09/C4. JWT hợp lệ của fixture là điều kiện truy cập; kiểm thiếu quyền ở lớp guard. |
| SEC-03 | Ngoài endpoint | Áp mã là chức năng người mua. |
| SEC-04 | Áp dụng khi hiển thị code hoặc thông báo | Review escaping ở UI; dùng nhãn văn bản vô hại. |
| SEC-05 | Áp dụng nếu truy vấn dữ liệu mã | Review việc bind code và định danh khi truy vấn CSDL. |
| SEC-06 | Ngoài endpoint | Không sửa hồ sơ hoặc vai trò. |
| SEC-07 | Ngoài endpoint | Không có OTP. |

Trong Postman, chỉ chạy assertion trên dữ liệu thử thành công và kiểm các trường nhạy cảm khi có response JSON. Các kiểm tra guard, truy vấn tham số hóa và escaping dùng review code hoặc kiểm tra kiểm soát trong môi trường thử nghiệm. Không kết luận đạt SEC chỉ từ một response.

## Nhận xét của tôi / chỉnh sửa

Dùng C4/SEC-02 để chấm điều kiện xác thực. Kết quả kiểm tra tĩnh được thống kê riêng khỏi ca HTTP.
