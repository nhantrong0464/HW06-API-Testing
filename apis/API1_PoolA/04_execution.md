# API1 – Thực thi Postman/Newman

- Endpoint: `POST /api/login`.
- Bộ AI dự thảo: 40 ca trong [bảng Generate](01_generate.md). Chờ người làm bài audit và chọn bộ chạy.
- Collection: [HW06](../../postman/collections/HW06.postman_collection.json), thư mục `API1` cho luồng chính và `API1-Data` cho [CSV](../../postman/data/API1_runner.csv).
- Cấu hình và lệnh: [hướng dẫn chạy](../../postman/data/README.md).
- Kết quả Newman: [reports/newman/API1.html](../../reports/newman/API1.html), JUnit [API1.xml](../../reports/newman/API1.xml).

## Lần chạy 2026-12-07

- Môi trường: `http://localhost:3000`, eshop-sut commit `85af3ba`, Node v22.23.2, Newman 6.2.3.
- Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API1 --folder API1-Data -d postman/data/API1_runner.csv --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API1.html --reporter-junit-export reports/newman/API1.xml`
- Phạm vi: 1 request luồng chính (API1-TC-001, gồm assertion của API1-TC-037/039/040) × 2 iteration + folder Data (user, admin).

| Requests | Assertions | Pass | Fail |
|---|---|---|---|
| 4 | 20 | 16 | 4 |

| TC | Assertion fail | Kết luận |
|---|---|---|
| API1-TC-037 (SEC-01) | `không có trường nhạy cảm trong user` – cả 4 lần | Bug thật, đã xác minh bằng curl → [BUG-004](https://github.com/nhantrong0464/HW06-API-Testing/issues/4) |

- Chưa chạy: 37 TC còn lại của bộ AI (collection mới có 1 request luồng chính; chờ audit để chọn bộ chạy).

## Lần chạy 2026-12-08 · ca P-17 và EXT

- Thư mục `API1-Extended`, sinh bởi [build_extended.js](../../postman/scripts/build_extended.js). Mỗi ca đăng ký user mới qua `/api/register` nên không ảnh hưởng bộ đếm đăng nhập hay lượt mã của ca khác.
- Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API1-Extended --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API1-extended.html --reporter-junit-export reports/newman/API1-extended.xml`
- Báo cáo: [API1-extended.html](../../reports/newman/API1-extended.html), JUnit [API1-extended.xml](../../reports/newman/API1-extended.xml). SUT `eshop-sut` `85af3ba`, Newman 6.2.3.

| Requests | Assertions | Pass | Fail | Ca PASS | Ca FAIL |
|---|---|---|---|---|---|
| 59 (gồm request dựng fixture) | 27 | 21 | 6 | 6 | 4 |

| TC | Assertion pass | Kết quả | Bug / ứng viên | Ghi chú |
|---|---|---|---|---|
| API1-TC-041 | 2/2 | PASS | — | Quan sát: HTTP 500 `text/html` kèm stack trace (BUG-005). Không cấp JWT; đối chứng JSON cấp JWT. |
| API1-TC-042 | 3/5 | FAIL | BUG-005 | 400 `text/html` kèm stack trace và đường dẫn máy chủ. |
| API1-EXT-003 | 1/2 | FAIL | BUG-006 | A bị khóa (403) sau 2 lần sai; FR-02 chỉ khóa từ lần sai thứ 3. |
| API1-EXT-004 | 2/3 | FAIL | BUG-006 | Lượt đúng sau 3 lần sai bị từ chối (đạt), nhưng tài khoản đối chứng chỉ sai 2 lần cũng bị khóa 403. |
| API1-EXT-005 | 2/4 | FAIL | BUG-004 | Cả user và admin đều nhận `password`, `reset_token` trong `user`. |
| API1-EXT-006 | 2/2 | PASS | — | — |
| API1-EXT-007 | 3/3 | PASS | BUG-006 | Lượt sai thứ ba, gửi 31 s sau lượt hai, đã nhận 403: khóa kéo dài hơn 30 giây. |
| API1-EXT-008 | 2/2 | PASS | — | — |
| API1-EXT-009 | 2/2 | PASS | — | — |
| API1-EXT-010 | 2/2 | PASS | — | — |

BUG-005…008 được lập issue #5…#8 ngày 2026-12-08 (trước đó ghi là ứng viên CAND-01…04); xem [bug report](../../bugs/bug_report.md).

## Lần chạy 2026-12-08 · ca EXT tự viết

- Thư mục `API1-SelfWritten`, sinh bởi [build_extended.js](../../postman/scripts/build_extended.js); assertion bám cột Kỳ vọng trong [03_extend.md](03_extend.md#ca-ext-tự-viết). Mỗi ca dùng user mới đăng ký.
- Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API1-SelfWritten --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API1-selfwritten.html --reporter-junit-export reports/newman/API1-selfwritten.xml`
- Báo cáo: [API1-selfwritten.html](../../reports/newman/API1-selfwritten.html), JUnit [API1-selfwritten.xml](../../reports/newman/API1-selfwritten.xml). SUT `eshop-sut` `85af3ba`, Newman 6.2.3. Thư mục API1 chạy sau cùng vì API1-EXT-013 khóa admin seed 180 giây.

| Requests | Assertions | Pass | Fail | Ca PASS | Ca FAIL |
|---|---|---|---|---|---|
| 30 (gồm request dựng fixture) | 18 | 17 | 1 | 4 | 1 |

| TC | Assertion pass | Kết quả | Bug / ứng viên | Ghi chú |
|---|---|---|---|---|
| API1-EXT-011 | 3/3 | PASS | — | Cả hai trả 401 `{"error":"Invalid email or password"}`, không có token. |
| API1-EXT-012 | 6/6 | PASS | — | SQLi ở email và mật khẩu đều trả 401, không token, không lộ lỗi CSDL. |
| API1-EXT-013 | 3/3 | PASS | — | Admin sau 3 lượt sai nhận 403 "Tài khoản đã bị khóa…", giống user thường đang khóa. |
| API1-EXT-014 | 3/3 | PASS | — | Khóa + mật khẩu đúng và khóa + sai đều 403 cùng thông điệp. |
| API1-EXT-015 | 2/3 | FAIL | — | Hai lần login trong cùng một giây trả token trùng nhau (JWT chỉ có `iat` theo giây); token_1 dùng được với `/api/users/me` (200). SRS không quy định token phải khác nhau nên chưa coi là bug. |
