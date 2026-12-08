# HW06 · API Testing với EShop SUT

- **Sinh viên:** Nguyễn Ngọc Nhân Trọng · 23120382
- **Repo công khai:** [nhantrong0464/HW06-API-Testing](https://github.com/nhantrong0464/HW06-API-Testing)
- **SUT:** EShop `85af3ba`, backend `http://localhost:3000`. [Mã nguồn SUT](https://github.com/ttbhanh/eshop-sut)

## Kết quả

| API | AI gốc đã audit | VALID | INVALID | INCOMPLETE | P-17 (CHƯA AUDIT) | EXT đề xuất (AI hỗ trợ) | TC có Newman | TC pass | TC fail | Bug |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| API1 | 40 | 8 | 0 | 32 | 2 | 3 | 4 | 3 | 1 | 1 |
| API2 | 40 | 9 | 0 | 31 | 4 | 4 | 2 | 0 | 2 | 3 |
| API3 | 42 | 10 | 1 | 31 | 8 | 4 | 2 | 2 | 0 | 0 |
| **Tổng** | **122** | **27** | **1** | **94** | **14** | **11** | **8** | **5** | **3** | **4** |

Lần Newman local ngày 07/12/2026 chạy 52 request, gồm request dựng fixture, và ghi 52 assertion với 42 pass, 10 fail. Cột TC có Newman đếm ID duy nhất có assertion tương ứng. Trong 4 bug, BUG-003 được ghi nhận ngoài Newman. Các ca EXT chưa chạy. Bộ AI có 136 ID: 122 ca P-15 đã audit và 14 ca P-17 có trạng thái CHƯA AUDIT. Tỷ lệ nhãn tính trên mẫu số 122: VALID 27/122 (22,1%). Cột EXT đếm 11 ca đề xuất có AI hỗ trợ còn mục tiêu riêng (4 ca trùng đã gộp vào API1-TC-041/042, API2-TC-043, API3-TC-047). Các ca EXT chưa được tính vào chỉ tiêu ca tự viết.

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

## Bảng tự đánh giá dự thảo

Mức điểm tham khảo dưới đây dựa trên bằng chứng đang có và cần người làm bài chốt.

| Tiêu chí | Điểm tối đa | Tự đánh giá dự thảo | Căn cứ |
|---|---:|---:|---|
| API1 — Generate / Audit / Extend / Execute / Bugs | 30 | 18 | Có 40 ca và audit đầy đủ. Newman mới phủ một số ca, có BUG-004. |
| API2 — Generate / Audit / Extend / Execute / Bugs | 30 | 18 | Có 40 ca và audit đầy đủ. Newman có hai ca được đối chiếu theo ID, ba bug đã xác minh. |
| API3 — Generate / Audit / Extend / Execute / Bugs | 30 | 15 | Có 42 ca và audit đầy đủ. Hai cạnh hợp lệ đã chạy, các cạnh còn lại cần mở rộng thực thi. |
| Agent Skill — AI test generator | 10 | 4 | Có thiết kế, pseudocode và sơ đồ tự viết bằng Mermaid. |
| **Tổng** | **100** | **55** | **Dự thảo** |
