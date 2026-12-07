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
