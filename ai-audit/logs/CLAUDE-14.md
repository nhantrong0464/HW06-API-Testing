# Log CLAUDE-14

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-08 (Asia/Saigon)
- Bước HW: Lập GitHub Issue cho ứng viên bug CAND-01…04

## Prompt

```text
Lập issue cho CAND-01…04
```

## AI output

- Tái hiện lại cả bốn ứng viên bằng script gọi SUT local (user mới đăng ký cho mỗi ca; token, mật khẩu và đường dẫn máy chủ đã che).
- Soạn nội dung issue theo mẫu BUG-004 (API/TC, Severity/Priority, Requirement, Environment, Steps, Expected, Actual, Evidence) và lập issue #5…#8 với nhãn `bug`:
  - #5 BUG-005 (CAND-01): body không parse được trả HTML kèm stack trace, Major, căn cứ suy diễn FR-02/FR-10.
  - #6 BUG-006 (CAND-02): khóa sau 2 lần sai và khóa quá 30 giây, Major, FR-02.
  - #7 BUG-007 (CAND-03): JWT role user đổi được trạng thái đơn qua API admin, Critical, SEC-03/FR-12/FR-18.
  - #8 BUG-008 (CAND-04): canceled → delivered được chấp nhận, Major, FR-10/FR-18.
- Severity, căn cứ và cột "AI bắt được?" là đề xuất của AI.
- Đổi CAND-01…04 thành BUG-005…008 trong bug report, 04_execution, CSV/xlsx (cột Bug ID, Summary cột Bug 3/4/3, tổng 8 bug duy nhất), README và main report; chụp lại screenshot issue.
- Không sửa file P-60 (bảng D8 do người làm bài viết vẫn ghi CAND-xx).

## Nhận xét của tôi / chỉnh sửa

Đối chiếu issue #5–#8 với kết quả Newman và ca phát hiện từng lỗi. Giữ severity theo tác động quan sát. BUG-005 dùng CWE-209 để phân loại và FR-02 làm căn cứ suy diễn riêng cho login.
