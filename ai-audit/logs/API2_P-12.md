# Log API2 · P-12

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-12

## Prompt

```text
Lập mô hình trạng thái nghiệp vụ của API2, các cạnh và chuỗi hai bước có căn cứ. Ghi cách dựng fixture hợp lệ và các điểm chưa rõ.
```

## AI output

| Trạng thái fixture | Sự kiện | Trạng thái hoặc kỳ vọng |
|---|---|---|
| Tồn tại và đang hoạt động | Quản trị fixture tắt mã | Mã ngừng hoạt động, lần áp sau không đủ C1. Sử dụng thao tác fixture đã được xác nhận nếu API công bố hỗ trợ. |
| Đang còn hạn | Đồng hồ đạt expired_at | Từ thời điểm đó không đủ C2, theo điều kiện “trước expired_at”. |
| Có tổng dưới ngưỡng | Cập nhật tổng giỏ thành đúng ngưỡng trong fixture | Đủ C3 nếu các điều kiện còn lại đều đúng. |
| JWT hợp lệ | JWT hết thời hạn | Yêu cầu áp mã phải tiếp tục đáp ứng C4 ở lần kế tiếp. |
| Còn đúng một lượt | Một lần sử dụng thực sự được hệ thống ghi nhận | Chuyển thành hết lượt. Yêu cầu áp tiếp không đủ C5. |
| Hết lượt | Chỉ xem lại phép tính | Không có căn cứ để trạng thái trở về còn lượt. |

0-switch kiểm từng hàng với fixture độc lập. Chuỗi hai bước ưu tiên: sử dụng lượt cuối → áp lại, còn hạn → tới hạn → áp và ngưỡng chưa đủ → cập nhật tổng → áp. Nếu bộ dữ liệu hiện tại chưa hỗ trợ ghi nhận lượt thực, chuẩn bị fixture có số lượt đã biết hoặc ghi ca bị chặn. Không suy từ hai lần gọi áp mã rằng lượt đã được ghi nhận.

## Nhận xét của tôi / chỉnh sửa

Dùng mô hình lượt dùng theo cặp user và mã. Gắn ca cần lượt đã dùng với fixture có bước checkout xác nhận.
