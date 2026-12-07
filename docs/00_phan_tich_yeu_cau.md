# Phân tích chi tiết yêu cầu HW06 – API Testing

> Nguồn: `2026.HW06.API Testing_En.pdf`, `docs/spec/api_specification.md`, `docs/spec/SRS_eshop_README.md` (repo https://github.com/ttbhanh/eshop-sut).

## 1. Tóm tắt một dòng

Chọn **3 API** (Pool A, B, C, mỗi pool một API) của EShop. Với **mỗi API** chạy đủ pipeline **Generate (AI, ≥35 TC) → Audit (VALID/INVALID/INCOMPLETE) → Extend (≥5 TC tự viết) → Execute (Postman + Newman, header `X-Student-Id`) → Report bugs (Markdown + GitHub Issues)**. Thêm CI/CD (GitHub Actions có 2 commit mẫu: một lần chạy pass hết, một lần có 1 TC fail), thiết kế **AI test generator** (sơ đồ tự vẽ + pseudocode), **AI Audit Report** và **AI Critique** 200–300 từ.

## 2. Thông tin chung & điểm

| Mục | Nội dung |
|---|---|
| Hình thức | Cá nhân, nộp Moodle, **không nộp trễ** |
| Thời lượng ước tính | 10 giờ |
| AI policy | Được dùng AI, nhưng **bắt buộc** khai báo + AI Audit Report |
| Bloom-AI | G9.2 Apply, G9.3 Analyse, G9.4 Collaborate, G9.5 Create |
| Thang điểm | API1 30đ · API2 30đ · API3 30đ · Agent Skill 10đ = 100 |
| Rủi ro 0 điểm | Thiếu **bất kỳ** tài liệu bắt buộc; chép bài (kể cả **chép prompt**) |
| Vấn đáp | 30% SV ngẫu nhiên, 5–7 phút, tuần sau deadline |

**Hệ quả:** mỗi API chiếm 30% điểm → chất lượng TC, audit, extend, bug của từng API quan trọng ngang nhau. Prompt phải là của chính bạn (file `PROMPTS.md` là khung gợi ý — **hãy viết lại bằng lời của bạn**, thêm chi tiết riêng).

## 3. Nguyên tắc chấm (Guiding Principles) → điều phải làm

| Nguyên tắc | Ý nghĩa thực tế | Bằng chứng cần có |
|---|---|---|
| AI-First, từng bước | Không dùng 1 prompt "sinh hết test". Dẫn AI qua từng kỹ thuật: phân tích tham số → phân hoạch miền/BVA → state transition → security → schema → tổng hợp | Log prompt theo từng bước trong `ai-audit/` |
| Human review | Mọi output AI phải được bạn kiểm tra, sửa | Cột Audit + lý do + bản sửa trong `apis/*/02_audit.md` và Excel |
| AI Audit Report | Log đầy đủ: tool, ngày giờ, prompt, output | `ai-audit/ai_audit_report.md` + `ai-audit/logs/` |
| Documentation | Toàn bộ quá trình bằng Markdown | `report/main_report.md` + các file con |
| Quality over completion | Chấm số lượng **và** chất lượng: TC, audit, collection, Newman report, bug, generator design, link tham khảo | Tất cả deliverable |

## 4. Hệ thống được kiểm thử (SUT)

- Backend: Node.js + Express + SQLite, `http://localhost:3000`.
- Tài khoản: Admin `admin@eshop.com / Admin123!`, User `test@eshop.com / Test1234!`.
- Xác thực: JWT qua `Authorization: Bearer <token>`.

### 4.1 Bản đồ Endpoint ↔ FR ↔ Pool

| Pool | FR | Endpoint |
|---|---|---|
| A | FR-01 Đăng ký | `POST /api/register` |
| A | FR-02 Đăng nhập & khóa TK | `POST /api/login` |
| A | FR-03 Quên/đặt lại MK | `POST /api/forgot-password`, `POST /api/reset-password` |
| A | FR-04 Hồ sơ | `GET /api/users/me`, `PUT /api/users/me` |
| A | FR-05 Danh sách/tìm kiếm SP | `GET /api/products?search=` |
| A | FR-06 Chi tiết SP | `GET /api/products/:id` |
| B | FR-07 Giỏ hàng | `GET /api/cart`, `POST /api/cart` |
| B | FR-08 Checkout | `POST /api/checkout` |
| B | FR-09 Coupon | `POST /api/apply-coupon` |
| B | FR-10 State machine (phía user) | `PUT /api/orders/:id/cancel` |
| B | FR-11 Lịch sử đơn | `GET /api/orders/my-orders`, `GET /api/orders/:id` |
| C | FR-12 Access control | mọi `/api/admin/*`, `POST/PUT/DELETE /api/products`, `/api/categories`, `/api/coupons` |
| C | FR-14 Category CRUD | `POST/PUT/DELETE /api/categories[/:id]` |
| C | FR-15 Product CRUD | `POST/PUT/DELETE /api/products[/:id]` |
| C | FR-16 Import CSV | `POST /api/admin/import-products` |
| C | FR-17 Coupon CRUD | `GET /api/coupons`, `POST /api/admin/coupons`, `DELETE /api/admin/coupons/:id` |
| C | FR-18 Order admin | `GET /api/admin/orders`, `PUT /api/admin/orders/:id/status` |
| C | FR-19 User admin | `GET /api/admin/users`, `DELETE /api/admin/users/:id` |

### 4.2 Yêu cầu bảo mật SEC-01…07

| ID | Yêu cầu | Kiểm thử qua API như thế nào |
|---|---|---|
| SEC-01 | MK không lưu plaintext | Response user/admin users không trả `password`; nếu trả thì có phải hash? |
| SEC-02 | API bảo mật cần JWT hợp lệ | Không token, token sai chữ ký, token hết hạn, `alg:none`, sai prefix `Bearer` |
| SEC-03 | API admin kiểm tra `role=admin` | Dùng token user thường gọi API admin → phải 403 |
| SEC-04 | Escape dữ liệu hiển thị | Gửi payload XSS (`<script>`, `<img onerror>`) và kiểm tra API lưu/trả nguyên văn (ghi chú: rủi ro stored XSS ở UI) |
| SEC-05 | Parameterized query | SQLi: `' OR 1=1--`, `admin@eshop.com'--`, `1 OR 1=1` ở path/query/body |
| SEC-06 | Không cho đổi `role` qua cập nhật hồ sơ | `PUT /api/users/me` kèm `"role":"admin"` → kiểm tra lại `GET /me` |
| SEC-07 | OTP đủ entropy, có hạn, dùng 1 lần | OTP 6 số, dùng lại OTP, OTP email khác, OTP trả về trong response |

### 4.3 Khoảng trống giữa API spec và SRS (đầu mối tìm bug — **giả thuyết, phải kiểm chứng**)

| # | Quan sát | Gợi ý test |
|---|---|---|
| G1 | `POST /api/checkout` nhận `total_amount` từ client, nhưng FR-08 yêu cầu backend tự tính lại | Gửi `total_amount: 1` hoặc số âm |
| G2 | `POST /api/apply-coupon` nhận `user_id` trong body, trong khi C4 yêu cầu JWT | Gọi không token / với `user_id` của người khác (IDOR, vượt C5) |
| G3 | `POST /api/forgot-password` trả `resetToken` trong response | SEC-07: lộ OTP; OTP dùng lại; OTP cho email khác |
| G4 | `PUT /api/orders/:id/cancel` "chỉ khi chưa giao" — mơ hồ với `shipping` | FR-10: user **không** được hủy khi `shipping` |
| G5 | `PUT /api/admin/orders/:id/status` liệt kê 5 trạng thái nhưng không nói chuyển đổi hợp lệ | Thử mọi cặp (from→to), đặc biệt từ trạng thái kết thúc |
| G6 | API spec không định nghĩa schema response / mã lỗi | Phải tự suy ra kỳ vọng từ SRS + ghi rõ giả định (assumption) |
| G7 | `POST /api/register` không có trường xác nhận MK | Ghi nhận là giới hạn ở tầng API |
| G8 | `GET /api/coupons` ghi "Dành cho Admin" nhưng nằm ngoài `/api/admin` | SEC-03: token user thường |
| G9 | `GET /api/orders/:id` | IDOR: user A xem đơn của user B |

## 5. Chọn API (Section 5)

- 3 API: 1 từ Pool A, 1 từ Pool B, 1 từ Pool C. **Không trùng bộ 3** với thành viên khác trong nhóm → kiểm tra với nhóm trước khi làm.
- Tiêu chí chọn tốt: có nhiều tham số (phân hoạch miền phong phú), có state hoặc phân quyền (dễ có bug security/state), có response rõ để làm schema.

| Pool | Phương án gợi ý | Vì sao |
|---|---|---|
| A | `PUT /api/users/me` (FR-04) | Nhiều tham số (name, phone 10–11 số bắt đầu 0, address), SEC-02/05/06 (role escalation), schema |
| A (thay thế) | `POST /api/login` (FR-02) | Khóa TK sau 3 lần sai/30s (state theo thời gian), SQLi, không lộ thông tin |
| B | `PUT /api/orders/:id/cancel` (FR-10) hoặc `POST /api/checkout` (FR-08) | Cancel: state transition + IDOR. Checkout: thao túng `total_amount`, giỏ rỗng, xóa giỏ sau checkout |
| C | `PUT /api/admin/orders/:id/status` (FR-18) | State machine đầy đủ 5×5 cặp, SEC-03 role, IDOR không áp dụng nhưng có id không tồn tại |
| C (thay thế) | `POST /api/products` (FR-15) | Domain: name ≤255, price > 0, category_id tồn tại; SEC-03 |

> Ghi quyết định cuối cùng vào `docs/01_api_selection.md`.

## 6. Pipeline bắt buộc cho MỖI API (Section 6)

| Bước | Yêu cầu cụ thể | Đầu ra | Ngưỡng |
|---|---|---|---|
| 1. Generate | Đưa spec cho AI, dẫn **từng bước**. Phủ: domain partitions **mọi tham số**, state transitions (FR-10 + luật hủy), security SEC-01…07, schema validation | `apis/APIx/01_generate.md`, Excel | **≥ 35 TC/API** |
| 2. Audit | Gán nhãn **VALID / INVALID / INCOMPLETE** + lý do; sửa các TC INVALID/INCOMPLETE | `apis/APIx/02_audit.md`, cột Audit trong Excel | 100% TC AI được gán nhãn |
| 3. Extend | Tự thêm TC mà AI bỏ sót (ưu tiên security + state) + giải thích **vì sao AI bỏ sót** (prompt, giới hạn model, đặc thù API) | `apis/APIx/03_extend.md` | **≥ 5 TC/API** |
| 4. Execute | Postman + Newman; **mọi request có header `X-Student-Id: {StudentID}`** (pre-request script); xuất Newman HTML | `postman/`, `reports/newman/*.html` | Tất cả TC đã chốt |
| 5. Bugs | Bug thật (cả bug AI bỏ sót) trong Markdown **và** GitHub Issues, mỗi issue có screenshot | `bugs/bug_report.md`, `bugs/screenshots/` | Mọi bug thật |

### 6.1 Yêu cầu kỹ thuật chung

- **Postman features**: dùng càng nhiều càng tốt và **liệt kê** trong báo cáo: Workspace, Collection/Folder, Variables (global/collection/environment/local), Environment, Pre-request & Test scripts, Data-driven (Collection Runner + CSV/JSON), Monitor, Mock Server, (thêm: chaining token, `pm.sendRequest`, JSON Schema validation, `setNextRequest`, Postman Console).
- **CI/CD**: GitHub Actions chạy Newman (dựng SUT trong runner). Báo cáo ngắn: cấu hình pipeline + **2 commit mẫu** (1 pass hết, 1 có đúng 1 TC fail) kèm screenshot + link.

> Lưu ý: test case phát hiện bug sẽ **fail** trên SUT. Để có commit "pass hết", cần tách: (a) chạy tập regression không chứa TC bắt bug, hoặc (b) đánh dấu "known bug" bằng thư mục/tag riêng và loại khỏi run CI. Ghi rõ chiến lược trong CI/CD report.

## 7. Agent Skill – AI test generator (10đ, Section 7)

- Thiết kế bộ sinh test bằng AI: input = API spec → output = test case (và có thể là Postman collection).
- **Sơ đồ phải tự vẽ** (draw.io/Excalidraw/Mermaid tự viết…), **không** để AI sinh sơ đồ.
- **Pseudocode** (`.md` hoặc `.py`).
- Khuyến khích: hiện thực thành Agent Skill tái sử dụng + video demo YouTube sinh test cho 1 API.

## 8. AI Audit Report & AI Critique (Sections 9–10)

- Câu khai báo: *"I use AI tools for the following tasks"* (hoặc *"I do not use any AI help in this exercise."*).
- Mỗi lần tương tác: **tên tool, ngày giờ, prompt, output**.
- AI Critique **200–300 từ**: AI sai/thiên lệch/thiếu ở đâu? Vì sao không bắt được? Bài học về cộng tác với AI? → **Tự viết**.

## 9. Ràng buộc chống gian lận (Section 11) – TA sẽ kiểm tra

1. Screenshot **Postman Console** cho thấy pre-request script gắn `X-Student-Id`.
2. Output Newman có hostname đúng deployment của bạn (`localhost`/`127.0.0.1` được chấp nhận).
3. Sơ đồ generator **tự vẽ**.

## 10. Git commit log (Section 12)

- Một commit cho **mỗi bước** của **mỗi API**: ví dụ `API1: generate`, `API1: audit`, `API1: extend`, `API1: execute`, `API1: bugs` … (tối thiểu ~15 commit cho 3 API + commit cho CI, agent skill, report).
- Xuất log: `git log --pretty=format:"%h | %ad | %an | %s" --date=iso > git_commit_log.txt`.

## 11. Danh mục nộp bài (Section 14) ↔ vị trí trong khung thư mục

Tên file: `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip` (vd `25127001_HW06_AI_API_090.zip`).

| # | Yêu cầu | Vị trí |
|---|---|---|
| 1 | Main report (MD + PDF) gồm báo cáo API testing + AI audit | `report/main_report.md` (+ `.pdf`) |
| 2 | Link GitHub public (collections, scripts, reports) | `README.md` |
| 3 | Postman collection `.json` + Newman HTML + danh sách Postman features | `postman/collections/`, `reports/newman/`, `docs/postman_features.md` |
| 4 | CI/CD report ngắn (config + 2 run, screenshot, link) | `reports/cicd/cicd_report.md`, `.github/workflows/api-tests.yml` |
| 5 | Excel test cases + test summary | `excel/HW06_TestCases.xlsx` |
| 6 | Sơ đồ + pseudocode generator | `agent-skill/diagram/`, `agent-skill/pseudocode.py`, `agent-skill/design.md` |
| 7 | (Tùy chọn) OpenAPI `.yaml/.json` – nếu AI sinh thì audit | `docs/spec/openapi.yaml` |
| 8 | Bug report + screenshot GitHub Issues | `bugs/bug_report.md`, `bugs/screenshots/` |
| 9 | AI Critique + AI Audit Report (MD + PDF) | `ai-audit/` |
| 10 | Git commit log (text) | `git_commit_log.txt` |
| 11 | README.md: bảng tự đánh giá + test summary (số API; TC generated/added/executed/passed/failed; số bug) | `README.md` |
| 12 | Tài liệu hỗ trợ khác | `evidence/`, `docs/` |

## 12. Định dạng test case đề xuất (dùng chung cho Excel + MD)

| Cột | Ý nghĩa |
|---|---|
| TC_ID | `API1-TC-001` (AI) / `API1-EXT-001` (tự thêm) |
| Source | AI / AI-corrected / Human |
| Technique | EP, BVA, State Transition, Security(SEC-xx), Schema, Error-guessing |
| Requirement | FR-xx / SEC-xx |
| Title | Mô tả ngắn |
| Preconditions | Token, dữ liệu, trạng thái đơn… |
| Method + Endpoint | |
| Headers | Authorization, X-Student-Id |
| Request body/params | |
| Expected status | |
| Expected body/schema | |
| Audit label | VALID / INVALID / INCOMPLETE |
| Audit reason | |
| Corrected version | (nếu sửa) |
| Actual result | |
| Status | Pass / Fail / Blocked |
| Bug ID | link GitHub Issue |
