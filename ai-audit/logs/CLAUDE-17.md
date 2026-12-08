# Log CLAUDE-17

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-08 (Asia/Saigon)
- Bước HW: Lập issue CAND-05/06, chốt tự đánh giá, xuất bản nộp

## Prompt

```text
lập issue cho CAND-05 và CAND-06
```

```text
không sửa kỳ vọng của API1-EXT-015, API2-EXT-018 và API3-EXT-022 và điểm đánh giá 100
```

## AI output

- Tái hiện lại CAND-05 và CAND-06 bằng script (kèm đối chứng), soạn nội dung theo mẫu bug report và lập issue #9 (BUG-009) và #10 (BUG-010). Severity và căn cứ là đề xuất của AI.
- Đổi CAND-05/06 thành BUG-009/010 trong bug report, 04_execution, CSV/xlsx, README, main report, D8; số bug theo API 3/5/4, tổng 10 bug duy nhất; chụp ảnh issue và danh sách issue.
- Giữ nguyên kỳ vọng của API1-EXT-015, API2-EXT-018, API3-EXT-022 theo quyết định của người làm bài.
- Ghi bảng tự đánh giá 30/30/30/10 = 100 theo quyết định của người làm bài; cột căn cứ cập nhật theo số liệu hiện có.
- Xuất lại PDF, git_commit_log.txt và nén bản nộp bằng `git archive`.

## Nhận xét của tôi / chỉnh sửa

Dùng issue #9 và #10 để truy vết BUG-009/010 tới ca phát hiện. Tổng hợp 10 bug duy nhất. Ghi 100 là điểm tự đánh giá theo quyết định của người làm bài và lưu các bản xuất tại thời điểm chốt.
