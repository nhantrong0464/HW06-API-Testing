# Log API1 · P-14 (chạy lại)

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date & time: 2026-12-08 14:20 +07:00 (Asia/Saigon)
- Bước HW: P-14
- Chạy lại: thay cho bản ngày 2026-12-03 đang chờ đầu vào.

## Prompt

```text
Đây là response thật tôi nhận được từ API1 (thành công và lỗi): [dán: các response API1 trong ai-audit/inputs/responses/API1_*.json kèm bảng quan sát ở ai-audit/inputs/P-14_responses.md; token/mật khẩu đã che, giữ tên field].
1. Đối chiếu với spec/SRS: field nào spec có, field nào thiếu/thừa (vd lộ password).
2. Viết JSON Schema (draft-07) cho response thành công THEO SPEC (không theo response thật nếu response sai spec),
   additionalProperties hợp lý, required đầy đủ, kiểu dữ liệu, format (email, date-time).
3. Viết JSON Schema cho response lỗi.
4. Sinh test case schema: đúng kiểu, đủ field bắt buộc, không có field nhạy cảm, Content-Type.
```

## AI output

#### Đối chiếu response thật với spec/SRS

| Field | Spec §1.2 / SRS | Response thật (200) | Nhận xét |
|---|---|---|---|
| `token` | Có, chuỗi JWT (FR-02) | Có, chuỗi | Khớp. |
| `user` | Có, chưa liệt kê field | Có, object | Khớp ở mức object. |
| `message` | Không nhắc | `"Login successful"` | Thừa nhưng vô hại. |
| `user.id`, `name`, `email`, `role`, `shipping_address`, `phone` | Không liệt kê | Có | Thông tin hồ sơ bình thường. |
| `user.password` | Không được lộ (SEC-01 về lưu trữ; FR-19 "không lộ mật khẩu" ở màn quản trị) | Có, giá trị dài 9 ký tự (đã che) | Lộ mật khẩu dạng plaintext: BUG-004. |
| `user.reset_token` | Dữ liệu khôi phục mật khẩu (SEC-07) | Có (`null` lúc chụp) | Không nên trả về client. |
| `user.login_attempts`, `user.locked_until` | Trạng thái nội bộ của FR-02 | Có | Lộ cơ chế khóa; FR-02 yêu cầu "không để lộ chi tiết nguyên nhân". |

Lỗi: sai mật khẩu và thiếu email trả 401 JSON `{"error":"Invalid email or password"}`; thông điệp chung, không lộ nguyên nhân (đạt FR-02). JSON hỏng trả 400 `text/html` kèm stack trace và đường dẫn nội bộ.

#### Schema response thành công (theo spec, không theo response thật)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "API1 POST /api/login – 200",
  "type": "object",
  "required": ["token", "user"],
  "properties": {
    "message": { "type": "string" },
    "token": { "type": "string", "pattern": "^[A-Za-z0-9_-]+[.][A-Za-z0-9_-]+[.][A-Za-z0-9_-]+$" },
    "user": {
      "type": "object",
      "required": ["id", "email", "role"],
      "properties": {
        "id": { "type": "integer", "minimum": 1 },
        "name": { "type": "string" },
        "email": { "type": "string", "format": "email" },
        "role": { "type": "string", "enum": ["user", "admin"] },
        "shipping_address": { "type": ["string", "null"] },
        "phone": { "type": ["string", "null"] }
      },
      "not": {
        "anyOf": [
          { "required": ["password"] },
          { "required": ["password_hash"] },
          { "required": ["reset_token"] },
          { "required": ["otp"] },
          { "required": ["login_attempts"] },
          { "required": ["locked_until"] }
        ]
      },
      "additionalProperties": true
    }
  },
  "additionalProperties": false
}
```

Giả định cần người làm bài duyệt: `user.required` gồm `id`, `email`, `role` (spec chỉ nói "thông tin user"; `role` suy từ FR-12). Hai field `login_attempts`, `locked_until` bị cấm dựa trên FR-02 "không để lộ chi tiết", không phải câu chữ trực tiếp của SRS.

#### Schema response lỗi (chung cho 3 API, theo mẫu quan sát)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Lỗi JSON quan sát được (API1/API2/API3)",
  "type": "object",
  "required": ["error"],
  "properties": {
    "error": { "type": "string", "minLength": 1, "not": { "pattern": "(SyntaxError|node_modules|[(][A-Za-z]:|    at )" } }
  },
  "not": { "anyOf": [ { "required": ["token"] }, { "required": ["stack"] }, { "required": ["discount_amount"] } ] },
  "additionalProperties": false
}
```

Spec không định nghĩa envelope lỗi. Schema này mô tả hợp đồng quan sát được và cần được duyệt trước khi dùng làm oracle Pass/Fail.

#### Kiểm schema trên response thật (Ajv 8, draft-07)

Token đã che được thay bằng chuỗi dạng JWT giả và email đã che được thay bằng email hợp lệ trước khi validate, để kết quả chỉ phản ánh cấu trúc.

| Response | Status | Schema | Kết quả | Lý do |
|---|---|---|---|---|
| `API1_ok_login` | 200 | thành công | FAIL | `user` chứa `password`, `reset_token`, `login_attempts`, `locked_until`. |
| `API1_err_wrong_password` | 401 | lỗi | PASS | — |
| `API1_err_missing_email` | 401 | lỗi | PASS | — |
| `API1_err_malformed_json` | 400 | lỗi | FAIL | Content-Type `text/html`, body là stack trace. |

#### Ca kiểm schema đề xuất

Đây là assertion gắn vào request đã có, không tăng số TC của P-15.

| ID | Gắn vào | Kiểm | Expected | Căn cứ |
|---|---|---|---|---|
| API1-SCH-01 | API1-TC-001 | Đúng kiểu, đủ field bắt buộc | Body khớp schema thành công. | Spec §1.2, FR-02 |
| API1-SCH-02 | API1-TC-037 | Không có field nhạy cảm ở mọi cấp của `user` | Không có `password`, `password_hash`, `reset_token`, `otp`. | FR-19, SEC-01, SEC-07 |
| API1-SCH-03 | API1-TC-039 | Content-Type | `application/json` (cho phép `; charset=utf-8`). | Spec §1.2 |
| API1-SCH-04 | API1-TC-003, API1-TC-015 | Lỗi 401 khớp schema lỗi | `error` là chuỗi, không có `token`. | FR-02 |
| API1-SCH-05 | API1-TC-042 (P-17) | Lỗi parser | Content-Type JSON, khớp schema lỗi, không stack trace. | FR-02 (không lộ chi tiết) |


## Nhận xét của tôi / chỉnh sửa

Giữ kiểm payload đăng nhập và kiểm không lộ dữ liệu. Status và định dạng lỗi parser được ghi theo quan sát khi hợp đồng chưa rõ.
