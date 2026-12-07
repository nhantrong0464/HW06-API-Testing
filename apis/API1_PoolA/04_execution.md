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
