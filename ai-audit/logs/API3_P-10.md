# Log API3 · P-10

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-10

## Prompt

```text
Phân tích riêng PUT /api/admin/orders/:id/status theo spec và FR-10 / FR-18. Ghi input, nguồn căn cứ, phần chưa xác định và tiền điều kiện.
```

## AI output

| Đầu vào | Vị trí | Kiểu | Bắt buộc | Căn cứ và khoảng trống |
|---|---|---|---|---|
| id | Path | Chuỗi trên URL | Có | Chỉ định đơn thử. Chưa chốt kiểu logic, miền số, chuẩn hóa và mã lỗi cho ID không tồn tại. |
| status | Body JSON | Chuỗi, enum pending/confirmed/shipping/delivered/canceled | Có | API spec nêu enum. FR-10/18 yêu cầu xét trạng thái hiện tại. Chưa nêu quy tắc cho trạng thái giống hiện tại. |
| Authorization | Header | Chuỗi Bearer JWT | Có | FR-12, SEC-02/03 yêu cầu JWT hợp lệ và quyền admin. |
| Content-Type | Header | Chuỗi application/json | Dùng khi gửi body | Media type lỗi và schema lỗi chưa nêu. |
| X-Student-Id | Header | Chuỗi MSSV | Có theo HW06 | Chưa nêu hành vi backend khi thiếu/sai. |
| Query | URL | Không có tham số được nêu | Không | Chưa nêu hành vi với query thừa. |

Tiền điều kiện cho ca thành công là admin đã xác thực, đơn thử tồn tại và có cạnh chuyển từ trạng thái hiện tại tới đích theo FR-10. Xác nhận trạng thái trước và sau qua API đọc đã cấp quyền.

## Nhận xét của tôi / chỉnh sửa

Dùng bảng tham số để xác định ID đơn, trạng thái đích và vai trò. Tách giá trị hợp lệ của trường khỏi cạnh được phép của đơn.
