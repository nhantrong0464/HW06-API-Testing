# Log API1 · P-16

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-16

## Prompt

```text
Lập ma trận truy vết của API1 từ lớp EP, cạnh trạng thái, yêu cầu SEC và schema tới mã TC. Chỉ ra mục bỏ sót, lặp thao tác và expected chưa chốt.
```

## AI output

Kết quả đầy đủ ở [apis/API1_PoolA/01_generate.md](../../apis/API1_PoolA/01_generate.md) mục P-16. Các EP-12 và EP-21 nằm trong fixture hợp lệ EP-01. EP-25–EP-27 kiểm ở cấu hình bài tập, chưa có TC HTTP. Cần tách ca thăm dò media type vắng/rỗng, kiểm mốc sát hết khóa khi có đồng hồ đủ chính xác và xác nhận quy tắc response lỗi.

## Nhận xét của tôi / chỉnh sửa

Dùng ma trận để phân biệt khoảng trống parser thực sự với các biến thể đã có ca đối chứng.
