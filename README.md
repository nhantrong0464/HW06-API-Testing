# HW06 · API Testing với EShop SUT

- **Sinh viên:** Nguyễn Ngọc Nhân Trọng · 23120382
- **Repo công khai:** [nhantrong0464/HW06-API-Testing](https://github.com/nhantrong0464/HW06-API-Testing)
- **SUT:** EShop `85af3ba`, backend `http://localhost:3000`. [Mã nguồn SUT](https://github.com/ttbhanh/eshop-sut)

## Kết quả

| API | AI gốc đã audit | VALID | INVALID | INCOMPLETE | P-17 (đã audit) | EXT đề xuất (AI hỗ trợ) | EXT tự viết | TC có Newman | TC pass | TC fail | Bug |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| API1 | 40 | 7 | 0 | 33 | 2 | 3 | 5 | 19 | 13 | 6 | 3 |
| API2 | 40 | 11 | 0 | 29 | 4 | 4 | 5 | 19 | 5 | 14 | 5 |
| API3 | 42 | 11 | 1 | 30 | 8 | 4 | 5 | 37 | 33 | 4 | 4 |
| **Tổng** | **122** | **29** | **1** | **92** | **14** | **11** | **15** | **75** | **51** | **24** | **10** |

Lần Newman local ngày 07/12/2026 chạy 52 request, gồm request dựng fixture, và ghi 52 assertion với 42 pass, 10 fail. Cột TC có Newman đếm ID duy nhất có assertion tương ứng. Trong 10 bug, BUG-003 được ghi nhận ngoài Newman. Lần chạy thứ hai ngày 08/12/2026 (thư mục `API*-Extended`) chạy 53 ID gồm 14 ca P-17, 14 ca sửa G3-9 (API3-TC-006…019) và 25 ca EXT có AI hỗ trợ: 371 request (gồm request dựng fixture), 134 assertion với 109 pass, 25 fail; 38 ca PASS, 15 ca FAIL, API2-EXT-005 BLOCKED vì không dựng được mã inactive. Lần chạy này phát hiện 4 bug mới, đã lập issue #5…#8 (BUG-005…008: stack trace khi body không parse được, khóa sau 2 lần sai, role user gọi được API admin, cạnh canceled → delivered). Cột Bug đếm bug theo API; BUG-005 xuất hiện ở cả ba API nên tổng là 10 bug duy nhất. Bộ AI có 136 ID: 122 ca P-15 và 14 ca P-17 đã audit. Sau P-20, bộ gốc có 29/122 VALID (23,8%), 1 INVALID và 92 INCOMPLETE. Nhóm P-17 có 4 VALID và 10 INCOMPLETE. Cột EXT đếm 11 ca đề xuất có AI hỗ trợ của đợt đầu còn mục tiêu riêng (4 ca trùng đã gộp vào API1-TC-041/042, API2-TC-043, API3-TC-047). Nhóm EXT đợt hai có 15 ca do AI hỗ trợ (5/5/5). Đối chiếu P-25 trong ba file 03_extend.md cho thấy 10 dự đoán khớp và 5 khớp một phần. Nhóm EXT tự viết có 15 ca (5/5/5: API1-EXT-011…015, API2-EXT-016…020, API3-EXT-021…025), do người làm bài tự soạn nội dung, ý tưởng hướng kiểm thử tham khảo gợi ý của AI. Lần chạy thư mục `API*-SelfWritten` ngày 08/12/2026: 86 request, 40 assertion với 29 pass, 11 fail; 8 ca PASS, 6 ca FAIL, API3-EXT-023 BLOCKED vì SUT không có endpoint dashboard. Ca tự viết phát hiện 2 bug mới, đã lập issue #9, #10: BUG-009 (apply-coupon lấy `user_id` từ body thay vì token, API2-EXT-016) và BUG-010 (user hủy được đơn đang shipping, API3-EXT-024); API2-EXT-020 tái hiện BUG-003. BUG-006 được ghi nhận ở API1-EXT-003/004 đợt đầu, với quan sát bổ sung ở API1-EXT-007 đợt hai. BUG-007 được ghi nhận ở API3-EXT-001 đợt đầu.

## Tài liệu và bằng chứng

| Nội dung | Tệp |
|---|---|
| Báo cáo chính | [Markdown](report/main_report.md), [PDF](report/main_report.pdf) |
| Test case và Summary | [Excel workbook](excel/HW06_TestCases.xlsx), [CSV theo API](excel/) |
| Bộ TC gốc, audit và mở rộng | [API1](apis/API1_PoolA/), [API2](apis/API2_PoolB/), [API3](apis/API3_PoolC/) |
| Đối chiếu schema và quyết định khoảng trống | [P-14](ai-audit/inputs/P-14_responses.md), [P-17](ai-audit/inputs/P-17_gap_confirmation.md) |
| Thực thi | [Collection chính](postman/collections/HW06.postman_collection.json), [Environment](postman/environments/), [Lệnh Newman](postman/data/README.md), [Báo cáo HTML](reports/newman/) |
| Postman features | [Bảng tính năng và trạng thái bằng chứng](docs/postman_features.md) |
| CI/CD và bug | [Hai lần chạy CI/CD](reports/cicd/cicd_report.md), [Bug report và ảnh issue](bugs/bug_report.md) |
| AI test generator | [Thiết kế](agent-skill/design.md), [Sơ đồ tự vẽ (Mermaid)](agent-skill/diagram/generator.png), [Pseudocode](agent-skill/pseudocode.py) |
| Phụ lục AI | [Audit Markdown](ai-audit/ai_audit_report.md), [Audit PDF](ai-audit/ai_audit_report.pdf), [Critique Markdown](ai-audit/ai_critique.md), [Critique PDF](ai-audit/ai_critique.pdf) |

Bằng chứng Postman (Console, Runner, Mock, Monitor, data-driven) và sơ đồ tự vẽ đã có. Còn chờ người làm bài xác nhận phần nhận xét cá nhân.

## Bảng tự đánh giá

Người làm bài chốt mức tự đánh giá 100/100 ngày 08/12/2026. Cột căn cứ tóm tắt bằng chứng trong repo.

| Tiêu chí | Điểm tối đa | Tự đánh giá | Căn cứ |
|---|---:|---:|---|
| API1 — Generate / Audit / Extend / Execute / Bugs | 30 | 30 | 40 ca AI gốc và 2 ca P-17 đã audit; 5 ca EXT tự viết; Newman 19 ca (13 PASS, 6 FAIL); BUG-004, BUG-005, BUG-006. |
| API2 — Generate / Audit / Extend / Execute / Bugs | 30 | 30 | 40 ca AI gốc và 4 ca P-17 đã audit; 5 ca EXT tự viết; Newman 19 ca (5 PASS, 14 FAIL, 1 BLOCKED ngoài số này); BUG-001, 002, 003, 005, 009. |
| API3 — Generate / Audit / Extend / Execute / Bugs | 30 | 30 | 42 ca AI gốc và 8 ca P-17 đã audit; 5 ca EXT tự viết; Newman 37 ca (33 PASS, 4 FAIL, 1 BLOCKED ngoài số này); BUG-005, 007, 008, 010. |
| Agent Skill — AI test generator | 10 | 10 | Thiết kế, sơ đồ tự vẽ bằng Mermaid, phản biện P-60 có quyết định, pseudocode P-61 theo sáu bước đã chốt. |
| **Tổng** | **100** | **100** | |
