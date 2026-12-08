# API2 – Generate với AI – POST /api/apply-coupon

- Tool / model: OpenAI Codex (GPT-6)
- Thời gian phiên: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Nhật ký chi tiết: [AI Audit Report](../../ai-audit/ai_audit_report.md)

## 1.1. Phân tích tham số (P-10)

| Đầu vào | Vị trí | Kiểu theo API spec | Bắt buộc | Căn cứ và khoảng trống |
|---|---|---|---|---|
| code | Body JSON | Chuỗi | Cần để áp mã | FR-09/C1 yêu cầu tồn tại và đang hoạt động. Chưa có quy tắc phân biệt hoa/thường, trim, Unicode, độ dài. |
| total_amount | Body JSON | Số theo mẫu | Cần có tổng để tính C3 | FR-09/C3 so tổng với ngưỡng. Chưa xác định chính sách số âm, số lẻ, làm tròn và nguồn tổng cho chính endpoint này. FR-08 quy định tính lại tổng ở checkout. |
| user_id | Body JSON | Số nguyên theo mẫu | Chưa nêu | FR-09/C4–C5 gắn xác thực và lượt dùng với người dùng. Chưa nêu hợp đồng trường này hoặc quy tắc xử lý khi danh tính khác với JWT. |
| Authorization | Header | Chuỗi Bearer JWT | Có | FR-09/C4 và SEC-02. |
| Content-Type | Header | Chuỗi application/json | Dùng để gửi body JSON | Chưa nêu phản hồi cho thiếu hoặc sai media type. |
| X-Student-Id | Header | Chuỗi MSSV | Có theo HW06 | Chưa có hợp đồng backend cho giá trị thiếu hoặc sai. |
| Path và query | URL | Tuyến cố định | Không có tham số được mô tả | Hành vi với query thừa chưa nêu. |

Tiền điều kiện áp mã gồm tài khoản thử có JWT hợp lệ, mã fixture tồn tại, có hiệu lực, đang hoạt động, đủ ngưỡng và còn lượt. Chốt múi giờ cho ca hết hạn trước khi kết luận ở mốc giao ngày.

## 1.2. EP/BVA (P-11)

| Tham số | Lớp và giá trị đại diện | Kỳ vọng |
|---|---|---|
| code | B-C1 tồn tại và hoạt động, B-C2 không có, B-C3 ngừng hoạt động | FR-09/C1. Từ chối mã không có hoặc không hoạt động. |
| code | B-C4 thiếu, B-C5 null, B-C6 rỗng, B-C7 số/mảng/object, B-C8 đổi hoa/thường, B-C9 khoảng trắng, B-C10 Unicode, B-C11 4096 ký tự | Khi không ánh xạ đến mã hợp lệ thì không giảm giá. Cách chuẩn hóa, cận độ dài và status chưa nêu. |
| total_amount | B-T1 SAVE10 tại 299999/300000/300001, B-T2 BIGBUY tại 499999/500000/500001 | FR-09/C3. Bằng ngưỡng và trên ngưỡng đủ điều kiện. |
| total_amount | B-T3 thiếu/null/rỗng, B-T4 chuỗi số/object, B-T5 âm/0, B-T6 số lẻ hoặc số lớn | Kiểm thử khoảng trống hợp đồng kiểu, cận và làm tròn; đối chiếu C3 khi có tổng xác định. |
| user_id | B-U1 danh tính khớp fixture, B-U2 thiếu, B-U3 null/rỗng, B-U4 chuỗi/số lẻ, B-U5 ID ngoài miền hoặc khác tài khoản | Kỳ vọng C5 được đánh giá theo tài khoản đã xác thực; chưa chốt xử lý trường body. |
| Authorization | B-A1 JWT hợp lệ, B-A2 vắng | C4. JWT hợp lệ là tiền điều kiện; vắng JWT không đáp ứng C4. |
| Content-Type | B-H1 JSON, B-H2 vắng/rỗng, B-H3 text/plain | JSON là cấu hình API spec. Mã lỗi và chính sách parser chưa nêu. |
| X-Student-Id | B-H4 đúng MSSV, B-H5 trống hoặc biến chưa phân giải | Kiểm cấu hình HW06 trước khi gửi. |
| Body/query | B-Q1 trường thừa hoặc query thừa là dữ liệu thông thường | Thăm dò chính sách chấp nhận trường dư. |

