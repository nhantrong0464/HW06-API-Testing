# Log CLAUDE-16

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-08 (Asia/Saigon)
- Bước HW: Mã yêu cầu và thực thi Newman cho ca EXT tự viết

## Prompt

```text
dùng mã gợi ý rồi chạy Newman
```

## AI output

- Thay cột Yêu cầu của 12 ca tự viết bằng mã SRS đã gợi ý và được người làm bài chấp nhận (ví dụ API1-EXT-012 `FR-02 / SEC-05`, API2-EXT-016 `FR-09 C5 / SEC-02`, API3-EXT-021 `SEC-03 / FR-12`) trong 03_extend.md, CSV và xlsx.
- Viết request và assertion cho 14 ca trong `postman/scripts/build_extended.js` (thư mục `API*-SelfWritten`), bám cột Kỳ vọng của người làm bài. API3-EXT-023 BLOCKED vì SUT không có endpoint dashboard. API2-EXT-018 tạo mã fixed tạm qua `POST /api/admin/coupons` rồi xóa. API2-EXT-017 chỉ kiểm phần có căn cứ (4xx, body lỗi) vì FR-09 không quy định thứ tự ưu tiên.
- Newman 08/12: 86 request, 40 assertion (29 pass, 11 fail); 8 ca PASS, 6 FAIL, 1 BLOCKED. Báo cáo `reports/newman/API*-selfwritten.html/.xml`.
- Đánh giá của AI cho các ca FAIL: CAND-05 (API2-EXT-016, `user_id` lấy từ body), CAND-06 (API3-EXT-024, user hủy được đơn shipping) là ứng viên bug; API2-EXT-020 tái hiện BUG-003; API1-EXT-015, API2-EXT-018 và API3-EXT-022 FAIL nhưng kỳ vọng không có căn cứ SRS hoặc không chứng minh được lỗi (xem 04_execution).
- Cập nhật 04_execution, CSV/xlsx, README, main report, D8, bug report (mục ứng viên), hướng dẫn dữ liệu Postman.

## Nhận xét của tôi / chỉnh sửa

Đối chiếu mã yêu cầu của 12 ca đã sửa và giữ kỳ vọng gốc. Ghi 8 ca PASS, 6 FAIL và API3-EXT-023 BLOCKED vì SUT thiếu endpoint dashboard. Thống kê 40 assertion riêng với số ca.
