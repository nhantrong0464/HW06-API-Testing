# API3 – Generate với AI – PUT /api/admin/orders/:id/status

- Tool / model: OpenAI Codex (GPT-6)
- Thời gian phiên: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Nhật ký chi tiết: [AI Audit Report](../../ai-audit/ai_audit_report.md)

## 1.1. Phân tích tham số (P-10)

| Đầu vào | Vị trí | Kiểu | Bắt buộc | Căn cứ và khoảng trống |
|---|---|---|---|---|
| id | Path | Chuỗi trên URL | Có | Chỉ định đơn thử. Chưa chốt kiểu logic, miền số, chuẩn hóa và mã lỗi cho ID không tồn tại. |
| status | Body JSON | Chuỗi, enum pending/confirmed/shipping/delivered/canceled | Có | API spec nêu enum. FR-10/18 yêu cầu xét trạng thái hiện tại. Chưa nêu quy tắc cho trạng thái giống hiện tại. |
| Authorization | Header | Chuỗi Bearer JWT | Có | FR-12, SEC-02/03 yêu cầu JWT hợp lệ và quyền admin. |
| Content-Type | Header | Chuỗi application/json | Dùng khi gửi body | Media type lỗi và schema lỗi chưa nêu. |
| X-Student-Id | Header | Chuỗi MSSV | Có theo HW06 | Chưa nêu hành vi backend khi thiếu/sai. |
| Query | URL | Không có tham số được nêu | Không | Chưa nêu hành vi với query thừa. |

Tiền điều kiện cho ca thành công là admin đã xác thực, đơn thử tồn tại và có cạnh chuyển từ trạng thái hiện tại tới đích theo FR-10. Xác nhận trạng thái trước và sau qua API đọc đã cấp quyền.

## 1.2. EP/BVA (P-11)

| Tham số | Lớp và giá trị đại diện | Kỳ vọng |
|---|---|---|
| id | C-I1 ID đơn fixture tồn tại, C-I2 ID hợp lệ về hình thức nhưng chưa được cấp | Đơn tồn tại có thể chuyển nếu đúng điều kiện. Status và thông báo cho ID chưa cấp chưa nêu. |
| id | C-I3 thiếu segment, C-I4 0/âm/số lẻ, C-I5 chữ/Unicode, C-I6 4096 ký tự | Không có cận ID theo tài liệu. Kiểm cách định tuyến và ghi nhận kết quả; thiếu segment có thể đi ngoài endpoint. |
| status | C-S1 từng giá trị của enum | Giá trị trong enum còn phải qua bảng chuyển FR-10. |
| status | C-S2 thiếu, C-S3 null, C-S4 rỗng, C-S5 số/mảng/object, C-S6 sai hoa/thường, C-S7 khoảng trắng, C-S8 Unicode, C-S9 chuỗi dài | Không có căn cứ cho chuyển hợp lệ khi không xác định được đích. Cách chuẩn hóa, mã và thông báo chưa nêu. |
| Authorization | C-A1 admin có JWT hợp lệ, C-A2 vắng JWT, C-A3 vai trò user thường | FR-12, SEC-02/03. Chỉ quyền admin được phép cập nhật qua endpoint này. |
| Content-Type | C-H1 JSON, C-H2 vắng/rỗng, C-H3 text/plain | JSON là cấu hình được mô tả. Ca khác thăm dò. |
| X-Student-Id | C-H4 MSSV đã cấu hình, C-H5 vắng/rỗng | Kiểm trước khi gửi theo HW06. |
| Body/query | C-Q1 thêm trường hoặc query ghi chú | Chính sách với trường dư chưa nêu. |

Enum dùng EP theo từng trạng thái thay vì BVA số. Cột tương ứng trạng thái cùng tên và các cạnh ngoài đồ thị cần kiểm bằng bảng P-12.

## 1.3. State transition (P-12)

### Ma trận admin

**✓** = FR-10 cho phép. **✗** = không có cạnh được phép. **?** = cần làm rõ. **=** = cùng trạng thái, hợp đồng về no-op chưa nêu.

| Từ / Đến | pending | confirmed | shipping | delivered | canceled |
|---|---|---|---|---|---|
| pending | = | ✓ | ✗ | ✗ | ✓ |
| confirmed | ✗ | = | ✓ | ✗ | ✓ |
| shipping | ✗ | ✗ | = | ✓ | ? |
| delivered | ✗ | ✗ | ✗ | = | ✗ |
| canceled | ✗ | ✗ | ✗ | ✗ | = |

