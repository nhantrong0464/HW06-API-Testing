# Danh sách prompt hỗ trợ HW06

> ⚠️ **Đọc trước khi dùng**
>
> 1. Đề cấm **chép prompt giữa các sinh viên** (0 điểm cả hai). Đây là **khung** — hãy viết lại bằng lời của bạn, thêm chi tiết riêng (API bạn chọn, dữ liệu bạn tạo, quan sát của bạn).
> 2. Đề cấm "một prompt chung chung sinh hết test". Chạy **tuần tự** P-10 → P-17 cho từng API, mỗi bước bạn **đọc và chỉnh** output trước khi sang bước sau.
> 3. Sau **mỗi** prompt: lưu tool, ngày giờ, prompt, output vào `ai-audit/logs/` (mẫu: `ai-audit/logs/_template.md`).
> 4. Placeholder: `{API}` = method + endpoint, `{FR}` = FR liên quan, `{POOL}`, `{StudentID}`.
> 5. Những phần **không được để AI làm**: sơ đồ generator, AI Critique, screenshot/Newman output, nhãn audit cuối cùng (AI chỉ được gợi ý, bạn quyết định).

---

## Nhóm 0 – Nạp ngữ cảnh

### P-00 · Nạp ngữ cảnh SUT

```
Bạn là trợ lý kiểm thử API. Tôi sẽ cung cấp 2 tài liệu của hệ thống EShop:
(1) API specification và (2) System Requirements Specification (FR-01..FR-24, SEC-01..SEC-07).
Đây là SUT dùng để luyện kiểm thử, có cài sẵn lỗi; SRS là "hành vi đúng", API spec chỉ mô tả endpoint.
Nhiệm vụ lúc này: CHỈ đọc và tóm tắt lại cho tôi
- danh sách endpoint, method, auth cần thiết,
- với mỗi endpoint: FR và SEC liên quan,
- những chỗ API spec mâu thuẫn hoặc thiếu so với SRS.
Chưa sinh test case. Trả lời dạng bảng.
[dán api_specification.md]
[dán SRS]
```

### P-01 · Hỗ trợ chọn API (tham khảo, bạn tự quyết)

```
Dựa trên bảng ở trên, với mỗi Pool A/B/C hãy đề xuất 2 endpoint có tiềm năng kiểm thử cao nhất
theo 4 tiêu chí: số tham số đầu vào, có state transition, rủi ro bảo mật (SEC-xx), có response để kiểm schema.
Chấm điểm 1–5 từng tiêu chí và giải thích ngắn. Không chọn thay tôi.
```

### P-02 · (Tùy chọn) Chuyển spec sang OpenAPI 3

```
Chuyển API specification trên thành OpenAPI 3.0 YAML.
Quy tắc: chỉ ghi những gì spec/SRS nói; chỗ nào spec không định nghĩa (schema response, mã lỗi)
thì đánh dấu bằng `x-assumption: "<giải thích>"` thay vì tự bịa.
Thêm securitySchemes bearerAuth và header bắt buộc X-Student-Id.
```

→ Bạn phải audit file YAML này (đối chiếu từng endpoint) và ghi kết quả audit.

---

## Nhóm 1 – Generate từng bước (chạy cho MỖI API)

### P-10 · Phân tích tham số & ràng buộc

```
Tập trung vào DUY NHẤT endpoint {API} ({FR}).
Liệt kê mọi đầu vào: path param, query, header (Authorization, X-Student-Id), body field.
Với mỗi đầu vào cho biết: kiểu dữ liệu, bắt buộc/tùy chọn, ràng buộc lấy từ SRS (trích dẫn FR/SEC),
và ràng buộc KHÔNG được nêu (đánh dấu "chưa xác định").
Liệt kê cả tiền điều kiện (dữ liệu, trạng thái, vai trò) cần để gọi API thành công.
Chưa sinh test case.
```

### P-11 · Phân hoạch miền tương đương + giá trị biên

