# Bug Report

> Mọi bug dưới đây đã tái hiện bằng Newman và/hoặc curl trên `http://localhost:3000` (eshop-sut `85af3ba`) ngày 2026-12-07. Nội dung đầy đủ giống GitHub Issue tương ứng.
> Screenshot GitHub Issue: `screenshots/BUG-00x.png`, danh sách issue: `screenshots/issues_list.png`.

| Bug ID | API | Title | Severity | Requirement | GitHub Issue | AI bắt được? |
|---|---|---|---|---|---|---|
| BUG-001 | API2 | Tính sai discount_amount cho mã percent | Critical | FR-09 (công thức) | [#1](https://github.com/nhantrong0464/HW06-API-Testing/issues/1) | Có |
| BUG-002 | API2 | Từ chối đơn có tổng đúng bằng min_order_amount | Major | FR-09 C3 | [#2](https://github.com/nhantrong0464/HW06-API-Testing/issues/2) | Có |
| BUG-003 | API2 | Không yêu cầu JWT – gọi không token vẫn áp mã | Critical | FR-09 C4, SEC-02 | [#3](https://github.com/nhantrong0464/HW06-API-Testing/issues/3) | Một phần |
| BUG-004 | API1 | Login trả về mật khẩu plaintext trong object user | Critical | FR-19 (suy diễn) | [#4](https://github.com/nhantrong0464/HW06-API-Testing/issues/4) | Có |

---

## BUG-001: Tính sai discount_amount cho mã percent

- GitHub Issue: [#1](https://github.com/nhantrong0464/HW06-API-Testing/issues/1)
- Screenshot: `screenshots/BUG-001.png`

**API / TC:** `POST /api/apply-coupon` – API2-TC-001 (Newman: `API2-TC-001 • kết quả tính` fail)
**Severity / Priority:** Critical / P1 – khách hàng bị tính sai tiền với mọi mã giảm theo phần trăm.
**Requirement violated:** FR-09 – công thức: loại `percent`: `discount_amount = total × discount_value / 100`; `final_amount = total - discount_amount`.

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-07
- Tài khoản: tài khoản mặc định trong SRS (`test@eshop.com`)

### Preconditions
Mã `SAVE10` (percent 10%, ngưỡng 300,000 ₫) đang hoạt động; user chưa dùng mã.

### Steps to reproduce
```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" \
  -d '{"email":"test@eshop.com","password":"Test1234!"}' | jq -r .token)
curl -s -X POST http://localhost:3000/api/apply-coupon   -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>"   -H "Authorization: Bearer $TOKEN"   -d '{"code":"SAVE10","total_amount":400000,"user_id":2}'
```

### Expected
`discount_amount = 40000`, `final_amount = 360000`.

### Actual
```json
{"success":true,"coupon_id":1,"discount_amount":-3600000,"final_amount":4000000,"message":"Áp dụng thành công! Giảm 10%"}
```
Tái hiện 4/4 lần (Newman × 3, curl × 1). Với `total_amount = 500000` kết quả là `-4500000` / `5000000`. Mã loại `fixed` (VIP100, BIGBUY) tính đúng.

### Evidence
Newman report `reports/newman/API2.html` – assertion `expected -3600000 to equal 40000`.

---

## BUG-002: Từ chối đơn có tổng đúng bằng min_order_amount

- GitHub Issue: [#2](https://github.com/nhantrong0464/HW06-API-Testing/issues/2)
- Screenshot: `screenshots/BUG-002.png`

**API / TC:** `POST /api/apply-coupon` – API2-TC-018 (BVA, tổng đơn = ngưỡng)
**Severity / Priority:** Major / P2 – khách đủ điều kiện bị từ chối mã ở đúng giá trị biên.
**Requirement violated:** FR-09 / C3 – "Tổng đơn hàng **>= (lớn hơn hoặc bằng)** `min_order_amount`".

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-07
- Tài khoản: tài khoản mặc định trong SRS (`test@eshop.com`)

### Preconditions
Mã `BIGBUY` (fixed 50,000 ₫, ngưỡng 500,000 ₫) đang hoạt động; user chưa dùng mã.

### Steps to reproduce
```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" \
  -d '{"email":"test@eshop.com","password":"Test1234!"}' | jq -r .token)
curl -s -X POST http://localhost:3000/api/apply-coupon   -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>"   -H "Authorization: Bearer $TOKEN"   -d '{"code":"BIGBUY","total_amount":500000,"user_id":2}'
```

### Expected
2xx, `discount_amount = 50000`, `final_amount = 450000` (500,000 >= 500,000).

### Actual
HTTP 400:
```json
{"error":"Đơn hàng chưa đủ giá trị tối thiểu 500,000 ₫ để áp dụng mã này"}
```
Đối chứng: `total_amount = 600000` → 200, giảm 50,000 ₫ đúng. Hệ thống đang so sánh `>` thay vì `>=`.

### Evidence
Newman report `reports/newman/API2.html` – `API2-TC-018 • HTTP`: `expected 400 to be within 200..299`.

---

## BUG-003: Không yêu cầu JWT – gọi không token vẫn áp mã

- GitHub Issue: [#3](https://github.com/nhantrong0464/HW06-API-Testing/issues/3)
- Screenshot: `screenshots/BUG-003.png`

**API / TC:** `POST /api/apply-coupon` – kiểm tra C4 / SEC-02 (gọi không có Authorization)
**Severity / Priority:** Critical / P1 – API nghiệp vụ không yêu cầu xác thực; người chưa đăng nhập dùng được mã và dò được mã hợp lệ.
**Requirement violated:** FR-09 / C4 – "Người dùng phải có JWT Token hợp lệ"; SEC-02 – "Các API có tính bảo mật phải yêu cầu JWT Token hợp lệ".

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-07
- Tài khoản: tài khoản mặc định trong SRS (`test@eshop.com`)

### Preconditions
Mã `SAVE10` đang hoạt động. Không đăng nhập.

### Steps to reproduce
```bash
curl -s -i -X POST http://localhost:3000/api/apply-coupon   -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>"   -d '{"code":"SAVE10","total_amount":400000}'
```

### Expected
401 Unauthorized, không áp mã.

### Actual
HTTP 200:
```json
{"success":true,"coupon_id":1,"discount_amount":-3600000,"final_amount":4000000,"message":"Áp dụng thành công! Giảm 10%"}
```
Tái hiện 2/2 lần (script capture P-14 ngày 2026-12-04 và curl ngày 2026-12-07). Đối chứng: API admin `PUT /api/admin/orders/:id/status` không token trả 401 đúng.

### Evidence
`ai-audit/inputs/responses/API2_err_no_token.json`.

---

## BUG-004: Login trả về mật khẩu plaintext trong object user

- GitHub Issue: [#4](https://github.com/nhantrong0464/HW06-API-Testing/issues/4)
- Screenshot: `screenshots/BUG-004.png`

**API / TC:** `POST /api/login` – API1-TC-037 (kiểm lộ dữ liệu qua response), chạy dưới dạng assertion `không có trường nhạy cảm trong user` của request API1-TC-001 trong Newman
**Severity / Priority:** Critical / P1 – mật khẩu của người dùng bị trả về client sau mỗi lần đăng nhập.
**Requirement violated:** FR-19 (căn cứ bảo mật suy diễn) – "Admin xem danh sách tất cả người dùng (không lộ mật khẩu)". Yêu cầu này viết cho màn quản trị; bug áp dụng nó cho login theo suy diễn vì response login cũng trả object người dùng.
**Bằng chứng trực tiếp:** response login trả trường `user.password` chứa mật khẩu vừa gửi.
**Ngoài phạm vi bug này:** SEC-01 (không lưu mật khẩu plaintext) cần bằng chứng riêng về cách lưu trữ. SEC-07 chỉ liên hệ với kiểm tra dữ liệu khôi phục; `reset_token: null` chưa chứng minh vi phạm SEC-07.

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-07
- Tài khoản: tài khoản mặc định trong SRS (`test@eshop.com`) (cùng kết quả với `admin@eshop.com`)

### Steps to reproduce
```bash
curl -s -X POST http://localhost:3000/api/login   -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>"   -d '{"email":"test@eshop.com","password":"Test1234!"}' | jq .user
```

### Expected
Response chỉ có `token` và thông tin công khai của `user`; không có trường `password`.

### Actual
HTTP 200; object `user` có trường `password` mà giá trị **trùng khớp nguyên văn** mật khẩu vừa gửi (đã so sánh bằng script cho cả user và admin). Response còn lộ `login_attempts`, `locked_until`, `reset_token`:
```json
{"id":2,"name":"Test User","email":"t***@eshop.com","password":"<chuỗi trùng mật khẩu đăng nhập>","role":"user","login_attempts":2,"locked_until":null,"reset_token":null,"shipping_address":null,"phone":null}
```
Tái hiện 5/5 lần (Newman × 4, capture P-14 × 1).

### Evidence
Newman report `reports/newman/API1.html`; `ai-audit/inputs/responses/API1_ok_login.json` (giá trị đã che).

---

## Ứng viên chưa báo cáo

- `POST /api/login` với JSON hỏng trả 400 kèm trang HTML có stack trace và đường dẫn thư mục máy chủ. SRS không có yêu cầu trực tiếp về việc che stack trace, nên chưa lập bug; cần người làm bài quyết định căn cứ.
