# Log API3 · P-16

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-16

## Prompt

```text
Lập ma trận truy vết của API3 từ lớp EP, cạnh trạng thái, yêu cầu SEC và schema tới mã TC. Chỉ ra mục bỏ sót, lặp thao tác và expected chưa chốt.
```

## AI output

Kết quả đầy đủ ở [apis/API3_PoolC/01_generate.md](../../apis/API3_PoolC/01_generate.md) mục P-16. C-I3 và C-I6 chưa có TC độc lập. Các lớp số lẻ/âm, kiểu status boolean/mảng/object, trường dư, media type và giá trị cấu hình MSSV mới được nêu ở P-11. Ô shipping → canceled, các no-op và mã lỗi chưa đủ căn cứ. Kỳ vọng cho các cạnh cấm hiện ở dạng review guard.

## Nhận xét của tôi / chỉnh sửa

Dùng ma trận để nhận ra 14 cạnh cấm mới được review tĩnh. Lượt mở rộng chuyển các ca này sang kiểm tra HTTP.
