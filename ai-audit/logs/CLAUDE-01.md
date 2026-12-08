# Log CLAUDE-01

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-04 (Asia/Saigon)
- Bước HW: Chuẩn bị đầu vào P-14, P-17, P-20/P-25, P-40, P-60–P-62

## Prompt

```text
bổ sung thêm đầu vào là P-14 cần response thật để đối chiếu schema, P-17  xác nhận lỗ hổng độ phủ, P-20/P-25 cần nhãn audit , P-40 cần bằng chứng lỗi, và P-60–P-62 cần thiết kế generator
```

## AI output

Tạo `ai-audit/inputs/` gồm form P-14 (bảng 12 ca response), P-17 (18 khoảng trống G1–G3 lấy từ P-16), P-20/P-25 (quy ước nhãn, checklist), P-40 (khối bằng chứng CAND), P-60–P-62 (câu hỏi D1–D9, bảng bước, đặc tả skill) và script `capture_p14.mjs`. Chép sẵn TC_ID/Req/Title vào bảng audit của 3 API (cột nhãn để trống). Thêm dòng “Đầu vào” dưới các prompt tương ứng trong PROMPTS.md. Không điền nhãn, quyết định hay thiết kế thay người làm bài.

## Nhận xét của tôi / chỉnh sửa

Dùng các form làm đầu vào theo từng bước. Điền fixture, nguồn yêu cầu và dữ liệu thật trước khi yêu cầu AI kết luận.
