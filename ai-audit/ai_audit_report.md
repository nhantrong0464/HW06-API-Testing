# AI Audit Report

**Declaration:** I use AI tools for the following tasks.

## Công cụ đã dùng
| Tool | Phiên bản/model | Mục đích |
|---|---|---|
| OpenAI Codex | GPT-6 | Phân tích spec, thiết kế test case, Postman và GitHub Actions. |
| Claude Code (VS Code) | Claude Opus 5.5 | Chuẩn bị đầu vào prompt, thu response thật, chạy Newman, xác minh và báo bug, Git/GitHub/CI, xử lý ảnh bằng chứng, xuất báo cáo. Chi tiết: log CLAUDE-01…11. |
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
| 40 | Claude Code (Claude Opus 5.5) | 2026-12-04 | Chuẩn bị đầu vào P-14, P-17, P-20/P-25, P-40, P-60–P-62 | [Nguyên văn](logs/CLAUDE-01.md#prompt) | Tạo `ai-audit/inputs/` gồm form P-14 (bảng 12 ca response), P-17 (18 khoảng trống G1–G3 lấy từ P-16), P-20/P-25 (quy ước nhãn, checklist), P-40 (khối bằng chứng CAND), P-60–P-62 (câu hỏi D1–D9, bảng bước, đặc tả skill) và script `capture_p14.mjs`. [Xem log](logs/CLAUDE-01.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 41 | Claude Code (Claude Opus 5.5) | 2026-12-04 | P-14 – thu response thật | [Nguyên văn](logs/CLAUDE-02.md#prompt) | Khởi động eshop-sut (commit 85af3ba), tạo đơn thử, chạy `capture_p14.mjs` với tài khoản demo trong SRS và MSSV 23120382: 12/12 response lưu ở `ai-audit/inputs/responses/` (token/mật khẩu đã che, giữ tên field). [Xem log](logs/CLAUDE-02.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 42 | Claude Code (Claude Opus 5.5) | 2026-12-04 | Rà soát tiến độ, hướng dẫn điền P-14/P-20/P-25 | [Nguyên văn](logs/CLAUDE-03.md#prompt) | Liệt kê việc còn lại theo phase. [Xem log](logs/CLAUDE-03.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 43 | Claude Code (Claude Opus 5.5) | 2026-12-07 | Thực thi Newman, tạo repo, báo cáo bug | [Nguyên văn](logs/CLAUDE-04.md#prompt) | Chạy Newman 3 API. [Xem log](logs/CLAUDE-04.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 44 | Claude Code (Claude Opus 5.5) | 2026-12-07 | Git, push repo, ảnh GitHub Issue | [Nguyên văn](logs/CLAUDE-05.md#prompt) | Chụp 4 trang issue và danh sách issue bằng Chrome headless (`bugs/screenshots/`). [Xem log](logs/CLAUDE-05.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 45 | Claude Code (Claude Opus 5.5) | 2026-12-07 | CI/CD – secret, Commit A/B/C | [Nguyên văn](logs/CLAUDE-06.md#prompt) | Đặt secret `STUDENT_ID`, chạy lại workflow: 2 assertion fail do bug #1, #4. [Xem log](logs/CLAUDE-06.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 46 | Claude Code (Claude Opus 5.5) | 2026-12-07 | Rà soát tiến độ | [Nguyên văn](logs/CLAUDE-07.md#prompt) | Đối chiếu repo với checklist nộp bài: còn thiếu ảnh Postman (Console, Mock, Monitor, Runner), sơ đồ tự vẽ, `git_commit_log.txt`, dòng Claude trong AI audit report, log các prompt P-14/P-17/P-20/P-25/P-60 và PDF cần xuất lại. [Xem log](logs/CLAUDE-07.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 47 | Claude Code (Claude Opus 5.5) | 2026-12-08 | Hướng dẫn thao tác Postman (Console, Runner, Mock, Monitor) | [Nguyên văn](logs/CLAUDE-08.md#prompt) | Hướng dẫn từng bước: import collection/environment, điền biến, chọn environment, mở Console, chạy Runner, tạo Mock/Monitor. [Xem log](logs/CLAUDE-08.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 48 | Claude Code (Claude Opus 5.5) | 2026-12-08 | Data-driven bằng Newman và xử lý ảnh bằng chứng | [Nguyên văn](logs/CLAUDE-09.md#prompt) | Chạy folder API2-Data với `API2_runner.csv` (2 iteration, 10 assertion, 4 fail do bug #1, #2), xuất `reports/newman/API2-data-driven.html` và chụp 2 ảnh (CLI, report). [Xem log](logs/CLAUDE-09.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 49 | Claude Code (Claude Opus 5.5) | 2026-12-08 | Sơ đồ generator | [Nguyên văn](logs/CLAUDE-10.md#prompt) | Hướng dẫn cách vẽ bằng draw.io và cú pháp Mermaid (ví dụ giả, không vẽ thay). [Xem log](logs/CLAUDE-10.md#ai-output) | Chờ người làm bài ghi nhận xét. |
| 50 | Claude Code (Claude Opus 5.5) | 2026-12-08 | AI audit, git log, xuất PDF | [Nguyên văn](logs/CLAUDE-11.md#prompt) | Viết các log CLAUDE-01…11 và thêm dòng tương ứng vào AI audit report; xuất `git_commit_log.txt`; cập nhật mục 6 và 8 của main report; xuất lại PDF cho main report, AI audit và AI critique bằng Chrome headless. [Xem log](logs/CLAUDE-11.md#ai-output) | Chờ người làm bài ghi nhận xét. |
