# Log API2 · P-14 (chạy lại)

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date & time: 2026-12-08 14:23 +07:00 (Asia/Saigon)
- Bước HW: P-14
- Chạy lại: thay cho bản ngày 2026-12-03 đang chờ đầu vào.

## Prompt

```text
Đây là response thật tôi nhận được từ API2 (thành công và lỗi): [dán: các response API2 trong ai-audit/inputs/responses/API2_*.json kèm bảng quan sát ở ai-audit/inputs/P-14_responses.md; token/mật khẩu đã che, giữ tên field].
1. Đối chiếu với spec/SRS: field nào spec có, field nào thiếu/thừa (vd lộ password).
2. Viết JSON Schema (draft-07) cho response thành công THEO SPEC (không theo response thật nếu response sai spec),
   additionalProperties hợp lý, required đầy đủ, kiểu dữ liệu, format (email, date-time).
3. Viết JSON Schema cho response lỗi.
4. Sinh test case schema: đúng kiểu, đủ field bắt buộc, không có field nhạy cảm, Content-Type.
```

## AI output

#### Đối chiếu response thật với spec/SRS

Request mẫu: `SAVE10`, `total_amount = 500000`.

| Field | Spec §5.1 / FR-09 | Response thật (200) | Nhận xét |
|---|---|---|---|
| `discount_amount` | Có, số. FR-09: `500000 × 10 / 100 = 50000` | `-4500000` | Đúng kiểu, sai giá trị và âm: BUG-001. |
| `final_amount` | Có, số. FR-09: `500000 − 50000 = 450000` | `5000000` | Đúng kiểu, sai giá trị (lớn hơn tổng ban đầu). |
| `success`, `coupon_id`, `message` | Không nhắc | Có | Thừa nhưng không nhạy cảm. |

Lỗi: mã không tồn tại trả 404 `{"error":"..."}`. Ca thiếu JWT trả 200 với body thành công, trái FR-09 C4 và SEC-02 (BUG-003). Response không lộ field nhạy cảm.

#### Schema response thành công (theo spec)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "API2 POST /api/apply-coupon – áp mã thành công",
  "type": "object",
  "required": ["discount_amount", "final_amount"],
  "properties": {
    "discount_amount": { "type": "number", "minimum": 0 },
    "final_amount": { "type": "number", "minimum": 0 },
    "success": { "const": true },
    "coupon_id": { "type": "integer", "minimum": 1 },
    "message": { "type": "string" }
  },
  "additionalProperties": false
}
```

`minimum: 0` suy từ công thức FR-09 với tổng dương. Quan hệ `discount_amount + final_amount = total_amount` và giá trị đúng theo loại mã không biểu diễn được bằng schema; kiểm bằng assertion riêng (API2-SCH-04). `additionalProperties: false` đã liệt kê ba field quan sát được; người duyệt có thể nới thành `true` nếu không muốn chốt field ngoài spec.

#### Schema response lỗi

Dùng chung [schema lỗi ở API1 §1.5](../../apis/API1_PoolA/01_generate.md#schema-response-lỗi-chung-cho-3-api-theo-mẫu-quan-sát). Thêm điều kiện: body lỗi không chứa `discount_amount` hoặc `final_amount`.

#### Kiểm schema trên response thật (Ajv 8, draft-07)

| Response | Status | Schema | Kết quả | Lý do |
|---|---|---|---|---|
| `API2_ok_apply` | 200 | thành công | FAIL | `discount_amount = -4500000 < 0`. |
| `API2_err_code_not_found` | 404 | lỗi | PASS | — |
| `API2_err_no_token` | 200 | thành công | FAIL | Như trên. Status 200 cũng sai kỳ vọng từ chối theo C4 (kiểm ở assertion status, không phải schema). |

#### Ca kiểm schema đề xuất

| ID | Gắn vào | Kiểm | Expected | Căn cứ |
|---|---|---|---|---|
| API2-SCH-01 | API2-TC-039 | Đúng kiểu, đủ field bắt buộc | Body khớp schema thành công. | Spec §5.1 |
| API2-SCH-02 | API2-TC-040 | Content-Type | `application/json`. | Spec §5.1 |
| API2-SCH-03 | API2-TC-002, API2-TC-014 | Lỗi khớp schema lỗi | `error` chuỗi; không có field tiền. | FR-09 C1, C3 |
| API2-SCH-04 | API2-TC-001, API2-TC-018 | Bất biến công thức | `discount + final = total`; `0 ≤ discount ≤ total`. | FR-09 công thức |
| API2-SCH-05 | API2-TC-037 (chạy HTTP) | Thiếu JWT | Không trả body thành công. | FR-09 C4, SEC-02 |


## Nhận xét của tôi / chỉnh sửa

Dùng schema để kiểm kiểu dữ liệu. Đối chiếu thêm từng số tiền theo công thức FR-09 vì kiểu số không bảo đảm tính đúng.
