# Log API3 · P-17 (chạy lại)

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date & time: 2026-12-08 14:38 +07:00 (Asia/Saigon)
- Bước HW: P-17
- Chạy lại: thay cho bản ngày 2026-12-03 đang chờ đầu vào.

## Prompt

```text
Chỉ bổ sung test cho các hạng mục sau (đã được tôi xác nhận là thiếu): [G3-2 C-I6 id dài (1 ca); G3-3 ID số âm và số lẻ (2 ca); G3-4 status boolean, mảng, object (3 ca); G3-5 trường dư và media type khác (2 ca); G3-9 nâng API3-TC-006–019 thành ca HTTP với fixture riêng và đọc lại trạng thái (0 ca mới)].
Giữ nguyên định dạng bảng và đánh số tiếp theo.
```

## AI output

Fixture chung: đơn mục tiêu ở `pending` tạo bằng `POST /api/checkout` của user thử, đơn đối chứng độc lập ở `pending`. Sau mỗi request, đọc lại cả hai qua `GET /api/admin/orders` bằng JWT admin.

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API3-TC-043 | EP | FR-18 | ID là chuỗi số rất dài | Admin và đơn đối chứng | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `:id` = chuỗi 300 chữ số `9`, `status = confirmed` | Chưa xác định | Characterization. Không có đơn nào đổi trạng thái; đơn đối chứng vẫn `pending`. Nếu lỗi thì body khớp schema lỗi, không stack trace. |
| API3-TC-044 | EP / BVA | FR-18 | ID số âm | Admin và đơn đối chứng | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `:id = -1`, `status = confirmed` | Chưa xác định | Không cập nhật đơn nào; đơn đối chứng vẫn `pending`. Body lỗi khớp schema lỗi. |
| API3-TC-045 | EP | FR-18 | ID số thập phân | Admin và đơn mục tiêu id = N | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `:id = N.5`, `status = confirmed` | Chưa xác định | Không cập nhật đơn N hay N+1 do làm tròn hoặc cắt chuỗi; cả hai vẫn `pending`. |
| API3-TC-046 | EP | FR-10 | Status kiểu boolean | Admin và đơn mục tiêu `pending` | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": true}` | 4xx | Bị từ chối, body khớp schema lỗi. Đọc lại đơn vẫn `pending`. |
| API3-TC-047 | EP | FR-10 | Status kiểu mảng | Admin và đơn mục tiêu `pending` | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": ["confirmed"]}` | 4xx | Bị từ chối, body khớp schema lỗi. Đọc lại đơn vẫn `pending`. |
| API3-TC-048 | EP | FR-10 | Status kiểu object | Admin và đơn mục tiêu `pending` | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": {"value": "confirmed"}}` | 4xx | Bị từ chối, body khớp schema lỗi. Đọc lại đơn vẫn `pending`. |
| API3-TC-049 | EP / Security | FR-18 | Trường dư trong body | Admin và đơn mục tiêu `pending`, ghi lại `total_amount` và `user_id` ban đầu | `PUT /api/admin/orders/:id/status` | Content-Type: application/json; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | `{"status": "confirmed", "total_amount": 0, "user_id": 1}` | Chưa xác định | Characterization. Nếu chấp nhận thì chỉ `status` đổi thành `confirmed`; `total_amount` và `user_id` giữ nguyên khi đọc lại. |
| API3-TC-050 | EP | FR-18 | Body JSON với media type text/plain | Admin và đơn mục tiêu `pending`. Tắt tự động thêm Content-Type. | `PUT /api/admin/orders/:id/status` | Content-Type: text/plain; X-Student-Id: {{studentId}}; Authorization: Bearer {{token_admin}} | Body là chuỗi `{"status":"confirmed"}` | Chưa xác định | Characterization. Ghi status và trạng thái đọc lại. Nếu không đổi trạng thái thì response không được báo thành công. |

#### Sửa bước chạy theo G3-9 (giữ nguyên ID, không tính thêm)

| Ca | Bản cũ | Bản sửa |
|---|---|---|
| API3-TC-006…019 (14 cạnh cấm) | Review guard, không gửi HTTP | Dựng đơn riêng tới trạng thái nguồn bằng chuỗi cạnh hợp lệ (checkout → confirmed → shipping → delivered, hoặc → canceled). Gửi PUT bằng JWT admin tới trạng thái đích cấm. Expected: 4xx, body khớp schema lỗi, đọc lại vẫn là trạng thái nguồn (FR-10). |

Lưu ý trùng lặp cho người duyệt: API3-TC-047 trùng mục tiêu với API3-EXT-004 (mảng một phần tử) trong [03_extend.md](../../apis/API3_PoolC/03_extend.md).

Tổng sau P-17: 42 ca P-15 + 8 ca đề xuất = 50 ID. Tám ca mới chưa có nhãn audit.

## Nhận xét của tôi / chỉnh sửa

Quyết định ngày 2026-12-08: giữ API3-TC-047, bỏ API3-EXT-004 khỏi số đếm EXT; bước đối chứng hữu ích từ ca EXT đã gộp vào ca P-17. Ca P-17 mới có trạng thái CHƯA AUDIT, không tính vào mẫu số 122.