```
Với bảng tham số đã chốt (tôi đã chỉnh sửa như sau: [dán bảng đã sửa]),
áp dụng Equivalence Partitioning và Boundary Value Analysis cho TỪNG tham số:
- liệt kê lớp hợp lệ / không hợp lệ (đặt mã EP-xx),
- giá trị biên (min-1, min, min+1, max-1, max, max+1) nếu có,
- các trường hợp kiểu dữ liệu sai, null, chuỗi rỗng, thiếu field, field thừa, unicode/tiếng Việt, chuỗi rất dài.
Trình bày bảng: Tham số | Lớp | Mã | Giá trị đại diện | Kỳ vọng (status + thông điệp).
```

### P-12 · State transition (bắt buộc với API có trạng thái; với API khác: trạng thái tài khoản/token/giỏ hàng)

```
Dựa trên FR-10 (pending → confirmed → shipping → delivered; hủy được từ pending/confirmed;
delivered và canceled là trạng thái kết thúc; user không được hủy khi shipping, admin thì [ghi theo SRS]):
1. Lập bảng chuyển trạng thái đầy đủ 5x5 (from × to) cho vai trò {User|Admin}, đánh dấu hợp lệ/không hợp lệ và căn cứ.
2. Sinh test cho: mọi chuyển hợp lệ (0-switch), các chuỗi 2 bước (1-switch) quan trọng, và mọi chuyển không hợp lệ.
3. Với mỗi test nêu cách dựng tiền trạng thái bằng API (chuỗi request cần gọi trước).
```

*Biến thể cho Pool A (vd login):* thay state machine bằng trạng thái tài khoản: bình thường → sai 1 → sai 2 → khóa (≥3 lần) → hết 30s → mở; reset bộ đếm khi đăng nhập đúng.

### P-13 · Bảo mật SEC-01…SEC-07

```
Với {API}, xét lần lượt SEC-01..SEC-07: SEC nào áp dụng, SEC nào không (giải thích).
Với SEC áp dụng, sinh test cụ thể cho:
- xác thực: thiếu token, token sai chữ ký, token hết hạn, alg=none, sai prefix "Bearer";
- phân quyền: token user gọi chức năng admin (role escalation), IDOR (truy cập tài nguyên user khác);
- injection: SQLi ở path/query/body (nêu payload cụ thể), XSS lưu trữ;
- mass assignment: gửi field không được phép (role, id, is_active, price...);
- rò rỉ thông tin: response có lộ password/hash/OTP/stack trace không.
Kèm kỳ vọng đúng theo SRS và cách kiểm tra trong Postman test script.
```

### P-14 · Schema validation

```
Đây là response thật tôi nhận được từ {API} (thành công và lỗi): [dán response].
1. Đối chiếu với spec/SRS: field nào spec có, field nào thiếu/thừa (vd lộ password).
2. Viết JSON Schema (draft-07) cho response thành công THEO SPEC (không theo response thật nếu response sai spec),
   additionalProperties hợp lý, required đầy đủ, kiểu dữ liệu, format (email, date-time).
3. Viết JSON Schema cho response lỗi.
4. Sinh test case schema: đúng kiểu, đủ field bắt buộc, không có field nhạy cảm, Content-Type.
```

> **Đầu vào:** [ai-audit/inputs/P-14_responses.md](ai-audit/inputs/P-14_responses.md). Lấy response thật bằng `node ai-audit/inputs/capture_p14.mjs` (SUT đang chạy) hoặc Postman.
> Cần ≥ 1 response thành công + các response lỗi của **đúng API đang làm**, đã che token/mật khẩu nhưng giữ tên field. Chưa có → không chạy P-14, giữ ghi chú "chờ response thật".

### P-15 · Tổng hợp thành bảng test case

```
Gộp kết quả P-11..P-14 (bản tôi đã chỉnh) thành bảng test case cho {API}, tối thiểu 35 TC, không trùng lặp.
Cột: TC_ID (API{n}-TC-001...) | Technique | Requirement (FR/SEC) | Title | Preconditions |
Method+Endpoint | Headers | Request | Expected status | Expected body/schema.
Mỗi TC chỉ kiểm 1 điều. Expected phải dựa trên SRS, ghi "assumption" nếu SRS không nói.
Xuất dạng Markdown table và CSV.
```

### P-16 · Tự rà soát độ phủ