Cận nghiệp vụ bổ sung gồm thời điểm ngay trước/bằng/sau hạn C2 và số lượt `max−1/max/max+1` của C5. Dùng fixture có ngày và số lượt xác định. FR-09 không quy định một lần xem trước giảm giá có ghi nhận lượt dùng hay không.

## 1.3. State transition (P-12)

| Trạng thái fixture | Sự kiện | Trạng thái hoặc kỳ vọng |
|---|---|---|
| Tồn tại và đang hoạt động | Quản trị fixture tắt mã | Mã ngừng hoạt động, lần áp sau không đủ C1. Sử dụng thao tác fixture đã được xác nhận nếu API công bố hỗ trợ. |
| Đang còn hạn | Đồng hồ đạt expired_at | Từ thời điểm đó không đủ C2, theo điều kiện “trước expired_at”. |
| Có tổng dưới ngưỡng | Cập nhật tổng giỏ thành đúng ngưỡng trong fixture | Đủ C3 nếu các điều kiện còn lại đều đúng. |
| JWT hợp lệ | JWT hết thời hạn | Yêu cầu áp mã phải tiếp tục đáp ứng C4 ở lần kế tiếp. |
| Còn đúng một lượt | Một lần sử dụng thực sự được hệ thống ghi nhận | Chuyển thành hết lượt. Yêu cầu áp tiếp không đủ C5. |
| Hết lượt | Chỉ xem lại phép tính | Không có căn cứ để trạng thái trở về còn lượt. |

0-switch kiểm từng hàng với fixture độc lập. Chuỗi hai bước ưu tiên: sử dụng lượt cuối → áp lại, còn hạn → tới hạn → áp và ngưỡng chưa đủ → cập nhật tổng → áp. Nếu bộ dữ liệu hiện tại chưa hỗ trợ ghi nhận lượt thực, chuẩn bị fixture có số lượt đã biết hoặc ghi ca bị chặn. Không suy từ hai lần gọi áp mã rằng lượt đã được ghi nhận.

## 1.4. Security (P-13)

| SEC | Phạm vi | Kiểm tra phòng thủ |
|---|---|---|
| SEC-01 | Ngoài endpoint | Không lưu hoặc thay đổi thông tin mật khẩu. |
| SEC-02 | Áp dụng | Đối chiếu guard JWT với FR-09/C4. JWT hợp lệ của fixture là điều kiện truy cập; kiểm thiếu quyền ở lớp guard. |
| SEC-03 | Ngoài endpoint | Áp mã là chức năng người mua. |
| SEC-04 | Áp dụng khi hiển thị code hoặc thông báo | Review escaping ở UI; dùng nhãn văn bản vô hại. |
| SEC-05 | Áp dụng nếu truy vấn dữ liệu mã | Review việc bind code và định danh khi truy vấn CSDL. |
| SEC-06 | Ngoài endpoint | Không sửa hồ sơ hoặc vai trò. |
| SEC-07 | Ngoài endpoint | Không có OTP. |

Trong Postman, chỉ chạy assertion trên dữ liệu thử thành công và kiểm các trường nhạy cảm khi có response JSON. Các kiểm tra guard, truy vấn tham số hóa và escaping dùng review code hoặc kiểm tra kiểm soát trong môi trường thử nghiệm. Không kết luận đạt SEC chỉ từ một response.

## 1.5. Schema (P-14)

Chạy lại P-14 ngày 2026-12-08 với 3 response thật trong [P-14_responses.md](../../ai-audit/inputs/P-14_responses.md) (Claude Code, [log](../../ai-audit/logs/API2_P-14_r2.md)). Bản chạy 2026-12-03 được giữ trong [log cũ](../../ai-audit/logs/API2_P-14.md).

### Đối chiếu response thật với spec/SRS

Request mẫu: `SAVE10`, `total_amount = 500000`.

