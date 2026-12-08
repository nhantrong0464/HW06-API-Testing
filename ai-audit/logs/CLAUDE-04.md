# Log CLAUDE-04

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-07 (Asia/Saigon)
- Bước HW: Thực thi Newman, tạo repo, báo cáo bug

## Prompt

```text
Lượt 1:
Hiện tại còn lại việc gì

Lượt 2:
có, chạy Newman đi và tapk repo bật issues cho tôi và tạp github issue cho từng bug
```

## AI output

Chạy Newman 3 API. Phát hiện lỗi script `await is not defined` (top-level await trong pre-request), sửa collection và `order-fixture.js`, chạy lại. Xác minh fail bằng curl và đối chiếu SRS: 4 bug (FR-09 công thức, FR-09 C3 `>=`, C4/SEC-02 thiếu JWT, SEC-01 mật khẩu plaintext). Tạo repo public `nhantrong0464/HW06-API-Testing`, bật Issues, tạo Issue #1–#4 (MSSV thay bằng `<StudentID>`). Ghi `04_execution.md`, `05_bugs.md`, `bugs/bug_report.md`. Ca HTML stack trace không lập bug vì SRS không có yêu cầu trực tiếp; severity là đề xuất.

## Nhận xét của tôi / chỉnh sửa

Dùng kết quả Newman để tra request và assertion có bằng chứng. Các ứng viên lỗi cần gắn với đúng ca và lần chạy.
