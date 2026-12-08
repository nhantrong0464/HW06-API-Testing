# Log API2 · P-16

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-16

## Prompt

```text
Lập ma trận truy vết của API2 từ lớp EP, cạnh trạng thái, yêu cầu SEC và schema tới mã TC. Chỉ ra mục bỏ sót, lặp thao tác và expected chưa chốt.
```

## AI output

Kết quả đầy đủ ở [apis/API2_PoolB/01_generate.md](../../apis/API2_PoolB/01_generate.md) mục P-16. B-U5 còn thiếu kiểm tra phòng thủ về liên kết danh tính trong guard. B-H2/B-H3/B-Q1 và quan sát chính xác thời gian hết hạn còn yếu. Chưa có fixture đã xác minh để chứng minh cách cập nhật lượt sử dụng hoặc thời điểm expired_at theo múi giờ.

## Nhận xét của tôi / chỉnh sửa

Dùng ma trận để chọn khoảng trống parser cho P-17. Mục cần fixture lượt dùng và đồng hồ kiểm soát được đánh dấu hoãn.
