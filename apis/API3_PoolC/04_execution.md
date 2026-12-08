# API3 – Thực thi Postman/Newman

- Endpoint: `PUT /api/admin/orders/:id/status`.
- Bộ AI dự thảo: 42 ca trong [bảng Generate](01_generate.md). Chờ người làm bài audit và chọn bộ chạy.
- Collection: [HW06](../../postman/collections/HW06.postman_collection.json), thư mục `API3` cho luồng chính và `API3-Data` cho [CSV](../../postman/data/API3_runner.csv).
- Cấu hình và lệnh: [hướng dẫn chạy](../../postman/data/README.md).
- Kết quả Newman: [reports/newman/API3.html](../../reports/newman/API3.html), JUnit [API3.xml](../../reports/newman/API3.xml).

## Lần chạy 2026-12-07

- Môi trường: như API1. Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API3 --folder API3-Data -d postman/data/API3_runner.csv --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API3.html --reporter-junit-export reports/newman/API3.xml`
- Lần chạy đầu lỗi `await is not defined` như API2; số liệu dưới là lần chạy lại sau khi sửa.

| Requests | Assertions | Pass | Fail |
|---|---|---|---|
| 40 (gồm request dựng fixture) | 12 | 12 | 0 |

- API3-TC-003 (confirmed → shipping) và API3-TC-004 (confirmed → canceled) pass, có đọc lại trạng thái đơn.

## Lần chạy 2026-12-08 · ca P-17, ca sửa G3-9 và EXT

- Thư mục `API3-Extended`, sinh bởi [build_extended.js](../../postman/scripts/build_extended.js). Mỗi ca đăng ký user mới qua `/api/register` nên không ảnh hưởng bộ đếm đăng nhập hay lượt mã của ca khác.
- Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API3-Extended --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API3-extended.html --reporter-junit-export reports/newman/API3-extended.xml`
- Báo cáo: [API3-extended.html](../../reports/newman/API3-extended.html), JUnit [API3-extended.xml](../../reports/newman/API3-extended.xml). SUT `eshop-sut` `85af3ba`, Newman 6.2.3.

| Requests | Assertions | Pass | Fail | Ca PASS | Ca FAIL |
|---|---|---|---|---|---|
| 246 (gồm request dựng fixture) | 78 | 74 | 4 | 29 | 2 |

| TC | Assertion pass | Kết quả | Bug / ứng viên | Ghi chú |
|---|---|---|---|---|
| API3-TC-043 | 3/3 | PASS | — | — |
| API3-TC-044 | 3/3 | PASS | — | — |
| API3-TC-045 | 3/3 | PASS | — | N và N+1 liên tiếp; HTTP 404. |
| API3-TC-046 | 3/3 | PASS | — | — |
| API3-TC-047 | 5/5 | PASS | — | — |
| API3-TC-048 | 3/3 | PASS | — | — |
| API3-TC-049 | 2/2 | PASS | — | — |
| API3-TC-050 | 2/2 | PASS | — | Quan sát: HTTP 500 (BUG-005); đơn giữ pending. |
| API3-TC-006 | 2/2 | PASS | — | — |
| API3-TC-007 | 2/2 | PASS | — | — |
| API3-TC-008 | 2/2 | PASS | — | — |
| API3-TC-009 | 2/2 | PASS | — | — |
| API3-TC-010 | 2/2 | PASS | — | — |
| API3-TC-011 | 2/2 | PASS | — | — |
| API3-TC-012 | 2/2 | PASS | — | — |
| API3-TC-013 | 2/2 | PASS | — | — |
| API3-TC-014 | 2/2 | PASS | — | — |
| API3-TC-015 | 2/2 | PASS | — | — |
| API3-TC-016 | 2/2 | PASS | — | — |
| API3-TC-017 | 2/2 | PASS | — | — |
| API3-TC-018 | 2/2 | PASS | — | — |
| API3-TC-019 | 0/2 | FAIL | BUG-008 | SUT chấp nhận canceled → delivered (200) và đổi trạng thái. |
| API3-EXT-001 | 2/4 | FAIL | BUG-007 | JWT role user đổi được đơn sang confirmed (200). |
| API3-EXT-002 | 4/4 | PASS | — | — |
| API3-EXT-003 | 3/3 | PASS | — | — |
| API3-EXT-005 | 3/3 | PASS | — | — |
| API3-EXT-006 | 4/4 | PASS | — | — |
| API3-EXT-007 | 1/1 | PASS | — | — |
| API3-EXT-008 | 2/2 | PASS | — | — |
| API3-EXT-009 | 2/2 | PASS | — | — |
| API3-EXT-010 | 3/3 | PASS | — | — |

BUG-005…008 được lập issue #5…#8 ngày 2026-12-08 (trước đó ghi là ứng viên CAND-01…04); xem [bug report](../../bugs/bug_report.md).

## Lần chạy 2026-12-08 · ca EXT tự viết

- Thư mục `API3-SelfWritten`, sinh bởi [build_extended.js](../../postman/scripts/build_extended.js); assertion bám cột Kỳ vọng trong [03_extend.md](03_extend.md#ca-ext-tự-viết). Mỗi ca dùng user mới đăng ký.
- Lệnh: `newman run postman/collections/HW06.postman_collection.json -e postman/environments/local.postman_environment.json --folder API3-SelfWritten --env-var studentId=<StudentID> --env-var userPassword=... --env-var adminPassword=... -r cli,htmlextra,junit --reporter-htmlextra-skipSensitiveData --reporter-htmlextra-export reports/newman/API3-selfwritten.html --reporter-junit-export reports/newman/API3-selfwritten.xml`
- Báo cáo: [API3-selfwritten.html](../../reports/newman/API3-selfwritten.html), JUnit [API3-selfwritten.xml](../../reports/newman/API3-selfwritten.xml). SUT `eshop-sut` `85af3ba`, Newman 6.2.3.

| Requests | Assertions | Pass | Fail | Ca PASS | Ca FAIL | Ca BLOCKED |
|---|---|---|---|---|---|---|
| 32 (gồm request dựng fixture) | 10 | 6 | 4 | 2 | 2 | 1 |

| TC | Assertion pass | Kết quả | Bug / ứng viên | Ghi chú |
|---|---|---|---|---|
| API3-EXT-021 | 2/2 | PASS | — | Token sửa `role` thành admin không ký lại: 403 Forbidden, đơn giữ pending. |
| API3-EXT-022 | 1/3 | FAIL | — | Hai request song song đều 200, trạng thái cuối canceled. pending → confirmed → canceled là chuỗi hợp lệ nên hai request chạy tuần tự đều thành công; không chứng minh được race condition. |
| API3-EXT-024 | 0/2 | FAIL | CAND-06 | User hủy được đơn đang shipping: 200 "Order canceled successfully", đơn chuyển canceled. |
| API3-EXT-025 | 3/3 | PASS | — | ord_1 sang confirmed; ord_2 giữ nguyên trạng thái và dữ liệu. |
| API3-EXT-023 | — | BLOCKED | — | SUT không có endpoint dashboard hay doanh thu (FR-13 chưa có API), nên không kiểm được kỳ vọng. |
