# Log API3 · P-14 (chạy lại)

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date & time: 2026-12-08 14:26 +07:00 (Asia/Saigon)
- Bước HW: P-14
- Chạy lại: thay cho bản ngày 2026-12-03 đang chờ đầu vào.

## Prompt

```text
Đây là response thật tôi nhận được từ API3 (thành công và lỗi): [dán: các response API3 trong ai-audit/inputs/responses/API3_*.json kèm bảng quan sát ở ai-audit/inputs/P-14_responses.md; token/mật khẩu đã che, giữ tên field].
1. Đối chiếu với spec/SRS: field nào spec có, field nào thiếu/thừa (vd lộ password).
2. Viết JSON Schema (draft-07) cho response thành công THEO SPEC (không theo response thật nếu response sai spec),
   additionalProperties hợp lý, required đầy đủ, kiểu dữ liệu, format (email, date-time).
3. Viết JSON Schema cho response lỗi.
4. Sinh test case schema: đúng kiểu, đủ field bắt buộc, không có field nhạy cảm, Content-Type.
```

## AI output

#### Đối chiếu response thật với spec/SRS

| Mục | Spec §6.2 / FR-10, FR-18, SEC-02/03 | Response thật | Nhận xét |
|---|---|---|---|
| Body thành công | Spec không định nghĩa | 200 `{"message":"Order status updated"}` | Không có field nhạy cảm. Oracle chính vẫn là đọc lại trạng thái đơn. |
| Status ngoài enum | FR-10: chỉ 5 trạng thái | 400 `{"error":"Invalid state transition from confirmed to not_a_status"}` | Từ chối đúng hướng. Thông điệp nhắc trạng thái hiện tại của đơn. |
| Đơn không tồn tại | Không định nghĩa | 404 `{"error":"Order not found"}` | Hợp lý. |
| Thiếu JWT | SEC-02 | 401 `{"error":"Unauthorized"}` | Đạt. |
| JWT role user | SEC-03 | 400 lỗi chuyển trạng thái confirmed → confirmed | Chưa chứng minh guard role: lỗi có thể đến từ kiểm cạnh. Cần API3-EXT-001. |

#### Schema response thành công

Spec im lặng về body, nên schema chỉ đặt ràng buộc tối thiểu và cấm dấu hiệu lỗi:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "API3 PUT /api/admin/orders/:id/status – 2xx (body chưa được spec định nghĩa)",
  "type": "object",
  "properties": {
    "message": { "type": "string", "minLength": 1 }
  },
  "not": {
    "anyOf": [ { "required": ["error"] }, { "required": ["stack"] } ]
  },
  "additionalProperties": true
}
```

#### Schema response lỗi

Dùng chung [schema lỗi ở API1 §1.5](../../apis/API1_PoolA/01_generate.md#schema-response-lỗi-chung-cho-3-api-theo-mẫu-quan-sát).

#### Kiểm schema trên response thật (Ajv 8, draft-07)

| Response | Status | Schema | Kết quả |
|---|---|---|---|
| `API3_ok_update` | 200 | thành công | PASS |
| `API3_err_bad_status` | 400 | lỗi | PASS |
| `API3_err_order_not_found` | 404 | lỗi | PASS |
| `API3_err_no_token` | 401 | lỗi | PASS |
| `API3_err_user_role` | 400 | lỗi | PASS (schema đúng, nhưng ca không cô lập SEC-03) |

#### Ca kiểm schema đề xuất

| ID | Gắn vào | Kiểm | Expected | Căn cứ |
|---|---|---|---|---|
| API3-SCH-01 | API3-TC-001 | Body và Content-Type khi thành công | JSON, khớp schema thành công; đọc lại thấy `confirmed`. | FR-10, FR-18 |
| API3-SCH-02 | API3-TC-006…019 | Lỗi cạnh cấm | JSON khớp schema lỗi; trạng thái đọc lại không đổi. | FR-10 |
| API3-SCH-03 | API3-TC-029…036 | Lỗi status ngoài enum | JSON khớp schema lỗi. | FR-10 |
| API3-SCH-04 | API3-TC-037 | Đơn không tồn tại | JSON khớp schema lỗi. | FR-18 |
| API3-SCH-05 | API3-EXT-001 | JWT role user | JSON khớp schema lỗi, không có `message` thành công. | SEC-03 |


## Nhận xét của tôi / chỉnh sửa

Giữ schema tối thiểu và ghi giới hạn của mẫu P-14. Dùng bằng chứng thực thi sau đó để đánh giá SEC-03.