FR-10 mô tả admin có thể thao tác ở shipping, nhưng không vẽ cạnh shipping → canceled. Đánh dấu cần làm rõ kỳ vọng. User thường không có cạnh hợp lệ qua endpoint admin theo FR-12. Tuyến hủy đơn dành cho user là thao tác khác.

### Dựng fixture và truy vết

| Trạng thái đầu | Cách chuẩn bị hợp lệ |
|---|---|
| pending | Tài khoản thử có sản phẩm trong giỏ và checkout. Xác nhận đơn mới là pending. |
| confirmed | Đơn pending được admin xác nhận. |
| shipping | Đơn confirmed được admin chuyển sang shipping. |
| delivered | Đơn shipping được admin đánh dấu hoàn tất. |
| canceled | Admin hủy một đơn pending hoặc confirmed tùy nhánh đang kiểm. |

0-switch kiểm từng cạnh ✓ bằng đơn thử độc lập. Với mỗi ô ✗, kỳ vọng nghiệp vụ là thông báo phù hợp và giữ nguyên trạng thái đơn. Chuỗi 1-switch: pending → confirmed → shipping, pending → confirmed → canceled và confirmed → shipping → delivered. Đơn đã kết thúc phải vẫn ở trạng thái kết thúc khi đề nghị chuyển sang trạng thái khác. Các ô “=” cần ghi nhận kết quả thực tế hoặc làm rõ hợp đồng trước khi chốt expected.

## 1.4. Security (P-13)

| SEC | Phạm vi | Kiểm tra phòng thủ |
|---|---|---|
| SEC-01 | Ngoài endpoint | Không lưu hay trả mật khẩu theo nghiệp vụ. |
| SEC-02 | Áp dụng | Review guard xác thực bắt buộc và kiểm điều kiện cấp quyền. |
| SEC-03 | Áp dụng | Review guard vai trò admin; phân biệt danh tính admin và user fixture ở tầng middleware. |
| SEC-04 | Gián tiếp | FR-18 yêu cầu UI admin hiển thị địa chỉ an toàn. |
| SEC-05 | Áp dụng nếu truy vấn đơn | Review bind ID/giá trị khi truy vấn và cập nhật. |
| SEC-06 | Ngoài endpoint | Endpoint không cập nhật hồ sơ. |
| SEC-07 | Ngoài endpoint | Không có OTP. |

Trong Postman, chỉ chạy assertion trên dữ liệu thử thành công và kiểm các trường nhạy cảm khi có response JSON. Các kiểm tra guard, truy vấn tham số hóa và escaping dùng review code hoặc kiểm tra kiểm soát trong môi trường thử nghiệm. Không kết luận đạt SEC chỉ từ một response.

## 1.5. Schema (P-14)

Chạy lại P-14 ngày 2026-12-08 với 5 response thật trong [P-14_responses.md](../../ai-audit/inputs/P-14_responses.md) (Claude Code, [log](../../ai-audit/logs/API3_P-14_r2.md)). Bản chạy 2026-12-03 được giữ trong [log cũ](../../ai-audit/logs/API3_P-14.md).

### Đối chiếu response thật với spec/SRS

| Mục | Spec §6.2 / FR-10, FR-18, SEC-02/03 | Response thật | Nhận xét |
|---|---|---|---|
| Body thành công | Spec không định nghĩa | 200 `{"message":"Order status updated"}` | Không có field nhạy cảm. Oracle chính vẫn là đọc lại trạng thái đơn. |
| Status ngoài enum | FR-10: chỉ 5 trạng thái | 400 `{"error":"Invalid state transition from confirmed to not_a_status"}` | Từ chối đúng hướng. Thông điệp nhắc trạng thái hiện tại của đơn. |
| Đơn không tồn tại | Không định nghĩa | 404 `{"error":"Order not found"}` | Hợp lý. |
| Thiếu JWT | SEC-02 | 401 `{"error":"Unauthorized"}` | Đạt. |
| JWT role user | SEC-03 | 400 lỗi chuyển trạng thái confirmed → confirmed | Chưa chứng minh guard role: lỗi có thể đến từ kiểm cạnh. Cần API3-EXT-001. |

### Schema response thành công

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

### Schema response lỗi

