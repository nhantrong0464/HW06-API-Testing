# API2 – Thực thi Postman/Newman

- Endpoint: `POST /api/apply-coupon`.
- Bộ AI dự thảo: 40 ca trong [bảng Generate](01_generate.md). Chờ người làm bài audit và chọn bộ chạy.
- Collection: [HW06](../../postman/collections/HW06.postman_collection.json), thư mục `API2` cho luồng chính và `API2-Data` cho [CSV](../../postman/data/API2_runner.csv).
- Cấu hình và lệnh: [hướng dẫn chạy](../../postman/data/README.md).
- Kết quả Newman: [reports/newman/API2.html](../../reports/newman/API2.html), JUnit [API2.xml](../../reports/newman/API2.xml).

## Lần chạy 2026-12-07

- Môi trường: như API1. Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API2 --folder API2-Data -d postman/data/API2_runner.csv --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API2.html --reporter-junit-export reports/newman/API2.xml`
- Lần chạy đầu bị lỗi script `ReferenceError: await is not defined` (top-level `await` trong pre-request, Newman 6 không hỗ trợ). Đã sửa collection (bỏ `await` trước IIFE) và chạy lại; số liệu dưới là lần chạy lại.

| Requests | Assertions | Pass | Fail |
|---|---|---|---|
| 8 | 20 | 14 | 6 |

| TC | Assertion fail | Kết luận |
|---|---|---|
| API2-TC-001 (FR-09 công thức) | `kết quả tính`: `expected -3600000 to equal 40000` – 3 lần | Bug thật → [BUG-001](https://github.com/nhantrong0464/HW06-API-Testing/issues/1) |
| API2-TC-018 (FR-09 C3, BVA) | `HTTP` 400, `schema`, `kết quả tính` | Bug thật → [BUG-002](https://github.com/nhantrong0464/HW06-API-Testing/issues/2) |

- Ngoài Newman: gọi không có Authorization trả 200 và áp mã (curl + capture P-14) → [BUG-003](https://github.com/nhantrong0464/HW06-API-Testing/issues/3).

## Lần chạy 2026-12-08 · ca P-17 và EXT

- Thư mục `API2-Extended`, sinh bởi [build_extended.js](../../postman/scripts/build_extended.js). Mỗi ca đăng ký user mới qua `/api/register` nên không ảnh hưởng bộ đếm đăng nhập hay lượt mã của ca khác.
- Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API2-Extended --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API2-extended.html --reporter-junit-export reports/newman/API2-extended.xml`
- Báo cáo: [API2-extended.html](../../reports/newman/API2-extended.html), JUnit [API2-extended.xml](../../reports/newman/API2-extended.xml). SUT `eshop-sut` `85af3ba`, Newman 6.2.3.

| Requests | Assertions | Pass | Fail | Ca PASS | Ca FAIL | Ca BLOCKED |
|---|---|---|---|---|---|---|
| 66 (gồm request dựng fixture) | 29 | 14 | 15 | 3 | 9 | 1 |

| TC | Assertion pass | Kết quả | Bug / ứng viên | Ghi chú |
|---|---|---|---|---|
| API2-TC-041 | 0/2 | FAIL | BUG-005, BUG-001 | SUT trả 500 HTML (không phải lỗi JSON); đối chứng JSON sai công thức. |
| API2-TC-042 | 0/2 | FAIL | BUG-005, BUG-001 | Như API2-TC-041. |
| API2-TC-043 | 0/2 | FAIL | BUG-005, BUG-001 | Như API2-TC-041. |
| API2-TC-044 | 1/2 | FAIL | BUG-001 | Server bỏ qua `discount_amount`/`discount_value` của client (đạt); số tiền sai do công thức. |
| API2-EXT-001 | 0/3 | FAIL | BUG-001 | Mức giảm âm ở cả hai tổng. |
| API2-EXT-002 | 2/2 | PASS | — | — |
| API2-EXT-003 | 2/3 | FAIL | BUG-001 | A bị chặn đúng; B được áp nhưng số tiền sai. |
| API2-EXT-006 | 3/3 | PASS | — | — |
| API2-EXT-007 | 1/2 | FAIL | BUG-001 | Ba lượt xem trước không tiêu lượt (đạt); số tiền sai. |
| API2-EXT-008 | 2/2 | PASS | — | — |
| API2-EXT-009 | 1/2 | FAIL | BUG-001 | BIGBUY ở 400000 bị từ chối (đạt); SAVE10 sai số tiền. |
| API2-EXT-010 | 2/4 | FAIL | BUG-001, BUG-002 | 300000 bị từ chối 400 (C3 dùng `>`). |
| API2-EXT-005 | — | BLOCKED | — | Không có API tạo hoặc vô hiệu hóa mã (`is_active = 0`); seed không có mã inactive. |

BUG-005…008 được lập issue #5…#8 ngày 2026-12-08 (trước đó ghi là ứng viên CAND-01…04); xem [bug report](../../bugs/bug_report.md).

## Lần chạy 2026-12-08 · ca EXT tự viết

- Thư mục `API2-SelfWritten`, sinh bởi [build_extended.js](../../postman/scripts/build_extended.js); assertion bám cột Kỳ vọng trong [03_extend.md](03_extend.md#ca-ext-tự-viết). Mỗi ca dùng user mới đăng ký.
- Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API2-SelfWritten --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API2-selfwritten.html --reporter-junit-export reports/newman/API2-selfwritten.xml`
- Báo cáo: [API2-selfwritten.html](../../reports/newman/API2-selfwritten.html), JUnit [API2-selfwritten.xml](../../reports/newman/API2-selfwritten.xml). SUT `eshop-sut` `85af3ba`, Newman 6.2.3.

| Requests | Assertions | Pass | Fail | Ca PASS | Ca FAIL |
|---|---|---|---|---|---|
| 24 (gồm request dựng fixture) | 12 | 6 | 6 | 2 | 3 |

| TC | Assertion pass | Kết quả | Bug / ứng viên | Ghi chú |
|---|---|---|---|---|
| API2-EXT-016 | 1/2 | FAIL | BUG-009 | Token A + `user_id` của B: 400 "Bạn đã sử dụng mã này 1 lần". Server dùng `user_id` trong body thay vì người dùng trong token. |
| API2-EXT-017 | 2/2 | PASS | — | 400 "Đơn hàng chưa đủ giá trị tối thiểu…": SUT báo lỗi ngưỡng trước lỗi hết hạn. FR-09 không quy định thứ tự ưu tiên. |
| API2-EXT-018 | 1/2 | FAIL | — | Mã fixed 50000 trên đơn 30000: 200, `final_amount` -20000. Công thức FR-09 (`final = total - discount`) không quy định chặn ở 0 nên chưa coi là bug. |
| API2-EXT-019 | 2/2 | PASS | — | BIGBUY với tổng 9007199254739991: giảm 50000, còn 9007199254689991, chính xác. |
| API2-EXT-020 | 0/4 | FAIL | BUG-003 | Token sai chữ ký và token có `exp` quá khứ (không ký lại được) đều được áp mã (200). |
