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