Dùng chung [schema lỗi ở API1 §1.5](../API1_PoolA/01_generate.md#schema-response-lỗi-chung-cho-3-api-theo-mẫu-quan-sát).

### Kiểm schema trên response thật (Ajv 8, draft-07)

| Response | Status | Schema | Kết quả |
|---|---|---|---|
| `API3_ok_update` | 200 | thành công | PASS |
| `API3_err_bad_status` | 400 | lỗi | PASS |
| `API3_err_order_not_found` | 404 | lỗi | PASS |
| `API3_err_no_token` | 401 | lỗi | PASS |
| `API3_err_user_role` | 400 | lỗi | PASS (schema đúng, nhưng ca không cô lập SEC-03) |

### Ca kiểm schema đề xuất

| ID | Gắn vào | Kiểm | Expected | Căn cứ |
|---|---|---|---|---|
| API3-SCH-01 | API3-TC-001 | Body và Content-Type khi thành công | JSON, khớp schema thành công; đọc lại thấy `confirmed`. | FR-10, FR-18 |
| API3-SCH-02 | API3-TC-006…019 | Lỗi cạnh cấm | JSON khớp schema lỗi; trạng thái đọc lại không đổi. | FR-10 |
| API3-SCH-03 | API3-TC-029…036 | Lỗi status ngoài enum | JSON khớp schema lỗi. | FR-10 |
| API3-SCH-04 | API3-TC-037 | Đơn không tồn tại | JSON khớp schema lỗi. | FR-18 |
| API3-SCH-05 | API3-EXT-001 | JWT role user | JSON khớp schema lỗi, không có `message` thành công. | SEC-03 |

## 1.6. Bảng test case AI (P-15)

Tổng số: **42 ca AI dự thảo**. Cột nhãn audit và kết quả chạy ở CSV để trống. Các hàng review là kiểm tra tĩnh có chứng cứ riêng. Dòng có status “chưa xác định” hoặc “giả định” cần đối chiếu trước khi đưa vào bộ chạy.

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API3-TC-001 | State | FR-10 / FR-18 | Chuyển pending → confirmed | Admin và đơn fixture pending | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Yêu cầu trạng thái confirmed | 2xx (giả định) | Đọc lại thấy confirmed. |
| API3-TC-002 | State | FR-10 / FR-18 | Chuyển pending → canceled | Admin và đơn fixture pending | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Yêu cầu trạng thái canceled | 2xx (giả định) | Đọc lại thấy canceled. |
| API3-TC-003 | State | FR-10 / FR-18 | Chuyển confirmed → shipping | Admin và đơn fixture confirmed | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Yêu cầu trạng thái shipping | 2xx (giả định) | Đọc lại thấy shipping. |
| API3-TC-004 | State | FR-10 / FR-18 | Chuyển confirmed → canceled | Admin và đơn fixture confirmed | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Yêu cầu trạng thái canceled | 2xx (giả định) | Đọc lại thấy canceled. |
| API3-TC-005 | State | FR-10 / FR-18 | Chuyển shipping → delivered | Admin và đơn fixture shipping | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Yêu cầu trạng thái delivered | 2xx (giả định) | Đọc lại thấy delivered. |
| API3-TC-006 | State | FR-10 / FR-18 | Kiểm quy tắc pending → shipping | Mô hình đơn pending và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh pending → shipping | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-007 | State | FR-10 / FR-18 | Kiểm quy tắc pending → delivered | Mô hình đơn pending và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh pending → delivered | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-008 | State | FR-10 / FR-18 | Kiểm quy tắc confirmed → pending | Mô hình đơn confirmed và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh confirmed → pending | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-009 | State | FR-10 / FR-18 | Kiểm quy tắc confirmed → delivered | Mô hình đơn confirmed và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh confirmed → delivered | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-010 | State | FR-10 / FR-18 | Kiểm quy tắc shipping → pending | Mô hình đơn shipping và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh shipping → pending | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-011 | State | FR-10 / FR-18 | Kiểm quy tắc shipping → confirmed | Mô hình đơn shipping và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh shipping → confirmed | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-012 | State | FR-10 / FR-18 | Kiểm quy tắc delivered → pending | Mô hình đơn delivered và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh delivered → pending | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-013 | State | FR-10 / FR-18 | Kiểm quy tắc delivered → confirmed | Mô hình đơn delivered và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh delivered → confirmed | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-014 | State | FR-10 / FR-18 | Kiểm quy tắc delivered → shipping | Mô hình đơn delivered và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh delivered → shipping | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-015 | State | FR-10 / FR-18 | Kiểm quy tắc delivered → canceled | Mô hình đơn delivered và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh delivered → canceled | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-016 | State | FR-10 / FR-18 | Kiểm quy tắc canceled → pending | Mô hình đơn canceled và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh canceled → pending | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-017 | State | FR-10 / FR-18 | Kiểm quy tắc canceled → confirmed | Mô hình đơn canceled và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh canceled → confirmed | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-018 | State | FR-10 / FR-18 | Kiểm quy tắc canceled → shipping | Mô hình đơn canceled và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh canceled → shipping | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-019 | State | FR-10 / FR-18 | Kiểm quy tắc canceled → delivered | Mô hình đơn canceled và vai trò admin | `PUT /api/admin/orders/:id/status` | — | Review guard cạnh canceled → delivered | Không áp dụng cho review | Guard từ chối cạnh; trạng thái giữ nguyên theo FR-10. |
| API3-TC-020 | State | FR-10 / FR-18 | Làm rõ cạnh admin shipping → canceled | Mô hình đơn shipping | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Đối chiếu câu mô tả và sơ đồ FR-10 | Chưa chốt | Cần xác nhận kỳ vọng trước khi chạy ca. |
| API3-TC-021 | EP | FR-10 / FR-18 | Yêu cầu giữ nguyên pending | Admin và đơn fixture pending | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Đích giống trạng thái hiện tại | Chưa xác định | Ghi nhận no-op hoặc từ chối theo hợp đồng được xác nhận. |
| API3-TC-022 | EP | FR-10 / FR-18 | Yêu cầu giữ nguyên confirmed | Admin và đơn fixture confirmed | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Đích giống trạng thái hiện tại | Chưa xác định | Ghi nhận no-op hoặc từ chối theo hợp đồng được xác nhận. |
| API3-TC-023 | EP | FR-10 / FR-18 | Yêu cầu giữ nguyên shipping | Admin và đơn fixture shipping | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Đích giống trạng thái hiện tại | Chưa xác định | Ghi nhận no-op hoặc từ chối theo hợp đồng được xác nhận. |
| API3-TC-024 | EP | FR-10 / FR-18 | Yêu cầu giữ nguyên delivered | Admin và đơn fixture delivered | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Đích giống trạng thái hiện tại | Chưa xác định | Ghi nhận no-op hoặc từ chối theo hợp đồng được xác nhận. |
| API3-TC-025 | EP | FR-10 / FR-18 | Yêu cầu giữ nguyên canceled | Admin và đơn fixture canceled | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Đích giống trạng thái hiện tại | Chưa xác định | Ghi nhận no-op hoặc từ chối theo hợp đồng được xác nhận. |
| API3-TC-026 | 1-switch | FR-10 / FR-18 | Chuỗi pending → confirmed → shipping | Admin và đơn fixture pending | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Hai cạnh hợp lệ, đọc lại sau từng cạnh | 2xx từng lượt (giả định) | Cuối chuỗi đơn ở shipping. |
| API3-TC-027 | 1-switch | FR-10 / FR-18 | Chuỗi pending → confirmed → canceled | Admin và đơn fixture pending | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Hai cạnh hợp lệ, đọc lại sau từng cạnh | 2xx từng lượt (giả định) | Cuối chuỗi đơn ở canceled. |
| API3-TC-028 | 1-switch | FR-10 / FR-18 | Chuỗi confirmed → shipping → delivered | Admin và đơn fixture confirmed | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Hai cạnh hợp lệ, đọc lại sau từng cạnh | 2xx từng lượt (giả định) | Cuối chuỗi đơn ở delivered. |
| API3-TC-029 | EP | FR-10 / FR-18 | Thiếu trường status | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Bỏ status | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-030 | EP | FR-10 / FR-18 | Status null | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | status=null | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-031 | EP | FR-10 / FR-18 | Status rỗng | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | status="" | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-032 | EP | FR-10 / FR-18 | Status sai kiểu | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | status=5 | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-033 | EP | FR-10 / FR-18 | Status sai chữ hoa thường | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | status=CONFIRMED | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-034 | EP | FR-10 / FR-18 | Status có khoảng trắng | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | status=" confirmed " | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-035 | EP | FR-10 / FR-18 | Status Unicode | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | status="chờ" | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-036 | EP | FR-10 / FR-18 | Status quá dài để thăm dò | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | status dài 4096 ký tự | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-037 | EP | FR-10 / FR-18 | ID chưa cấp | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Dùng ID chưa được cấp trong fixture | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-038 | EP | FR-10 / FR-18 | ID bằng 0 | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Dùng ID 0 nếu fixture không có ID này | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-039 | EP | FR-10 / FR-18 | ID dạng chữ | Admin và fixture | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Dùng ID chuỗi chưa được cấp | Chưa xác định | Ghi nhận quy tắc phân loại và kiểm không làm đổi đơn khác. |
| API3-TC-040 | Review | SEC-02/03 | Guard yêu cầu JWT hợp lệ và role admin | Có source hoặc kiểm tra guard | `PUT /api/admin/orders/:id/status` | — | Review điều kiện xác thực và quyền cập nhật | Không áp dụng | Cả hai điều kiện đều cần thỏa mãn. |
| API3-TC-041 | Review | SEC-05 | Truy vấn cập nhật dùng tham số bind | Có source hoặc báo cáo kiểm tra tĩnh | `PUT /api/admin/orders/:id/status` | — | Review truy vấn đọc và cập nhật đơn | Không áp dụng | ID và status được bind. |
| API3-TC-042 | Schema | FR-10 / FR-18 | Trạng thái đọc lại sau cạnh hợp lệ | Admin và đơn fixture pending | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Chuyển confirmed và đọc lại đơn | 2xx (giả định) | Đơn đích có trạng thái confirmed; schema response ghi chưa đủ nguồn. |

## 1.7. Ma trận truy vết (P-16)

| Tham số, EP, cạnh hoặc quy tắc | TC_ID |
|---|---|
| M:pending → confirmed | API3-TC-001 |
| M:pending → canceled | API3-TC-002 |
| M:confirmed → shipping | API3-TC-003 |
| M:confirmed → canceled | API3-TC-004 |
| M:shipping → delivered | API3-TC-005 |
| M:pending → shipping | API3-TC-006 |
| M:pending → delivered | API3-TC-007 |
| M:confirmed → pending | API3-TC-008 |
| M:confirmed → delivered | API3-TC-009 |
| M:shipping → pending | API3-TC-010 |
| M:shipping → confirmed | API3-TC-011 |
| M:delivered → pending | API3-TC-012 |
| M:delivered → confirmed | API3-TC-013 |
| M:delivered → shipping | API3-TC-014 |
| M:delivered → canceled | API3-TC-015 |
| M:canceled → pending | API3-TC-016 |
| M:canceled → confirmed | API3-TC-017 |
| M:canceled → shipping | API3-TC-018 |
| M:canceled → delivered | API3-TC-019 |
| M:shipping → canceled | API3-TC-020 |
| M:pending → pending | API3-TC-021 |
| M:confirmed → confirmed | API3-TC-022 |
| M:shipping → shipping | API3-TC-023 |
| M:delivered → delivered | API3-TC-024 |
| M:canceled → canceled | API3-TC-025 |
| M:pending → confirmed → shipping | API3-TC-026 |
| M:pending → confirmed → canceled | API3-TC-027 |
| M:confirmed → shipping → delivered | API3-TC-028 |
| C-S2 | API3-TC-029 |
| C-S3 | API3-TC-030 |
| C-S4 | API3-TC-031 |
| C-S5 | API3-TC-032 |
| C-S6 | API3-TC-033 |
| C-S7 | API3-TC-034 |
| C-S8 | API3-TC-035 |
| C-S9 | API3-TC-036 |
| C-I2 | API3-TC-037 |
| C-I4 | API3-TC-038 |
| C-I5 | API3-TC-039 |
| SEC-02/03 | API3-TC-040 |
| SEC-05 | API3-TC-041 |
| Schema | API3-TC-042 |

### Khoảng trống và trường hợp phủ yếu

C-I3 và C-I6 chưa có TC độc lập. Các lớp số lẻ/âm, kiểu status boolean/mảng/object, trường dư, media type và giá trị cấu hình MSSV mới được nêu ở P-11. Ô shipping → canceled, các no-op và mã lỗi chưa đủ căn cứ. Kỳ vọng cho các cạnh cấm hiện ở dạng review guard.

Các ca có cùng request nhưng kiểm điều kiện khác, như response JSON và kiểu trường, có thể dùng chung một lần chạy với nhiều assertion. Các ca thăm dò cần xác nhận expected trước khi dùng để chấm Pass/Fail.

## 1.8. Bổ sung có xác nhận (P-17)

Chạy P-17 ngày 2026-12-08 với các mục người làm bài xác nhận "Thiếu thật" trong [P-17_gap_confirmation.md](../../ai-audit/inputs/P-17_gap_confirmation.md): G3-2 (1 ca), G3-3 (2), G3-4 (3), G3-5 (2) và G3-9 (sửa ca hiện có) (Claude Code, [log](../../ai-audit/logs/API3_P-17_r2.md)). Mục bác bỏ (G3-1, G3-6) và hoãn (G3-7, G3-8) không sinh ca.

Fixture chung: đơn mục tiêu ở `pending` tạo bằng `POST /api/checkout` của user thử, đơn đối chứng độc lập ở `pending`. Sau mỗi request, đọc lại cả hai qua `GET /api/admin/orders` bằng JWT admin.

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API3-TC-043 | EP | FR-18 | ID là chuỗi số rất dài | Admin và đơn đối chứng | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `:id` = chuỗi 300 chữ số `9`, `status = confirmed` | Chưa xác định | Characterization. Không có đơn nào đổi trạng thái; đơn đối chứng vẫn `pending`. Nếu lỗi thì body khớp schema lỗi, không stack trace. |
| API3-TC-044 | EP / BVA | FR-18 | ID số âm | Admin và đơn đối chứng | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `:id = -1`, `status = confirmed` | Chưa xác định | Không cập nhật đơn nào; đơn đối chứng vẫn `pending`. Body lỗi khớp schema lỗi. |
| API3-TC-045 | EP | FR-18 | ID số thập phân | Admin và đơn mục tiêu id = N | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `:id = N.5`, `status = confirmed` | Chưa xác định | Không cập nhật đơn N hay N+1 do làm tròn hoặc cắt chuỗi; cả hai vẫn `pending`. |
| API3-TC-046 | EP | FR-10 | Status kiểu boolean | Admin và đơn mục tiêu `pending` | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": true}` | Theo quan sát | Bị từ chối, đơn giữ pending. Ghi mã HTTP và schema lỗi theo quan sát. |
| API3-TC-047 | EP | FR-10 | Status kiểu mảng | Admin và đơn mục tiêu `pending` | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": ["confirmed"]}`. Dùng đơn đối chứng `pending` khác, gửi `confirmed` kiểu chuỗi. | Theo quan sát | Mảng bị từ chối, đơn đích giữ pending. Đối chứng chuỗi chuyển đơn riêng sang confirmed. Ghi mã HTTP và schema lỗi theo quan sát. |
| API3-TC-048 | EP | FR-10 | Status kiểu object | Admin và đơn mục tiêu `pending` | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": {"value": "confirmed"}}` | Theo quan sát | Bị từ chối, đơn giữ pending. Ghi mã HTTP và schema lỗi theo quan sát. |
| API3-TC-049 | EP / Security | FR-18 | Trường dư trong body | Admin và đơn mục tiêu `pending`, ghi lại `total_amount` và `user_id` ban đầu | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": "confirmed", "total_amount": 0, "user_id": 1}` | Chưa xác định | Characterization. Nếu chấp nhận thì chỉ `status` đổi thành `confirmed`; `total_amount` và `user_id` giữ nguyên khi đọc lại. |
| API3-TC-050 | EP | FR-18 | Body JSON với media type text/plain | Admin và đơn mục tiêu `pending`. Tắt tự động thêm Content-Type. | `PUT /api/admin/orders/:id/status` | Content-Type: text/plain; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Body là chuỗi `{"status":"confirmed"}` | Chưa xác định | Characterization. Ghi status và trạng thái đọc lại. Nếu không đổi trạng thái thì response không được báo thành công. |

### Sửa bước chạy theo G3-9 (giữ nguyên ID, không tính thêm)

| Ca | Bản cũ | Bản sửa |
|---|---|---|
| API3-TC-006…019 (14 cạnh cấm) | Review guard, không gửi HTTP | Dựng đơn riêng tới trạng thái nguồn bằng chuỗi cạnh hợp lệ (checkout → confirmed → shipping → delivered, hoặc → canceled). Gửi PUT bằng JWT admin tới trạng thái đích cấm. Expected: 4xx, body khớp schema lỗi, đọc lại vẫn là trạng thái nguồn (FR-10). |

Quyết định trùng lặp (người làm bài, 2026-12-08): giữ API3-TC-047 làm ca chính. Bước đối chứng chuỗi hợp lệ từ API3-EXT-004 đã gộp vào ca này. API3-EXT-004 bị bỏ khỏi số đếm EXT, xem [03_extend.md](03_extend.md).

Tổng sau P-17: 42 ca P-15 đã audit + 8 ca P-17 = 50 ID.  Nhãn P-17: 3 VALID, 5 INCOMPLETE. [Chi tiết audit](02_audit.md).
