# Log CLAUDE-06

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-07 (Asia/Saigon)
- Bước HW: CI/CD – secret, Commit A/B/C

## Prompt

```text
Lượt 1:
MSSV đúng rồi, đặt secret và chạy lại CI đi

Lượt 2:
chọn cách 1, làm luôn Commit B đi

Lượt 3:
có, làm commit C revert luôn đi
```

## AI output

Đặt secret `STUDENT_ID`, chạy lại workflow: 2 assertion fail do bug #1, #4. Theo lựa chọn của người làm bài: gắn tag `[known bug #n]` và `pm.test.skip` khi `skipKnownBugs=true` (chỉ CI). Commit A `bee7287` pass (run 47760785094), Commit B `6747daa` cố ý đổi expected API3-TC-003 thành 201, fail đúng 1 assertion (run 47760901778), Commit C `43be584` revert, pass (run 47761907356). Lưu ảnh run và log Newman, điền `reports/cicd/cicd_report.md`.

## Nhận xét của tôi / chỉnh sửa

Dùng kết quả workflow sau khi cấu hình secret để xác định assertion fail vì hành vi SUT. Đối chiếu thêm báo cáo CI.
