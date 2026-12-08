# Log CLAUDE-08

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-08 (Asia/Saigon)
- Bước HW: Hướng dẫn thao tác Postman (Console, Runner, Mock, Monitor)

## Prompt

```text
Lượt 1:
hướng dẫn chi tiết lấy Ảnh Postman Console có X-Student-Id gửi tới localhost, Ảnh Mock Server (kèm URL), Monitor, Collection Runner, Sơ đồ generator tự vẽ (ảnh PNG + file nguồn)

Lượt 2:
import vào workspace như thế nào

Lượt 3:
không thấy phần bạn nói

Lượt 4:
mất phí

Lượt 5:
không thấy phần response body

Lượt 6:
không thấy phần thu gọn response body
```

## AI output

Hướng dẫn từng bước: import collection/environment, điền biến, chọn environment, mở Console, chạy Runner, tạo Mock/Monitor. Chẩn đoán lỗi `Thiếu thông tin đăng nhập fixture` (environment thiếu biến). Khuyên Decline đề xuất của Postman AI định sửa test để bỏ qua trường `password` (sẽ che bug #4). Khi Runner đòi trả phí cho data file: đề xuất chạy CSV bằng Newman và ghi lại giới hạn gói Free.

## Nhận xét của tôi / chỉnh sửa

Dùng hướng dẫn thao tác để lấy bằng chứng Console, Runner, Mock và Monitor. Phân biệt mock với kết quả chạy SUT.
