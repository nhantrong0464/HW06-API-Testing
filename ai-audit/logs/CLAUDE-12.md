# Log CLAUDE-12

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-08 (Asia/Saigon)
- Bước HW: Áp dụng quyết định của người làm bài sau P-17, P-20, P-25, P-60

## Prompt

```text
1. Ca trùng: giữ bốn ID P-17 làm ca chính (API1-TC-041/042, API2-TC-043, API3-TC-047), gộp bước đối chứng từ EXT, chỉ tính một lần.
2. 14 ca P-17: ghi nhận 136 ID AI, 122 đã audit, 14 CHƯA AUDIT; giữ mẫu số 122.
3. P-20: chấp nhận R1-1, R2-2, R1-4 với quyết định cụ thể (FR-02 khóa 30 giây sau lần sai thứ ba; API2-TC-034/035 → INCOMPLETE; BUG-004 dùng FR-19 suy diễn).
4. Nguồn gốc EXT: giữ ghi nhận có AI hỗ trợ, chưa tính vào chỉ tiêu tự viết.
5. P-60: dùng design.md điền D1–D9, đối chiếu sơ đồ và pseudocode; bảng chờ xác nhận.
```

## AI output

- `01_generate.md` §1.8: gộp bước đối chứng EXT vào 4 ca P-17, ghi quyết định trùng và trạng thái CHƯA AUDIT.
- `02_audit.md`: bảng "Ca P-17 chờ audit"; sửa căn cứ API1-TC-033/034/035/037; đổi API2-TC-034/035 sang INCOMPLETE (API2: 9/0/31); ghi quyết định R1-1, R1-4, R2-2.
- `03_extend.md`: ghi quyết định nguồn gốc EXT, đánh dấu 4 ca đã gộp; còn 11 ca EXT đề xuất.
- BUG-004: sửa căn cứ sang FR-19 (suy diễn) trong bug report, `05_bugs.md` và GitHub issue #4; chụp lại `bugs/screenshots/BUG-004.png`.
- README, main report, design.md: bảng tổng kết 27/1/94 trên 122, thêm cột P-17 (14) và EXT đề xuất (11); sửa mô tả FR-02.
- CSV và workbook: thêm 14 dòng P-17 (CHƯA AUDIT), đổi Source của 4 ca EXT đã gộp, cập nhật nhãn và căn cứ; Summary thêm cột P-17.
- `P-60_P-62_generator_design.md`: điền D1–D9 và bảng baseline, đánh dấu chờ xác nhận.
- Xuất lại PDF main report và AI audit.

## Nhận xét của tôi / chỉnh sửa

Giữ quyết định gộp EXT và sửa căn cứ BUG-004. Các nhãn P-17 và số tổng hợp mới hơn được lưu trong CSV, workbook và báo cáo chính.