| Field | Spec §5.1 / FR-09 | Response thật (200) | Nhận xét |
|---|---|---|---|
| `discount_amount` | Có, số. FR-09: `500000 × 10 / 100 = 50000` | `-4500000` | Đúng kiểu, sai giá trị và âm: BUG-001. |
| `final_amount` | Có, số. FR-09: `500000 − 50000 = 450000` | `5000000` | Đúng kiểu, sai giá trị (lớn hơn tổng ban đầu). |
| `success`, `coupon_id`, `message` | Không nhắc | Có | Thừa nhưng không nhạy cảm. |

Lỗi: mã không tồn tại trả 404 `{"error":"..."}`. Ca thiếu JWT trả 200 với body thành công, trái FR-09 C4 và SEC-02 (BUG-003). Response không lộ field nhạy cảm.

### Schema response thành công (theo spec)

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

### Schema response lỗi

Dùng chung [schema lỗi ở API1 §1.5](../API1_PoolA/01_generate.md#schema-response-lỗi-chung-cho-3-api-theo-mẫu-quan-sát). Thêm điều kiện: body lỗi không chứa `discount_amount` hoặc `final_amount`.

### Kiểm schema trên response thật (Ajv 8, draft-07)

| Response | Status | Schema | Kết quả | Lý do |
|---|---|---|---|---|
| `API2_ok_apply` | 200 | thành công | FAIL | `discount_amount = -4500000 < 0`. |
| `API2_err_code_not_found` | 404 | lỗi | PASS | — |
| `API2_err_no_token` | 200 | thành công | FAIL | Như trên. Status 200 cũng sai kỳ vọng từ chối theo C4 (kiểm ở assertion status, không phải schema). |

### Ca kiểm schema đề xuất

| ID | Gắn vào | Kiểm | Expected | Căn cứ |
|---|---|---|---|---|
| API2-SCH-01 | API2-TC-039 | Đúng kiểu, đủ field bắt buộc | Body khớp schema thành công. | Spec §5.1 |
| API2-SCH-02 | API2-TC-040 | Content-Type | `application/json`. | Spec §5.1 |
| API2-SCH-03 | API2-TC-002, API2-TC-014 | Lỗi khớp schema lỗi | `error` chuỗi; không có field tiền. | FR-09 C1, C3 |
| API2-SCH-04 | API2-TC-001, API2-TC-018 | Bất biến công thức | `discount + final = total`; `0 ≤ discount ≤ total`. | FR-09 công thức |
| API2-SCH-05 | API2-TC-037 (chạy HTTP) | Thiếu JWT | Không trả body thành công. | FR-09 C4, SEC-02 |

## 1.6. Bảng test case AI (P-15)

Tổng số: **40 ca AI dự thảo**. Cột nhãn audit và kết quả chạy ở CSV để trống. Các hàng review là kiểm tra tĩnh có chứng cứ riêng. Dòng có status “chưa xác định” hoặc “giả định” cần đối chiếu trước khi đưa vào bộ chạy.

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API2-TC-001 | EP | FR-09 | Áp mã phần trăm còn hạn | SAVE10 đang hoạt động và còn lượt | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | SAVE10, 400000 | 2xx (giả định) | discount_amount=40000 và final_amount=360000. |
| API2-TC-002 | EP | FR-09 | Mã không tồn tại | Fixture mã vắng mặt | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Mã fixture chưa được cấp, tổng hợp lệ | 4xx (giả định) | Không áp giảm giá. |
| API2-TC-003 | EP | FR-09 | Mã bị vô hiệu hóa | Mã fixture có is_active=0 | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Gửi mã fixture và tổng đủ ngưỡng | 4xx (giả định) | Không áp giảm giá. |
| API2-TC-004 | EP | FR-09 | Thiếu code | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Bỏ code | 4xx (giả định) | Không áp mã hợp lệ khi không xác định được code. |
| API2-TC-005 | EP | FR-09 | Code null | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | code=null | 4xx (giả định) | Không áp mã hợp lệ khi không xác định được code. |
| API2-TC-006 | EP | FR-09 | Code rỗng | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | code="" | 4xx (giả định) | Không áp mã hợp lệ khi không xác định được code. |
| API2-TC-007 | EP | FR-09 | Code số | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | code=123 | 4xx (giả định) | Không áp mã hợp lệ khi không xác định được code. |
| API2-TC-008 | EP | FR-09 | Code mảng | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | code=[] | 4xx (giả định) | Không áp mã hợp lệ khi không xác định được code. |
| API2-TC-009 | EP | FR-09 | Code đối tượng | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | code={} | 4xx (giả định) | Không áp mã hợp lệ khi không xác định được code. |
| API2-TC-010 | EP | FR-09 | Code đổi hoa thường | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | save10 | Chưa xác định | Ghi nhận quy tắc chuẩn hóa hoặc giới hạn. |
| API2-TC-011 | EP | FR-09 | Code có khoảng trắng | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Thêm khoảng trắng vào đầu/cuối mã | Chưa xác định | Ghi nhận quy tắc chuẩn hóa hoặc giới hạn. |
| API2-TC-012 | EP | FR-09 | Code Unicode | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Mã tiếng Việt fixture nếu tạo được | Chưa xác định | Ghi nhận quy tắc chuẩn hóa hoặc giới hạn. |
| API2-TC-013 | EP | FR-09 | Code dài | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Mã dài 4096 ký tự | Chưa xác định | Ghi nhận quy tắc chuẩn hóa hoặc giới hạn. |
| API2-TC-014 | BVA | FR-09 | SAVE10 với tổng 299999 | Mã hoạt động, còn lượt, JWT hợp lệ | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | SAVE10, total_amount=299999 | 4xx (giả định) | Không áp mã. |
| API2-TC-015 | BVA | FR-09 | SAVE10 với tổng 300000 | Mã hoạt động, còn lượt, JWT hợp lệ | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | SAVE10, total_amount=300000 | 2xx (giả định) | Đủ ngưỡng C3. Đối chiếu phép tính theo chính sách làm tròn đã xác nhận. |
| API2-TC-016 | BVA | FR-09 | SAVE10 với tổng 300001 | Mã hoạt động, còn lượt, JWT hợp lệ | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | SAVE10, total_amount=300001 | 2xx (giả định) | Đủ ngưỡng C3. Đối chiếu phép tính theo chính sách làm tròn đã xác nhận. |
| API2-TC-017 | BVA | FR-09 | BIGBUY với tổng 499999 | Mã hoạt động, còn lượt, JWT hợp lệ | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | BIGBUY, total_amount=499999 | 4xx (giả định) | Không áp mã. |
| API2-TC-018 | BVA | FR-09 | BIGBUY với tổng 500000 | Mã hoạt động, còn lượt, JWT hợp lệ | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | BIGBUY, total_amount=500000 | 2xx (giả định) | Đủ ngưỡng C3. Giảm 50000. |
| API2-TC-019 | BVA | FR-09 | BIGBUY với tổng 500001 | Mã hoạt động, còn lượt, JWT hợp lệ | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | BIGBUY, total_amount=500001 | 2xx (giả định) | Đủ ngưỡng C3. Giảm 50000. |
| API2-TC-020 | EP | FR-09 | Thiếu tổng đơn | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Bỏ total_amount | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-021 | EP | FR-09 | Tổng đơn null | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | total_amount=null | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-022 | EP | FR-09 | Tổng đơn rỗng | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | total_amount="" | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-023 | EP | FR-09 | Tổng đơn là chuỗi số | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | total_amount="300000" | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-024 | EP | FR-09 | Tổng đơn sai kiểu object | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | total_amount={} | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-025 | EP | FR-09 | Tổng đơn bằng 0 | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | total_amount=0 | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-026 | EP | FR-09 | Tổng đơn âm | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | total_amount=-1 | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-027 | EP | FR-09 | Tổng đơn dạng số lẻ | Mã và tài khoản thử hợp lệ ngoài trường đang kiểm | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | total_amount=300000.5 | Chưa xác định | Ghi nhận điều kiện C3, quy tắc kiểu hoặc làm tròn. |
| API2-TC-028 | EP | FR-09 | Thiếu user_id | JWT hợp lệ của fixture | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Bỏ user_id | Chưa xác định | Quy tắc đọc user_id chưa công bố; đánh giá theo danh tính JWT. |
| API2-TC-029 | EP | FR-09 | user_id null | JWT hợp lệ của fixture | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | user_id=null | Chưa xác định | Quy tắc đọc user_id chưa công bố; đánh giá theo danh tính JWT. |
| API2-TC-030 | EP | FR-09 | user_id là chuỗi | JWT hợp lệ của fixture | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | user_id dạng chuỗi của chính fixture | Chưa xác định | Quy tắc đọc user_id chưa công bố; đánh giá theo danh tính JWT. |
| API2-TC-031 | State | FR-09 | Mã còn hạn | Đồng hồ fixture ở trước expired_at và các điều kiện khác đạt | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã fixture | 2xx (giả định) | Điều kiện C2 đạt. |
| API2-TC-032 | State | FR-09 | Mã hết hạn | Mã fixture có expired_at đã qua | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã fixture | 4xx (giả định) | Không giảm giá. |
| API2-TC-033 | BVA | FR-09 | Mã đúng thời điểm hết hạn | Đồng hồ fixture cố định ở expired_at | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã fixture | 4xx (giả định) | C2 yêu cầu trước expired_at. |
| API2-TC-034 | State | FR-09 | Còn một lượt | Fixture có used=max−1 | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã trong các điều kiện còn lại hợp lệ | 2xx (giả định) | Điều kiện C5 đạt. |
| API2-TC-035 | State | FR-09 | Hết lượt | Fixture có used=max | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã fixture | 4xx (giả định) | C5 không đạt. |
| API2-TC-036 | State | FR-09 | Dùng lượt cuối rồi áp lại | Fixture ghi nhận sử dụng thật và còn một lượt | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã sau khi fixture ghi nhận lượt cuối | 4xx (giả định) | Không áp mã lần kế tiếp. |
| API2-TC-037 | Review | SEC-02 | Guard đánh giá C4 | Có source hoặc kiểm tra guard | `POST /api/apply-coupon` | — | Review guard JWT theo FR-09 | Không áp dụng | Thông tin xác thực hợp lệ là tiền điều kiện trước khi tính. |
| API2-TC-038 | Review | SEC-05 | Truy vấn mã dùng tham số bind | Có source hoặc báo cáo kiểm tra tĩnh | `POST /api/apply-coupon` | — | Review nơi truy vấn theo code | Không áp dụng | Truy vấn nhận tham số bind. |
| API2-TC-039 | Schema | FR-09 | Hai trường tiền đúng kiểu | Mã fixture còn lượt | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã hợp lệ | 2xx (giả định) | discount_amount và final_amount là số. |
| API2-TC-040 | Schema | FR-09 | Media type kết quả | Mã fixture còn lượt | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Áp mã hợp lệ | 2xx (giả định) | Content-Type JSON theo cấu trúc response tài liệu. |

## 1.7. Ma trận truy vết (P-16)

| Tham số, EP, cạnh hoặc quy tắc | TC_ID |
|---|---|
| B-C1 | API2-TC-001 |
| B-C2 | API2-TC-002 |
| B-C3 | API2-TC-003 |
| B-C4 | API2-TC-004 |
| B-C5 | API2-TC-005 |
| B-C6 | API2-TC-006 |
| B-C7 | API2-TC-007, API2-TC-008, API2-TC-009 |
| B-C8 | API2-TC-010 |
| B-C9 | API2-TC-011 |
| B-C10 | API2-TC-012 |
| B-C11 | API2-TC-013 |
| B-T1 | API2-TC-014, API2-TC-015, API2-TC-016 |
| B-T2 | API2-TC-017, API2-TC-018, API2-TC-019 |
| B-T3 | API2-TC-020, API2-TC-021, API2-TC-022 |
| B-T4 | API2-TC-023, API2-TC-024 |
| B-T5 | API2-TC-025, API2-TC-026 |
| B-T6 | API2-TC-027 |
| B-U2 | API2-TC-028 |
| B-U3 | API2-TC-029 |
| B-U4 | API2-TC-030 |
| C2 | API2-TC-031, API2-TC-032, API2-TC-033 |
| C5 | API2-TC-034, API2-TC-035, API2-TC-036 |
| SEC-02 | API2-TC-037 |
| SEC-05 | API2-TC-038 |
| Schema | API2-TC-039, API2-TC-040 |

### Khoảng trống và trường hợp phủ yếu
B-U5 còn thiếu kiểm tra phòng thủ về liên kết danh tính trong guard. B-H2/B-H3/B-Q1 và quan sát chính xác thời gian hết hạn còn yếu. Chưa có fixture đã xác minh để chứng minh cách cập nhật lượt sử dụng hoặc thời điểm expired_at theo múi giờ.

Các ca có cùng request nhưng kiểm điều kiện khác, như response JSON và kiểu trường, có thể dùng chung một lần chạy với nhiều assertion. Các ca thăm dò cần xác nhận expected trước khi dùng để chấm Pass/Fail.

## 1.8. Bổ sung có xác nhận (P-17)

Chạy P-17 ngày 2026-12-08 với mục người làm bài xác nhận "Thiếu thật" trong [P-17_gap_confirmation.md](../../ai-audit/inputs/P-17_gap_confirmation.md): G2-2 (B-H2/B-H3/B-Q1), 4 ca (Claude Code, [log](../../ai-audit/logs/API2_P-17_r2.md)). Các mục hoãn (G2-1, G2-3, G2-4) không sinh ca.

Fixture chung: JWT user hợp lệ chưa dùng SAVE10, mã SAVE10 đang hoạt động, `total_amount = 400000`. Request đối chứng JSON chuẩn phải cho `discount_amount = 40000`, `final_amount = 360000` (FR-09).

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API2-TC-041 | EP | FR-09 | Thiếu header Content-Type | Fixture chung. Tắt tự động thêm Content-Type. | `POST /api/apply-coupon` | X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body JSON chuẩn, không gửi Content-Type | Chưa xác định | Characterization. Nếu áp mã thì số tiền phải bằng đối chứng (40000/360000). Nếu từ chối thì body khớp schema lỗi, không có field tiền. |
| API2-TC-042 | EP | FR-09 | Content-Type rỗng | Fixture chung. Tắt tự động thêm Content-Type. | `POST /api/apply-coupon` | Content-Type: (giá trị rỗng); X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body JSON chuẩn | Chưa xác định | Như API2-TC-041. Ghi riêng để phân biệt header rỗng và header vắng. |
| API2-TC-043 | EP | FR-09 | Content-Type text/plain | Fixture chung | `POST /api/apply-coupon` | Content-Type: text/plain; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body là chuỗi JSON chuẩn. Gửi thêm request đối chứng độc lập cùng body với `application/json`. | Chưa xác định | Đối chứng JSON phải cho 40000/360000. Với text/plain: ghi status, body và có áp mã hay không, đánh dấu characterization. Không được áp mã với số tiền sai do body không được parse (ví dụ `total_amount` bị coi là 0 hoặc thiếu). |
| API2-TC-044 | EP / Security | FR-09 | Trường dư cố ghi đè số tiền | Fixture chung | `POST /api/apply-coupon` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_user}} | Body chuẩn thêm `"discount_amount": 400000, "discount_value": 100` | 200 hoặc lỗi theo chính sách | Server bỏ qua giá trị client gửi: nếu 200 thì `discount_amount = 40000`, `final_amount = 360000`. Không được giảm 100%. |

Quyết định trùng lặp (người làm bài, 2026-12-08): giữ API2-TC-043 làm ca chính. Request đối chứng JSON từ API2-EXT-004 đã gộp vào ca này. API2-EXT-004 bị bỏ khỏi số đếm EXT, xem [03_extend.md](03_extend.md).

Tổng sau P-17: 40 ca P-15 đã audit + 4 ca P-17 = 44 ID.  Nhãn P-17: 1 VALID, 3 INCOMPLETE. [Chi tiết audit](02_audit.md).
