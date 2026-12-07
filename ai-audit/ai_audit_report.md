# AI Audit Report

**Declaration:** I use AI tools for the following tasks.

## Công cụ đã dùng
| Tool | Phiên bản/model | Mục đích |
|---|---|---|
| OpenAI Codex | GPT-6 | Phân tích spec, thiết kế test case, Postman và GitHub Actions. |
| Postman + Newman | | Thực thi |

## Nhật ký tương tác
| # | Tool | Date & time | Bước HW | Prompt | AI output (tóm tắt / link log) | Tôi đã dùng / sửa |
|---|---|---|---|---|---|---|
| 1 | OpenAI Codex | 2026-12-03 22:49:23 +07:00 (Asia/Saigon) | P-00 | [Nguyên văn](logs/P-00.md#prompt) | Đối chiếu đặc tả 30 thao tác API với SRS. [Xem log](logs/P-00.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 2 | OpenAI Codex | 2026-12-03 22:49:23 +07:00 (Asia/Saigon) | P-01 | [Nguyên văn](logs/P-01.md#prompt) | Chấm điểm hai ứng viên cho mỗi Pool A, B và C. [Xem log](logs/P-01.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 3 | OpenAI Codex | 2026-12-03 22:52:03 +07:00 (Asia/Saigon) | P-02 | [Nguyên văn](logs/P-02.md#prompt) | Tạo OpenAPI 3.0.3 và ghi kết quả rà soát từng endpoint. [Xem log](logs/P-02.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 4 | OpenAI Codex | 2026-12-03 23:00:29 +07:00 (Asia/Saigon) | API1 P-10 | [Nguyên văn](logs/API1_P-10.md#prompt) | Phân tích đầu vào và tiền điều kiện của POST /api/login. [Xem log](logs/API1_P-10.md#ai-output) | Dùng bảng P-10 hiện tại theo yêu cầu tiếp tục. |
| 5 | OpenAI Codex | 2026-12-03 23:03:14 +07:00 (Asia/Saigon) | API1 P-11 | [Nguyên văn](logs/API1_P-11.md#prompt) | Phân hoạch miền, rà soát biên và ghi giả định cho POST /api/login. [Xem log](logs/API1_P-11.md#ai-output) | Dùng bảng P-11 hiện tại theo yêu cầu tiếp tục. |
| 6 | OpenAI Codex | 2026-12-03 23:06:02 +07:00 (Asia/Saigon) | API1 P-12 | [Nguyên văn](logs/API1_P-12.md#prompt) | Mô hình hóa FR-02, ca 0-switch, chuỗi 1-switch, chuyển sai và biên. [Xem log](logs/API1_P-12.md#ai-output) | Dùng bảng P-12 hiện tại theo yêu cầu chạy hết. |
| 7 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API1 P-13 | [Nguyên văn](logs/API1_P-13.md#prompt) | Security [Xem log](logs/API1_P-13.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 8 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API1 P-14 | [Nguyên văn](logs/API1_P-14.md#prompt) | Schema [Xem log](logs/API1_P-14.md#ai-output) | Schema theo tài liệu; chờ response thật. |
| 9 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API1 P-15 | [Nguyên văn](logs/API1_P-15.md#prompt) | Bảng test case AI [Xem log](logs/API1_P-15.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 10 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API1 P-16 | [Nguyên văn](logs/API1_P-16.md#prompt) | Ma trận truy vết [Xem log](logs/API1_P-16.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 11 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API1 P-17 | [Nguyên văn](logs/API1_P-17.md#prompt) | Bổ sung có xác nhận [Xem log](logs/API1_P-17.md#ai-output) | Chờ xác nhận hạng mục. |
| 12 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-10 | [Nguyên văn](logs/API2_P-10.md#prompt) | Phân tích tham số [Xem log](logs/API2_P-10.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 13 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-11 | [Nguyên văn](logs/API2_P-11.md#prompt) | EP/BVA [Xem log](logs/API2_P-11.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 14 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-12 | [Nguyên văn](logs/API2_P-12.md#prompt) | State transition [Xem log](logs/API2_P-12.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 15 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-13 | [Nguyên văn](logs/API2_P-13.md#prompt) | Security [Xem log](logs/API2_P-13.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 16 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-14 | [Nguyên văn](logs/API2_P-14.md#prompt) | Schema [Xem log](logs/API2_P-14.md#ai-output) | Schema theo tài liệu; chờ response thật. |
| 17 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-15 | [Nguyên văn](logs/API2_P-15.md#prompt) | Bảng test case AI [Xem log](logs/API2_P-15.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 18 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-16 | [Nguyên văn](logs/API2_P-16.md#prompt) | Ma trận truy vết [Xem log](logs/API2_P-16.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 19 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API2 P-17 | [Nguyên văn](logs/API2_P-17.md#prompt) | Bổ sung có xác nhận [Xem log](logs/API2_P-17.md#ai-output) | Chờ xác nhận hạng mục. |
| 20 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-10 | [Nguyên văn](logs/API3_P-10.md#prompt) | Phân tích tham số [Xem log](logs/API3_P-10.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 21 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-11 | [Nguyên văn](logs/API3_P-11.md#prompt) | EP/BVA [Xem log](logs/API3_P-11.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 22 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-12 | [Nguyên văn](logs/API3_P-12.md#prompt) | State transition [Xem log](logs/API3_P-12.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 23 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-13 | [Nguyên văn](logs/API3_P-13.md#prompt) | Security [Xem log](logs/API3_P-13.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 24 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-14 | [Nguyên văn](logs/API3_P-14.md#prompt) | Schema [Xem log](logs/API3_P-14.md#ai-output) | Schema theo tài liệu; chờ response thật. |
| 25 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-15 | [Nguyên văn](logs/API3_P-15.md#prompt) | Bảng test case AI [Xem log](logs/API3_P-15.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 26 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-16 | [Nguyên văn](logs/API3_P-16.md#prompt) | Ma trận truy vết [Xem log](logs/API3_P-16.md#ai-output) | Bản AI, chờ người làm bài duyệt. |
| 27 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | API3 P-17 | [Nguyên văn](logs/API3_P-17.md#prompt) | Bổ sung có xác nhận [Xem log](logs/API3_P-17.md#ai-output) | Chờ xác nhận hạng mục. |
| 28 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-20 | [Nguyên văn](logs/P-20.md#prompt) | Chờ nhãn audit của bạn. [Xem log](logs/P-20.md#ai-output) | Chờ nhãn audit của bạn. |
| 29 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-25 | [Nguyên văn](logs/P-25.md#prompt) | Chờ ca test tự viết. [Xem log](logs/P-25.md#ai-output) | Chờ ca test tự viết. |
| 30 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-30 | [Nguyên văn](logs/P-30.md#prompt) | Đã chuẩn bị script. [Xem log](logs/P-30.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 31 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-31 | [Nguyên văn](logs/P-31.md#prompt) | Đã chuẩn bị script dựng fixture. [Xem log](logs/P-31.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 32 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-32 | [Nguyên văn](logs/P-32.md#prompt) | Đã chuẩn bị ba CSV Runner. [Xem log](logs/P-32.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 33 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-33 | [Nguyên văn](logs/P-33.md#prompt) | Đã chuẩn bị lệnh. [Xem log](logs/P-33.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 34 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-40 | [Nguyên văn](logs/P-40.md#prompt) | Chờ bằng chứng chạy thật. [Xem log](logs/P-40.md#ai-output) | Chờ bằng chứng chạy thật. |
| 35 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-50 | [Nguyên văn](logs/P-50.md#prompt) | Đã chuẩn bị cấu hình CI. [Xem log](logs/P-50.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 36 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-60 | [Nguyên văn](logs/P-60.md#prompt) | Chờ mô tả thiết kế. [Xem log](logs/P-60.md#ai-output) | Chờ mô tả thiết kế. |
| 37 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-61 | [Nguyên văn](logs/P-61.md#prompt) | Chờ thiết kế đã chốt. [Xem log](logs/P-61.md#ai-output) | Chờ thiết kế đã chốt. |
| 38 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-62 | [Nguyên văn](logs/P-62.md#prompt) | Chờ thiết kế đã chốt. [Xem log](logs/P-62.md#ai-output) | Chờ thiết kế đã chốt. |
| 39 | OpenAI Codex | 2026-12-03 23:11:49 +07:00 (Asia/Saigon) | P-70 | [Nguyên văn](logs/P-70.md#prompt) | Đã cập nhật chỉ mục log. [Xem log](logs/P-70.md#ai-output) | Chờ người làm bài ghi nhận xét. |
