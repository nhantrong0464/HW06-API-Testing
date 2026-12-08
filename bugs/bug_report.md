# Bug Report

> Mọi bug dưới đây đã tái hiện bằng Newman và/hoặc curl trên `http://localhost:3000` (eshop-sut `85af3ba`) ngày 2026-12-07 (BUG-001…004) và 2026-12-08 (BUG-005…010). Các liên kết dẫn đến GitHub Issue tương ứng.
> Screenshot GitHub Issue: `screenshots/BUG-00x.png`, danh sách issue: `screenshots/issues_list.png`.

| Bug ID | API | Title | Severity | Requirement | GitHub Issue | AI bắt được? |
|---|---|---|---|---|---|---|
| BUG-001 | API2 | Tính sai discount_amount cho mã percent | Critical | FR-09 (công thức) | [#1](https://github.com/nhantrong0464/HW06-API-Testing/issues/1) | Có |
| BUG-002 | API2 | Từ chối đơn có tổng đúng bằng min_order_amount | Major | FR-09 C3 | [#2](https://github.com/nhantrong0464/HW06-API-Testing/issues/2) | Có |
| BUG-003 | API2 | Không yêu cầu JWT – gọi không token vẫn áp mã | Critical | FR-09 C4, SEC-02 | [#3](https://github.com/nhantrong0464/HW06-API-Testing/issues/3) | Một phần |
| BUG-004 | API1 | Login trả về mật khẩu plaintext trong object user | Critical | FR-19 (suy diễn) | [#4](https://github.com/nhantrong0464/HW06-API-Testing/issues/4) | Có |
| BUG-005 | API1, API2, API3 | Body không parse được trả HTML kèm stack trace và đường dẫn máy chủ | Major | CWE-209 (phân loại). FR-02 (suy diễn cho login) | [#5](https://github.com/nhantrong0464/HW06-API-Testing/issues/5) | Có, qua P-17. API3 là quan sát kèm theo |
| BUG-006 | API1 | Khóa tài khoản sau 2 lần sai và khóa quá 30 giây | Major | FR-02 | [#6](https://github.com/nhantrong0464/HW06-API-Testing/issues/6) | Có, qua EXT có AI hỗ trợ |
| BUG-007 | API3 | JWT role user đổi được trạng thái đơn qua API admin | Critical | SEC-03, FR-12, FR-18 | [#7](https://github.com/nhantrong0464/HW06-API-Testing/issues/7) | Có, qua EXT có AI hỗ trợ |
| BUG-008 | API3 | Admin chuyển được đơn canceled sang delivered | Major | FR-10, FR-18 | [#8](https://github.com/nhantrong0464/HW06-API-Testing/issues/8) | Có, qua TC AI sau khi sửa thành ca HTTP |
| BUG-009 | API2 | apply-coupon xét lượt dùng mã theo user_id trong body, không theo token | Major | FR-09 C5, SEC-02 | [#9](https://github.com/nhantrong0464/HW06-API-Testing/issues/9) | Không |
| BUG-010 | API3 (endpoint hủy của user) | User hủy được đơn đang shipping qua endpoint hủy | Major | FR-10 | [#10](https://github.com/nhantrong0464/HW06-API-Testing/issues/10) | Không |

Ở BUG-005–008, cột “AI bắt được?” ghi nguồn của ca có bằng chứng phát hiện, gồm ca AI bổ sung, ca AI đã sửa và ca EXT có AI hỗ trợ. Bộ AI gốc được đánh giá riêng.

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

## BUG-005: Body không parse được trả HTML kèm stack trace và đường dẫn máy chủ

- GitHub Issue: [#5](https://github.com/nhantrong0464/HW06-API-Testing/issues/5)
- Screenshot: `screenshots/BUG-005.png`
- Trước khi lập issue ghi là ứng viên CAND-01.

**API / TC:** `POST /api/login`, `POST /api/apply-coupon`, `PUT /api/admin/orders/:id/status` – API1-TC-041, API1-TC-042, API2-TC-041…043, API3-TC-050 (thư mục Newman `API*-Extended`)
**Severity / Priority:** Major / P2. Response lỗi tiết lộ stack trace, tên tệp và đường dẫn nội bộ trên cả ba API kiểm thử.
**Căn cứ:** CWE-209 phân loại việc lộ thông tin nội bộ trong thông báo lỗi. FR-02 hỗ trợ kỳ vọng trả lỗi an toàn ở login theo suy diễn. SRS chưa quy định trực tiếp cách che stack trace ở tầng parse body cho cả ba API. FR-10 mô tả lỗi chuyển trạng thái đơn. [MITRE CWE-209](https://cwe.mitre.org/data/definitions/209.html)

**Nguồn phát hiện:** API1-TC-042 và API2-TC-041…043 ghi lỗi trong lần chạy mở rộng. API1-TC-041 và API3-TC-050 ghi thêm quan sát, dù assertion nghiệp vụ của hai ca này pass.

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-08
- Tài khoản: user mới đăng ký qua `/api/register` cho mỗi ca

### Steps to reproduce
```bash
# 1. JSON hỏng
curl -s -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" -d '{"email":'
# 2. Content-Type text/plain với body JSON hợp lệ (tương tự khi thiếu Content-Type)
curl -s -i -X POST http://localhost:3000/api/login -H "Content-Type: text/plain" -H "X-Student-Id: <StudentID>" -d '{"email":"<email>","password":"<mật khẩu>"}'
curl -s -i -X POST http://localhost:3000/api/apply-coupon -H "Content-Type: text/plain" -H "X-Student-Id: <StudentID>" -d '{"code":"SAVE10","total_amount":400000}'
```

### Expected
Lỗi 400 hoặc 415 dạng JSON có thông báo ngắn, ví dụ `{"error":"Invalid request body"}`, không có stack trace hay đường dẫn máy chủ.

### Actual
| Request | HTTP | Content-Type | Nội dung đầu body |
|---|---|---|---|
| login, JSON hỏng | 400 | `text/html` | `SyntaxError: Unexpected end of JSON input at JSON.parse … at parse (<thư mục SUT>\backend\node_modules\body-parser\lib\types\json.js:72:19)` |
| login, `text/plain` | 500 | `text/html` | `TypeError: Cannot destructure property 'email' of 'req.body' as it is undefined. at <thư mục SUT>\backend\server.js:33:11` |
| login, không Content-Type | 500 | `text/html` | như dòng trên |
| apply-coupon, `text/plain` | 500 | `text/html` | `TypeError: Cannot destructure property 'code' of 'req.body' as it is undefined. at <thư mục SUT>\backend\server.js:364:11` |

Đường dẫn tuyệt đối trong response đã thay bằng `<thư mục SUT>`. Tái hiện bằng Newman (6 ca) và script curl ngày 2026-12-08. API3 (`PUT /api/admin/orders/:id/status`) với body `text/plain` cũng trả 500 (API3-TC-050), đơn giữ nguyên trạng thái.

### Evidence
Newman report `reports/newman/API1-extended.html`, `API2-extended.html`, `API3-extended.html`; `ai-audit/inputs/P-14_responses.md` (JSON hỏng, P-14).

---

## BUG-006: Khóa tài khoản sau 2 lần sai và khóa quá 30 giây

- GitHub Issue: [#6](https://github.com/nhantrong0464/HW06-API-Testing/issues/6)
- Screenshot: `screenshots/BUG-006.png`
- Trước khi lập issue ghi là ứng viên CAND-02.

**API / TC:** `POST /api/login` – API1-EXT-003, API1-EXT-004 (tài khoản đối chứng), API1-EXT-007 (thư mục Newman `API1-Extended`)
**Severity / Priority:** Major / P2 – người dùng bị khóa sớm hơn đặc tả (sau 2 lần sai thay vì 3) và bị khóa lâu hơn 30 giây.
**Requirement violated:** FR-02 – "Sau mỗi lần đăng nhập sai, hệ thống tăng bộ đếm lên **đúng 1 đơn vị**. Nếu đăng nhập sai từ **3 lần trở lên** liên tiếp, tài khoản bị tạm khóa **30 giây**".

**Nguồn phát hiện:** API1-EXT-003 và bước đối chứng trong API1-EXT-004 ghi nhận khóa sau hai lần sai. API1-EXT-007 bổ sung quan sát về thời gian. Các ca này có AI hỗ trợ.

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-08
- Tài khoản: user mới đăng ký qua `/api/register`, chưa có lần đăng nhập sai nào

### Steps to reproduce
```bash
for p in 'sai-1' 'sai-2' '<mật khẩu đúng>'; do
  curl -s -w ' HTTP %{http_code}\n' -X POST http://localhost:3000/api/login \
    -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" \
    -d "{\"email\":\"<email user mới>\",\"password\":\"$p\"}"
done
```

### Expected
Hai lần sai đầu trả 401. Lần thứ ba dùng mật khẩu đúng trả 200 kèm JWT, vì mới sai 2 lần. Tài khoản chỉ bị khóa từ lần sai thứ 3 và mở lại sau 30 giây.

### Actual
```
sai-1 → 401 {"error":"Invalid email or password"}
sai-2 → 401 {"error":"Invalid email or password"}
đúng  → 403 {"error":"Tài khoản đã bị khóa. Vui lòng thử lại sau."}
```
API1-EXT-007: lượt sai thứ ba gửi 31 giây sau lượt thứ hai vẫn nhận 403, nên trạng thái khóa kéo dài quá 30 giây. Quan sát mã nguồn SUT phù hợp với hiện tượng: mỗi lần sai cộng 2 vào `login_attempts` và đặt `locked_until` 180 giây.
Tái hiện bằng Newman (3 ca) và script curl ngày 2026-12-08.

### Evidence
Newman report `reports/newman/API1-extended.html`; `apis/API1_PoolA/04_execution.md` (mục Lần chạy 2026-12-08).

---

## BUG-007: JWT role user đổi được trạng thái đơn qua API admin

- GitHub Issue: [#7](https://github.com/nhantrong0464/HW06-API-Testing/issues/7)
- Screenshot: `screenshots/BUG-007.png`
- Trước khi lập issue ghi là ứng viên CAND-03.

**API / TC:** `PUT /api/admin/orders/:id/status` – API3-EXT-001 (thư mục Newman `API3-Extended`)
**Severity / Priority:** Critical / P1. Tài khoản thử có role `user` đã thực hiện được thao tác đổi trạng thái dành cho admin. Trạng thái đơn đã đổi theo bằng chứng thực thi.
**Requirement violated:** SEC-03 – "API Admin phải kiểm tra `role = 'admin'` trong Token, không chỉ kiểm tra sự tồn tại của Token"; FR-12 – mọi API `/api/admin/*` yêu cầu `role = 'admin'`; FR-18 – chỉ Admin chuyển trạng thái đơn.

**Nguồn phát hiện:** API3-EXT-001 có AI hỗ trợ. Mẫu P-14 cũ dùng thao tác giữ nguyên trạng thái nên chưa cô lập được điều kiện phân quyền.

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-08
- Tài khoản: user mới đăng ký qua `/api/register` (role `user`)

### Preconditions
User role `user` đã đăng nhập và có một đơn `pending` (tạo qua `POST /api/checkout`).

### Steps to reproduce
```bash
curl -s -i -X PUT http://localhost:3000/api/admin/orders/<orderId>/status \
  -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" \
  -H "Authorization: Bearer <JWT role user>" -d '{"status":"confirmed"}'
```
Sau đó đọc trạng thái đơn bằng `GET /api/admin/orders` với token admin.

### Expected
403 Forbidden, trạng thái đơn giữ `pending`.

### Actual
HTTP 200:
```json
{"message":"Order status updated"}
```
Trạng thái đơn đổi từ `pending` sang `confirmed`. Tái hiện bằng Newman (API3-EXT-001) và script curl ngày 2026-12-08. Ca gốc dùng token user chỉ thử cạnh không đổi trạng thái nên không phát hiện lỗi này.

### Evidence
Newman report `reports/newman/API3-extended.html`; `apis/API3_PoolC/04_execution.md` (mục Lần chạy 2026-12-08).

---

## BUG-008: Admin chuyển được đơn canceled sang delivered

- GitHub Issue: [#8](https://github.com/nhantrong0464/HW06-API-Testing/issues/8)
- Screenshot: `screenshots/BUG-008.png`
- Trước khi lập issue ghi là ứng viên CAND-04.

**API / TC:** `PUT /api/admin/orders/:id/status` – API3-TC-019 (chạy HTTP theo bản sửa G3-9, thư mục Newman `API3-Extended`)
**Severity / Priority:** Major / P2. Bằng chứng xác nhận đơn đã hủy bị chuyển sang đã giao. Báo cáo doanh thu có thể bị ảnh hưởng vì FR-13 dùng trạng thái `delivered` để tính doanh thu.
**Requirement violated:** FR-10 – "Trạng thái `delivered` và `canceled` là **trạng thái kết thúc** — không được phép chuyển sang bất kỳ trạng thái nào khác. Mọi chuyển đổi không hợp lệ phải trả về lỗi với thông báo phù hợp"; FR-18 – Admin chuyển trạng thái theo đúng State Machine ở FR-10.

**Nguồn phát hiện:** API3-TC-019 do AI đề xuất, được sửa thành ca thực thi HTTP theo G3-9 và thất bại trong lần chạy mở rộng.

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-08
- Tài khoản: `admin@eshop.com` (tài khoản mặc định trong SRS); user mới đăng ký để tạo đơn

### Preconditions
Một đơn đã ở trạng thái `canceled` (tạo qua `POST /api/checkout`, rồi admin chuyển sang `canceled`).

### Steps to reproduce
```bash
curl -s -i -X PUT http://localhost:3000/api/admin/orders/<orderId>/status \
  -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" \
  -H "Authorization: Bearer <JWT admin>" -d '{"status":"delivered"}'
```

### Expected
400 với thông báo chuyển đổi không hợp lệ; đơn giữ `canceled`.

### Actual
HTTP 200:
```json
{"message":"Order status updated"}
```
`GET /api/admin/orders` cho thấy đơn chuyển từ `canceled` sang `delivered`. Tái hiện bằng Newman (API3-TC-019) và script curl ngày 2026-12-08. Đối chứng: 7 cạnh cấm còn lại từ `delivered` và `canceled` (API3-TC-012…018) đều bị từ chối và đơn giữ nguyên trạng thái.

### Evidence
Newman report `reports/newman/API3-extended.html`; `apis/API3_PoolC/04_execution.md` (mục Lần chạy 2026-12-08).

---

## BUG-009: apply-coupon xét lượt dùng mã theo user_id trong body, không theo token

- GitHub Issue: [#9](https://github.com/nhantrong0464/HW06-API-Testing/issues/9)
- Screenshot: `screenshots/BUG-009.png`
- Trước khi lập issue ghi là ứng viên CAND-05; phát hiện bởi ca EXT tự viết.

**API / TC:** `POST /api/apply-coupon` – API2-EXT-016 (ca EXT tự viết, thư mục Newman `API2-SelfWritten`)
**Severity / Priority:** Major / P2 – server xét lượt dùng mã theo `user_id` client gửi lên, không theo người dùng trong token. Người dùng có thể dò trạng thái dùng mã của người khác, hoặc né giới hạn lượt của mình bằng `user_id` khác hay bỏ trống `user_id`.
**Requirement violated:** FR-09 C5 – "Số lần đã dùng mã này của user < `max_uses_per_user`" (lượt tính theo người dùng đang đăng nhập); SEC-02 – "Các API có tính bảo mật phải yêu cầu JWT Token hợp lệ".

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-08
- Tài khoản: hai user mới đăng ký qua `/api/register` (A và B)

### Preconditions
User A chưa dùng `SAVE10`. User B đã dùng hết lượt `SAVE10` (apply-coupon → checkout → `POST /api/coupon-usage`).

### Steps to reproduce
```bash
curl -s -i -X POST http://localhost:3000/api/apply-coupon \
  -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" \
  -H "Authorization: Bearer <JWT của user A>" \
  -d '{"code":"SAVE10","total_amount":400000,"user_id":<id của user B>}'
```

### Expected
Server xét lượt theo user A (người sở hữu token): áp mã cho A, hoặc từ chối thao tác hộ người khác bằng 400/403. Kết quả không phản ánh trạng thái dùng mã của B.

### Actual
HTTP 400:
```json
{"error":"Bạn đã sử dụng mã này 1 lần (đã đạt giới hạn)"}
```
Đây là trạng thái hết lượt của B. Đối chứng: cùng token A với `user_id` của A trả 200 và áp mã (số tiền sai do #1). Mã nguồn SUT phù hợp với hiện tượng: `user_id` lấy từ `req.body`, và lượt chỉ được kiểm khi body có `user_id`.
Tái hiện bằng Newman (API2-EXT-016) và script ngày 2026-12-08.

### Evidence
Newman report `reports/newman/API2-selfwritten.html`; `apis/API2_PoolB/04_execution.md` (mục Lần chạy 2026-12-08 · ca EXT tự viết). Liên quan #3 (apply-coupon không yêu cầu JWT).

---

## BUG-010: User hủy được đơn đang shipping qua endpoint hủy

- GitHub Issue: [#10](https://github.com/nhantrong0464/HW06-API-Testing/issues/10)
- Screenshot: `screenshots/BUG-010.png`
- Trước khi lập issue ghi là ứng viên CAND-06; phát hiện bởi ca EXT tự viết.

**API / TC:** `PUT /api/orders/:id/cancel` (endpoint hủy của user) – API3-EXT-024 (ca EXT tự viết, thư mục Newman `API3-SelfWritten`)
**Severity / Priority:** Major / P2 – user hủy được đơn đã giao cho vận chuyển, làm sai luồng trạng thái đơn hàng.
**Requirement violated:** FR-10 – "Khi đơn hàng đã ở trạng thái `shipping`, **User không được phép tự hủy** — chỉ Admin mới có thể thao tác. Mọi chuyển đổi không hợp lệ phải trả về lỗi với thông báo phù hợp."

### Environment
- SUT: `eshop-sut` commit `85af3ba`, backend `http://localhost:3000` (DB seed lại khi khởi động)
- Node v22.23.2, Newman 6.2.3, ngày chạy 2026-12-08
- Tài khoản: user mới đăng ký để tạo đơn; `admin@eshop.com` (tài khoản mặc định trong SRS) để chuyển đơn sang `shipping`

### Preconditions
Đơn của user đã được admin chuyển `pending` → `confirmed` → `shipping`.

### Steps to reproduce
```bash
curl -s -i -X PUT http://localhost:3000/api/orders/<orderId>/cancel \
  -H "Content-Type: application/json" -H "X-Student-Id: <StudentID>" \
  -H "Authorization: Bearer <JWT của user sở hữu đơn>" -d '{}'
```
Sau đó đọc trạng thái đơn bằng `GET /api/admin/orders` với token admin.

### Expected
400 hoặc 403 với thông báo không được hủy; đơn giữ `shipping`.

### Actual
HTTP 200:
```json
{"message":"Order canceled successfully"}
```
Trạng thái đơn đổi từ `shipping` sang `canceled`. Mã nguồn SUT chỉ chặn hủy khi đơn đã `delivered` hoặc `canceled`.
Tái hiện bằng Newman (API3-EXT-024) và script ngày 2026-12-08. Đối chứng: API3-EXT-010 cho thấy user hủy đơn `confirmed` thành công, đúng FR-10.

### Evidence
Newman report `reports/newman/API3-selfwritten.html`; `apis/API3_PoolC/04_execution.md` (mục Lần chạy 2026-12-08 · ca EXT tự viết).
