# Log CLAUDE-15

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-08 (Asia/Saigon)
- Bước HW: Ca EXT tự viết (≥ 5 ca mỗi API)

## Prompt

```text
hãy gợi ý cho tôi ext để tôi tự viết
```

```text
[người làm bài dán 15 ca: API1-EXT-011…015, API2-EXT-016…020, API3-EXT-021…025]
điền cho tôi
```

## AI output

- Lượt 1: đối chiếu tên các ca hiện có và gợi ý 7 hướng kiểm thử chưa được phủ cho mỗi API, chỉ ở mức ý tưởng (không viết tiền điều kiện, bước, kỳ vọng hay căn cứ). Nhắc ghi nguồn gốc "ý tưởng tham khảo gợi ý của AI".
- Lượt 2: người làm bài tự viết 15 ca. AI chỉ đưa vào hồ sơ, không sửa nội dung:
  - Gộp các bước trong ô về một dòng nối bằng `<br>` để bảng markdown không vỡ.
  - Thêm mục "Ca EXT tự viết" vào ba file `03_extend.md`, kèm dòng ghi nguồn gốc.
  - Thêm 15 dòng Source "EXT tự viết", Status NOT RUN vào CSV/xlsx; thêm cột P "EXT tự viết" ở Summary.
  - Thêm cột "EXT tự viết" (5/5/5, tổng 15) vào bảng tổng kết README và báo cáo chính; cập nhật câu mô tả và bảng D8.
- Ghi chú cho người làm bài: một số ô Yêu cầu chưa là mã SRS (ví dụ "NFR bảo mật", "Phân quyền admin"); SUT không có endpoint dashboard nên API3-EXT-023 sẽ BLOCKED; API2-EXT-018 cần tạo mã fixed qua `POST /api/admin/coupons`.

## Nhận xét của tôi / chỉnh sửa

Giữ nội dung 15 ca người làm bài tự soạn và ghi AI hỗ trợ ở khâu gợi ý hướng kiểm thử, nhập hồ sơ. Tách bộ EXT-011–025 khỏi nhóm EXT do AI soạn khi thống kê.
