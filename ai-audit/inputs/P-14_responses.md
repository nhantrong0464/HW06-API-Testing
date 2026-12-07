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
| API1 `POST /api/login` | Thành công | email + mật khẩu đúng | `responses/API1_ok_login.json` | 200 | `application/json; charset=utf-8` | [x] |
| API1 | Sai mật khẩu (1 lần) | mật khẩu sai | `responses/API1_err_wrong_password.json` | 401 | `application/json; charset=utf-8` | [x] |
| API1 | Thiếu email | body chỉ có password | `responses/API1_err_missing_email.json` | 401 | `application/json; charset=utf-8` | [x] |
| API1 | JSON hỏng | body `{"email":` | `responses/API1_err_malformed_json.json` | 400 | `text/html; charset=utf-8` | [x] |
| API2 `POST /api/apply-coupon` | Thành công | mã hợp lệ, tổng đủ ngưỡng | `responses/API2_ok_apply.json` | 200 | `application/json; charset=utf-8` | [x] |
| API2 | Mã không tồn tại | mã ngẫu nhiên | `responses/API2_err_code_not_found.json` | 404 | `application/json; charset=utf-8` | [x] |
| API2 | Thiếu token | bỏ Authorization | `responses/API2_err_no_token.json` | 200 | `application/json; charset=utf-8` | [x] |
| API3 `PUT /api/admin/orders/:id/status` | Thành công | admin, cạnh hợp lệ | `responses/API3_ok_update.json` | 200 | `application/json; charset=utf-8` | [x] |
| API3 | status ngoài enum | `not_a_status` | `responses/API3_err_bad_status.json` | 400 | `application/json; charset=utf-8` | [x] |
| API3 | Đơn không tồn tại | id 999999999 | `responses/API3_err_order_not_found.json` | 404 | `application/json; charset=utf-8` | [x] |
| API3 | Thiếu token | bỏ Authorization | `responses/API3_err_no_token.json` | 401 | `application/json; charset=utf-8` | [x] |
| API3 | Token user | role user gọi API admin | `responses/API3_err_user_role.json` | 400 | `application/json; charset=utf-8` | [x] |

## Quan sát từ 12 response đã lưu

| API | Thành công so với tài liệu | Lỗi đã quan sát | Hệ quả cho kiểm thử |
|---|---|---|---|
| API1 · FR-02, SEC-01 | 200 JSON có `token` kiểu chuỗi và `user` kiểu object như đặc tả. Có thêm `message` và dữ liệu nội bộ trong `user`, gồm `login_attempts`, `locked_until`, `reset_token` và `password`. | Sai mật khẩu và thiếu email đều 401 JSON, ví dụ `{"error":"Invalid email or password"}`. JSON hỏng trả 400 HTML có stack trace và đường dẫn nội bộ. | Giữ assertion phát hiện trường mật khẩu và dữ liệu reset trong user. Tách ca lỗi parser khỏi schema lỗi JSON. Giá trị nhạy cảm đã che trong capture nên chỉ kết luận về sự hiện diện của trường ở đây. |
| API2 · FR-09, SEC-02 | 200 JSON có cả hai trường tiền kiểu số. Có thêm `success`, `coupon_id` và `message`. Với SAVE10 và 500.000, FR-09 yêu cầu giảm 50.000, còn 450.000. Capture ghi −4.500.000 và 5.000.000. | Mã không tồn tại trả 404 JSON với trường `error`. Ca thiếu JWT lại trả 200 cùng dạng body thành công. | Đánh giá kiểu dữ liệu và công thức riêng. Giữ kỳ vọng từ chối theo C4, ghi 200 vào kết quả thực tế. |
| API3 · FR-10, FR-18, SEC-02/03 | 200 JSON `{"message":"Order status updated"}`. Đặc tả endpoint chưa định nghĩa body thành công. | Ngoài enum và user token trả 400 JSON, thiếu JWT 401, đơn không tồn tại 404. Các body lỗi đều có `error` kiểu chuỗi. | Ca user token dùng đơn đã confirmed và yêu cầu confirmed lần nữa. Kết quả 400 về chuyển trạng thái chưa chứng minh guard role hoạt động. Muốn kiểm quyền cần đơn có cạnh hợp lệ và đọc lại trạng thái sau thao tác. |

Các field bắt buộc được mô tả cho response thành công của API1 và API2 đều xuất hiện trong mẫu. Mẫu lỗi JSON có `error` thay vì `message`. Chỉ áp dụng schema quan sát được cho các nhóm response có mẫu, không suy rộng thành hợp đồng lỗi chung. Không thấy OTP trong 12 mẫu. Cột kiểm tra che xác nhận giá trị token/mật khẩu đã được thay thế, còn stack trace là bằng chứng của ca lỗi parser.

Nguồn đối chiếu: [đặc tả API](../../docs/spec/api_specification.md) và [SRS](../../docs/spec/SRS_eshop_README.md).