```
Lập ma trận truy vết: hàng = mỗi tham số/lớp EP/biên/chuyển trạng thái/SEC/schema rule; cột = TC_ID phủ nó.
Chỉ ra hạng mục chưa được phủ hoặc phủ yếu, và TC nào trùng lặp hoặc có expected mơ hồ.
Chỉ liệt kê, không tự sửa.
```

### P-17 · Bổ sung theo lỗ hổng độ phủ

```
Chỉ bổ sung test cho các hạng mục sau (đã được tôi xác nhận là thiếu): [liệt kê].
Giữ nguyên định dạng bảng và đánh số tiếp theo.
```

> **Đầu vào:** [ai-audit/inputs/P-17_gap_confirmation.md](ai-audit/inputs/P-17_gap_confirmation.md). Mỗi mục P-16 phải được bạn đánh dấu `Thiếu thật` / `Bác bỏ` / `Hoãn` kèm căn cứ; chỉ mục `Thiếu thật` thay vào `[liệt kê]`.

---

## Nhóm 2 – Audit (AI hỗ trợ, BẠN quyết định nhãn)

### P-20 · Xin "ý kiến thứ hai" cho audit

```
Đây là bảng test case và nhãn audit tôi đã gán (VALID/INVALID/INCOMPLETE) kèm lý do: [dán].
Đóng vai reviewer khó tính: chỉ ra chỗ tôi có thể gán nhãn sai, expected sai so với SRS,
tiền điều kiện thiếu, hoặc test không thể thực thi qua API. Không sửa bảng, chỉ liệt kê nhận xét có trích FR/SEC.
```

> **Đầu vào:** cột Nhãn + Lý do trong `apis/*/02_audit.md` (TC_ID đã chép sẵn), checklist ở [ai-audit/inputs/P-20_P-25_audit_input.md](ai-audit/inputs/P-20_P-25_audit_input.md). Chỉ chạy khi 100% TC của API đó đã có nhãn do bạn gán.

→ Ghi trong `02_audit.md` nhận xét nào bạn chấp nhận/bác bỏ và vì sao (bằng chứng G9.4 Collaborate).

---

## Nhóm 3 – Extend (TC do BẠN viết; AI chỉ dùng để phân tích lý do bỏ sót)

### P-25 · Hỏi AI vì sao bỏ sót (sau khi bạn đã tự viết TC)

```
Đây là các test case tôi tự thêm mà bộ test AI sinh ra không có: [dán].
Với từng TC, phân tích nguyên nhân AI bỏ sót: (a) prompt của tôi thiếu thông tin gì,
(b) giới hạn của model (không thực thi, không biết dữ liệu thật, thiên về happy path...),
(c) đặc thù API (spec mơ hồ, trạng thái cần dựng nhiều bước...). Đánh giá ngắn gọn.
```

