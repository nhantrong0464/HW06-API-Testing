# Log API2 · P-10

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-10

## Prompt

```text
Phân tích riêng POST /api/apply-coupon theo spec và FR-09. Ghi input, nguồn căn cứ, phần chưa xác định và tiền điều kiện.
```

## AI output

| Đầu vào | Vị trí | Kiểu theo API spec | Bắt buộc | Căn cứ và khoảng trống |
|---|---|---|---|---|
| code | Body JSON | Chuỗi | Cần để áp mã | FR-09/C1 yêu cầu tồn tại và đang hoạt động. Chưa có quy tắc phân biệt hoa/thường, trim, Unicode, độ dài. |
| total_amount | Body JSON | Số theo mẫu | Cần có tổng để tính C3 | FR-09/C3 so tổng với ngưỡng. Chưa xác định chính sách số âm, số lẻ, làm tròn và nguồn tổng cho chính endpoint này. FR-08 quy định tính lại tổng ở checkout. |
| user_id | Body JSON | Số nguyên theo mẫu | Chưa nêu | FR-09/C4–C5 gắn xác thực và lượt dùng với người dùng. Chưa nêu hợp đồng trường này hoặc quy tắc xử lý khi danh tính khác với JWT. |
| Authorization | Header | Chuỗi Bearer JWT | Có | FR-09/C4 và SEC-02. |
| Content-Type | Header | Chuỗi application/json | Dùng để gửi body JSON | Chưa nêu phản hồi cho thiếu hoặc sai media type. |
| X-Student-Id | Header | Chuỗi MSSV | Có theo HW06 | Chưa có hợp đồng backend cho giá trị thiếu hoặc sai. |
| Path và query | URL | Tuyến cố định | Không có tham số được mô tả | Hành vi với query thừa chưa nêu. |

Tiền điều kiện áp mã gồm tài khoản thử có JWT hợp lệ, mã fixture tồn tại, có hiệu lực, đang hoạt động, đủ ngưỡng và còn lượt. Chốt múi giờ cho ca hết hạn trước khi kết luận ở mốc giao ngày.

## Nhận xét của tôi / chỉnh sửa

Dùng bảng tham số để nối đầu vào với năm điều kiện C1–C5 của FR-09. Ghi riêng phần fixture và nguồn cho từng điều kiện.
