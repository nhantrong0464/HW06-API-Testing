# TASKS – HW06 API Testing

> Đánh dấu `[x]` khi xong. Mỗi dòng có 🔖 là **một commit riêng** (yêu cầu Section 12).
> Ghi log AI **ngay sau** mỗi phiên vào `ai-audit/logs/` (đừng để dồn đến cuối).
> Prompt gợi ý: xem `PROMPTS.md` (mã P-xx).

## Phase 0 – Chuẩn bị (≈ 45')

- [ ] Clone & chạy SUT: `git clone https://github.com/ttbhanh/eshop-sut`, khởi động backend tại `http://localhost:3000`
- [ ] Kiểm tra đăng nhập admin/user bằng Postman (tay)
- [ ] Đọc lại bài giảng API testing (EP/BVA, state transition, security, schema)
- [ ] Tạo repo GitHub **public** cho bài nộp, `git init` trong thư mục HW6 🔖 `chore: init HW06 skeleton`
- [ ] Bật GitHub Issues trên repo
- [ ] Tạo Postman Workspace `HW06-<StudentID>`; Environment `local` (`baseUrl`, `studentId`, `adminEmail`, `adminPassword`, `userEmail`, `userPassword`)
- [ ] Viết pre-request script cấp collection gắn `X-Student-Id` (mẫu: `postman/scripts/pre-request.js`) → chụp **Postman Console** → `evidence/console/` 🔖 `chore: postman env + X-Student-Id pre-request`
- [ ] Chốt 3 API, xác nhận không trùng nhóm → `docs/01_api_selection.md` 🔖 `docs: API selection`
- [ ] (Tùy chọn) Chuyển spec sang OpenAPI bằng AI (P-02) + audit → `docs/spec/openapi.yaml` 🔖 `docs: openapi spec + audit`

## Phase 1 – API 1 (Pool A) (≈ 2h)

- [ ] **Generate** – chạy chuỗi prompt P-10 → P-17, gom ≥ 35 TC vào `apis/API1_PoolA/01_generate.md` + Excel 🔖 `API1: generate test cases with AI`
- [ ] **Audit** – gán nhãn từng TC, sửa INVALID/INCOMPLETE → `02_audit.md` 🔖 `API1: audit AI test cases`
- [ ] **Extend** – tự viết ≥ 5 TC (security/state) + lý do AI bỏ sót → `03_extend.md` 🔖 `API1: extend with human test cases`
- [ ] **Execute** – build folder trong collection (P-30…P-33), chạy Newman, lưu HTML → `reports/newman/API1.html`, ghi kết quả → `04_execution.md` 🔖 `API1: execute with Postman/Newman`
- [ ] **Bugs** – xác minh bug, tạo GitHub Issue + screenshot, ghi `bugs/bug_report.md` + `05_bugs.md` 🔖 `API1: report bugs`

## Phase 2 – API 2 (Pool B) (≈ 2h)

- [ ] Generate 🔖 `API2: generate test cases with AI`
- [ ] Audit 🔖 `API2: audit AI test cases`
- [ ] Extend 🔖 `API2: extend with human test cases`
- [ ] Execute 🔖 `API2: execute with Postman/Newman`
- [ ] Bugs 🔖 `API2: report bugs`

## Phase 3 – API 3 (Pool C) (≈ 2h)

- [ ] Generate 🔖 `API3: generate test cases with AI`
- [ ] Audit 🔖 `API3: audit AI test cases`
- [ ] Extend 🔖 `API3: extend with human test cases`
- [ ] Execute 🔖 `API3: execute with Postman/Newman`
- [ ] Bugs 🔖 `API3: report bugs`

## Phase 4 – Postman features & Data-driven (≈ 45')

- [ ] Data-driven: CSV trong `postman/data/` + Collection Runner (chụp màn hình)
- [ ] Mock Server từ collection (chụp màn hình + URL)
- [ ] Monitor (chụp màn hình; ghi chú: monitor chạy trên cloud không gọi được localhost → dùng mock server hoặc ghi giới hạn)
- [ ] JSON Schema validation (`pm.response.to.have.jsonSchema`), chaining token (`pm.collectionVariables.set`), `pm.sendRequest` dựng trạng thái đơn
- [ ] Export collection + environment → `postman/collections/`, `postman/environments/`
- [ ] Hoàn thành `docs/postman_features.md` 🔖 `test: postman features + data-driven run`

## Phase 5 – CI/CD (≈ 1h)

- [ ] Điền `.github/workflows/api-tests.yml` (dựng SUT + chạy Newman + upload HTML artifact)
- [ ] Commit A: pipeline **pass hết** → chụp run + lưu link 🔖 `ci: newman pipeline (all pass)`
- [ ] Commit B: cố ý làm **đúng 1 TC fail** (vd đổi expected status) → chụp run + link 🔖 `ci: demo one failing test`
- [ ] (Tùy chọn) Commit C: revert về pass
- [ ] Viết `reports/cicd/cicd_report.md` 🔖 `docs: CI/CD report`

## Phase 6 – Agent Skill / AI test generator (≈ 1h)

- [ ] **Tự vẽ** sơ đồ kiến trúc (draw.io / Excalidraw / Mermaid tự gõ) → `agent-skill/diagram/` (PNG + nguồn)
- [ ] Viết `agent-skill/design.md` + `agent-skill/pseudocode.py`
- [ ] (Khuyến khích) Hiện thực `agent-skill/skill/SKILL.md`, quay video demo sinh test cho 1 API → link YouTube 🔖 `feat: AI test generator design + skill`

## Phase 7 – AI Audit, Critique, Report, Nộp bài (≈ 45')

- [ ] Hoàn thiện `ai-audit/ai_audit_report.md` (tool, ngày giờ, prompt, output cho **mọi** tương tác)
- [ ] **Tự viết** `ai-audit/ai_critique.md` (200–300 từ, đếm từ)
- [ ] Hoàn thiện Excel: sheet TestCases (3 API) + sheet Summary
- [ ] Viết `report/main_report.md` → xuất PDF; xuất PDF cho AI audit/critique
- [ ] Điền `README.md`: link repo, test summary, bảng tự đánh giá 🔖 `docs: final report + README`
- [ ] Xuất `git_commit_log.txt` (lệnh trong README) 🔖 `docs: git commit log`
- [ ] Checklist nộp (dưới) → nén `<StudentID>_HW06_AI_API_<Grade>.zip` → nộp Moodle

## Checklist nộp bài (thiếu 1 mục = 0 điểm)

- [ ] Main report `.md` + `.pdf`
- [ ] Link GitHub public
- [ ] Postman collection `.json` + Newman `.html` + danh sách Postman features
- [ ] CI/CD report (config + 2 run, screenshot, link)
- [ ] Excel test cases + test summary
- [ ] Sơ đồ (tự vẽ) + pseudocode generator
- [ ] Bug report + screenshot GitHub Issues
- [ ] AI Critique + AI Audit Report (`.md` + `.pdf`)
- [ ] `git_commit_log.txt`
- [ ] `README.md` có bảng tự đánh giá + test summary
- [ ] Screenshot Console `X-Student-Id`; Newman output có hostname `localhost`/`127.0.0.1`
- [ ] Mỗi API: ≥ 35 TC AI, 100% có nhãn audit, ≥ 5 TC tự thêm