> **Đầu vào:** ≥ 5 TC tự viết trong `apis/*/03_extend.md` + dự đoán của bạn ở cột "Vì sao AI bỏ sót" (checklist ở [ai-audit/inputs/P-20_P-25_audit_input.md](ai-audit/inputs/P-20_P-25_audit_input.md#p-25--tc-tự-viết)).

---

## Nhóm 4 – Execute bằng Postman/Newman

### P-30 · Sinh Postman test script cho một TC

```
Viết Postman test script (pm.*) cho TC sau: [dán 1 dòng TC].
Yêu cầu: pm.test với tên bắt đầu bằng TC_ID; kiểm status, thời gian < 2000ms, Content-Type,
body theo expected; dùng pm.response.to.have.jsonSchema nếu có schema; dùng biến {{baseUrl}}, {{token_user}}, {{token_admin}}.
Không hard-code giá trị có thể thay đổi giữa các lần chạy.
```

### P-31 · Dựng tiền trạng thái bằng pm.sendRequest

```
Viết pre-request script tạo dữ liệu tiền điều kiện cho TC [ID]:
đăng nhập lấy token (lưu collectionVariables), thêm sản phẩm vào giỏ, checkout tạo đơn,
dùng token admin chuyển đơn sang trạng thái {X}, lưu order_id. Xử lý lỗi và log ra console.
```

### P-32 · Data-driven

```
Chuyển các TC phân hoạch miền của {API} thành file CSV cho Collection Runner
(cột: tcId, <các field input>, expectedStatus, expectedMessage) và một request dùng {{field}} + test script đọc pm.iterationData.
```

### P-33 · Lệnh Newman

```
Viết lệnh newman chạy collection + environment, chỉ chạy folder {API}, xuất reporter cli, htmlextra và junit
vào reports/newman/, có --env-var studentId={StudentID}.
```

---

## Nhóm 5 – Bug report

### P-40 · Soạn bug report từ bằng chứng

```
Từ bằng chứng sau (request, response thật, TC_ID, yêu cầu SRS bị vi phạm): [dán],
viết bug report theo mẫu: Title (ngắn, nêu hành vi sai), Environment, Severity/Priority (có lý do),
Requirement violated, Preconditions, Steps to reproduce (curl), Expected, Actual, Evidence, Notes.
Không thêm thông tin tôi không cung cấp.
```

> **Đầu vào:** một khối CAND đầy đủ các ô ★ trong [ai-audit/inputs/P-40_bug_evidence.md](ai-audit/inputs/P-40_bug_evidence.md): TC VALID, request curl, response thật, FR/SEC trích nguyên văn, môi trường, số lần tái hiện. Không có kết quả chạy → không soạn bug report.

---

## Nhóm 6 – CI/CD

### P-50 · GitHub Actions workflow

```
Viết GitHub Actions workflow chạy khi push/pull_request:
1. checkout repo bài làm, checkout SUT https://github.com/ttbhanh/eshop-sut vào thư mục sut/;
2. setup Node 20, cài và khởi động backend ở background (cổng 3000), chờ sẵn sàng bằng wait-on/curl;
3. cài newman + newman-reporter-htmlextra, chạy collection với environment CI, --env-var studentId từ secret STUDENT_ID;
4. upload reports làm artifact kể cả khi fail.
Giải thích từng step. Nếu không chắc lệnh khởi động backend, hãy để TODO thay vì đoán.
```

---

## Nhóm 7 – Agent Skill (G9.5)

> Sơ đồ phải **tự vẽ**. AI chỉ được dùng để phản biện thiết kế và hỗ trợ pseudocode/hiện thực.

### P-60 · Phản biện thiết kế của bạn

```
Đây là thiết kế AI test generator tôi tự đề ra (các thành phần và luồng): [mô tả bằng chữ của bạn].
Hãy phản biện: điểm yếu, rủi ro hallucination, chỗ cần human-in-the-loop, cách đo chất lượng output
(độ phủ, tỉ lệ TC VALID), và đề xuất cải tiến. Không vẽ sơ đồ.
```

> **Đầu vào:** bảng D1–D9 tự trả lời trong [ai-audit/inputs/P-60_P-62_generator_design.md](ai-audit/inputs/P-60_P-62_generator_design.md) và sơ đồ đã tự vẽ trong `agent-skill/diagram/`.

### P-61 · Pseudocode từ thiết kế đã chốt

```
Viết pseudocode Python (có docstring) đúng theo các bước tôi đã chốt: [dán].
Mỗi bước gắn với một kỹ thuật kiểm thử (EP/BVA, state, security, schema) và có điểm kiểm tra của người.
```

> **Đầu vào:** bảng "Các bước đã chốt" + quyết định chấp nhận/bác bỏ phản biện P-60 (cùng file trên, mục P-61).

### P-62 · Hiện thực SKILL.md (tùy chọn)

```
Chuyển thiết kế trên thành một Agent Skill (SKILL.md): input là file spec + tên endpoint,
output là bảng test case + Postman collection. Các bước chạy tuần tự như P-10..P-17, dừng chờ người duyệt sau P-10 và P-16.
```

> **Đầu vào:** bảng P-61 đã chốt + bảng "Đặc tả skill" (cùng file trên, mục P-62).

---

## Nhóm 8 – AI Audit

### P-70 · Trích xuất log phiên AI

```
Từ transcript phiên làm việc sau, trích ra bảng: STT | Tool | Ngày giờ | Mục đích (bước nào của HW) | Prompt (nguyên văn) | Tóm tắt output | Tôi đã dùng/sửa gì.
Giữ nguyên văn prompt; không diễn giải lại.
```

> **AI Critique (200–300 từ)**: tự viết. Có thể nhờ AI chỉ kiểm tra chính tả/ngữ pháp và ghi việc đó vào audit log.
