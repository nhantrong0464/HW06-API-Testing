# Log API2 · P-17 (chạy lại)

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date & time: 2026-12-08 14:35 +07:00 (Asia/Saigon)
- Bước HW: P-17
- Chạy lại: thay cho bản ngày 2026-12-03 đang chờ đầu vào.

## Prompt

```text
Chỉ bổ sung test cho các hạng mục sau (đã được tôi xác nhận là thiếu): [G2-2 B-H2/B-H3/B-Q1: tách Content-Type vắng/rỗng/text/plain và một ca trường dư (4 ca)].
Giữ nguyên định dạng bảng và đánh số tiếp theo.
```

## AI output

Fixture chung: JWT user hợp lệ chưa dùng SAVE10, mã SAVE10 đang hoạt động, `total_amount = 400000`. Request đối chứng JSON chuẩn phải cho `discount_amount = 40000`, `final_amount = 360000` (FR-09).

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API2-TC-041 | EP | FR-09 | Thiếu header Content-Type | Fixture chung. Tắt tự động thêm Content-Type. | `POST /api/apply-coupon` | X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body JSON chuẩn, không gửi Content-Type | Chưa xác định | Characterization. Nếu áp mã thì số tiền phải bằng đối chứng (40000/360000). Nếu từ chối thì body khớp schema lỗi, không có field tiền. |
| API2-TC-042 | EP | FR-09 | Content-Type rỗng | Fixture chung. Tắt tự động thêm Content-Type. | `POST /api/apply-coupon` | Content-Type: (giá trị rỗng); X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body JSON chuẩn | Chưa xác định | Như API2-TC-041. Ghi riêng để phân biệt header rỗng và header vắng. |
| API2-TC-043 | EP | FR-09 | Content-Type text/plain | Fixture chung | `POST /api/apply-coupon` | Content-Type: text/plain; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body là chuỗi JSON chuẩn | Chưa xác định | Như API2-TC-041. Không được áp mã với số tiền sai do body không được parse (ví dụ `total_amount` bị coi là 0 hoặc thiếu). |
| API2-TC-044 | EP / Security | FR-09 | Trường dư cố ghi đè số tiền | Fixture chung | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body chuẩn thêm `"discount_amount": 400000, "discount_value": 100` | 200 hoặc lỗi theo chính sách | Server bỏ qua giá trị client gửi: nếu 200 thì `discount_amount = 40000`, `final_amount = 360000`. Không được giảm 100%. |

Lưu ý trùng lặp cho người duyệt: API2-TC-043 trùng mục tiêu với API2-EXT-004 (JSON so với text/plain) trong [03_extend.md](../../apis/API2_PoolB/03_extend.md).

Tổng sau P-17: 40 ca P-15 + 4 ca đề xuất = 44 ID. Bốn ca mới chưa có nhãn audit.

## Nhận xét của tôi / chỉnh sửa

Quyết định ngày 2026-12-08: giữ API2-TC-043, bỏ API2-EXT-004 khỏi số đếm EXT; bước đối chứng hữu ích từ ca EXT đã gộp vào ca P-17. Ca P-17 mới có trạng thái CHƯA AUDIT, không tính vào mẫu số 122.
