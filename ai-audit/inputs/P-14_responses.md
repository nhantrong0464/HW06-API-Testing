# Đầu vào P-14 · Response thật để đối chiếu schema

> P-14 chỉ được chạy lại khi bảng dưới có **response thật** cho cả ca thành công và ca lỗi của API đó.
> Không dán response tự viết hay đoán. Không có response → giữ kết luận "chờ response thật" như log cũ.

## Cách lấy

1. Khởi động SUT tại `http://localhost:3000`.
2. Chuẩn bị dữ liệu thử: 1 user, 1 admin, 1 mã giảm giá hợp lệ (API2), 1 đơn thử ở trạng thái biết trước (API3).
3. Chạy (Git Bash):

   ```bash
   STUDENT_ID=<MSSV> \
   USER_EMAIL=<user> USER_PASSWORD=<pw> \
   ADMIN_EMAIL=<admin> ADMIN_PASSWORD=<pw> \
   COUPON_CODE=<mã> TOTAL_AMOUNT=<tổng đủ ngưỡng> \
   ORDER_ID=<id đơn thử> TARGET_STATUS=<trạng thái đích hợp lệ> \
   node ai-audit/inputs/capture_p14.mjs
   ```

   Script ghi từng ca vào `ai-audit/inputs/responses/API{n}_<ca>.json`. Token, mật khẩu, hash, OTP được thay bằng `[REDACTED …]` nhưng **giữ tên field** nên P-14 vẫn thấy được field nhạy cảm bị lộ.
4. Hoặc lấy bằng Postman: copy status, header `Content-Type` và body; tự che token/mật khẩu trước khi dán.
5. Mở từng file, kiểm tra không còn dữ liệu thật nhạy cảm rồi đánh dấu cột "Đã kiểm tra che".

## Bảng response

> Đã chạy 2026-12-04 trên `http://localhost:3000` (SUT `eshop-sut` commit `85af3ba`, DB seed lại khi khởi động), X-Student-Id `23120382`. Đơn thử API3: id 1, tạo bằng `POST /api/checkout` của `test@eshop.com`, pending → confirmed.

| API | Ca | Request tóm tắt | File response | Status thật | Content-Type thật | Đã kiểm tra che |
|---|---|---|---|---|---|---|
| API1 `POST /api/login` | Thành công | email + mật khẩu đúng | `responses/API1_ok_login.json` | 200 | `application/json; charset=utf-8` | [ ] |
| API1 | Sai mật khẩu (1 lần) | mật khẩu sai | `responses/API1_err_wrong_password.json` | 401 | `application/json; charset=utf-8` | [ ] |
| API1 | Thiếu email | body chỉ có password | `responses/API1_err_missing_email.json` | 401 | `application/json; charset=utf-8` | [ ] |
| API1 | JSON hỏng | body `{"email":` | `responses/API1_err_malformed_json.json` | 400 | `text/html; charset=utf-8` | [ ] |
| API2 `POST /api/apply-coupon` | Thành công | mã hợp lệ, tổng đủ ngưỡng | `responses/API2_ok_apply.json` | 200 | `application/json; charset=utf-8` | [ ] |
| API2 | Mã không tồn tại | mã ngẫu nhiên | `responses/API2_err_code_not_found.json` | 404 | `application/json; charset=utf-8` | [ ] |
| API2 | Thiếu token | bỏ Authorization | `responses/API2_err_no_token.json` | 200 | `application/json; charset=utf-8` | [ ] |
| API3 `PUT /api/admin/orders/:id/status` | Thành công | admin, cạnh hợp lệ | `responses/API3_ok_update.json` | 200 | `application/json; charset=utf-8` | [ ] |
| API3 | status ngoài enum | `not_a_status` | `responses/API3_err_bad_status.json` | 400 | `application/json; charset=utf-8` | [ ] |
| API3 | Đơn không tồn tại | id 999999999 | `responses/API3_err_order_not_found.json` | 404 | `application/json; charset=utf-8` | [ ] |
| API3 | Thiếu token | bỏ Authorization | `responses/API3_err_no_token.json` | 401 | `application/json; charset=utf-8` | [ ] |
| API3 | Token user | role user gọi API admin | `responses/API3_err_user_role.json` | 400 | `application/json; charset=utf-8` | [ ] |

## Quan sát của tôi trước khi hỏi AI (tự điền)

- Field có trong response nhưng spec không nêu:
- Field spec nêu nhưng response thiếu:
- Response lỗi có dạng chung không (vd `{ "message": … }`)? Ghi nguyên văn 1 ví dụ:
- Có lộ password/hash/OTP/stack trace không? Ở ca nào?

## Đoạn dán vào prompt P-14

Thay `[dán response]` trong P-14 bằng nội dung các file JSON của **đúng API đang làm** (1 ca thành công + các ca lỗi), kèm phần "Quan sát của tôi" ở trên.
