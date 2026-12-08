# Log CLAUDE-09

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-08 (Asia/Saigon)
- Bước HW: Data-driven bằng Newman và xử lý ảnh bằng chứng

## Prompt

```text
Lượt 1:
có, chạy Newman và chụp ảnh giúp tôi

Lượt 2:
chụp hết ảnh còn lại cho tôi
```

## AI output

Chạy folder API2-Data với `API2_runner.csv` (2 iteration, 10 assertion, 4 fail do bug #1, #2), xuất `reports/newman/API2-data-driven.html` và chụp 2 ảnh (CLI, report). Không thể thao tác Postman thay người làm bài; dùng ảnh người làm bài chụp để lưu `console.png` (che vùng body chứa mật khẩu/JWT), `runner-datafile-paywall.png` (che khung AI hiện JWT/mật khẩu) và `collection-runner.png`. Ảnh mock và monitor do người làm bài tự lưu.

## Nhận xét của tôi / chỉnh sửa

Dùng báo cáo data-driven: hai iteration, mười assertion. Các lỗi tính tiền và tại ngưỡng đã có trong báo cáo bug.
