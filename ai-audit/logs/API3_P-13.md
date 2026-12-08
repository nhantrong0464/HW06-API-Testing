# Log API3 · P-13

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-13

## Prompt

```text
Rà soát mức áp dụng SEC-01 đến SEC-07 cho API3. Tập trung vào điều kiện bảo vệ, kiểm tra phòng thủ và assertion trên dữ liệu fixture hợp lệ.
```

## AI output

| SEC | Phạm vi | Kiểm tra phòng thủ |
|---|---|---|
| SEC-01 | Ngoài endpoint | Không lưu hay trả mật khẩu theo nghiệp vụ. |
| SEC-02 | Áp dụng | Review guard xác thực bắt buộc và kiểm điều kiện cấp quyền. |
| SEC-03 | Áp dụng | Review guard vai trò admin; phân biệt danh tính admin và user fixture ở tầng middleware. |
| SEC-04 | Gián tiếp | FR-18 yêu cầu UI admin hiển thị địa chỉ an toàn. |
| SEC-05 | Áp dụng nếu truy vấn đơn | Review bind ID/giá trị khi truy vấn và cập nhật. |
| SEC-06 | Ngoài endpoint | Endpoint không cập nhật hồ sơ. |
| SEC-07 | Ngoài endpoint | Không có OTP. |

Trong Postman, chỉ chạy assertion trên dữ liệu thử thành công và kiểm các trường nhạy cảm khi có response JSON. Các kiểm tra guard, truy vấn tham số hóa và escaping dùng review code hoặc kiểm tra kiểm soát trong môi trường thử nghiệm. Không kết luận đạt SEC chỉ từ một response.

## Nhận xét của tôi / chỉnh sửa

Tách review quyền khỏi bằng chứng thực thi API. Lượt mở rộng cung cấp kết quả cho ca kiểm quyền.
