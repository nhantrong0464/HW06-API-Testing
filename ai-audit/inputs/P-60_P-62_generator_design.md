# Đầu vào P-60, P-61, P-62 · Thiết kế AI test generator

> Thiết kế và sơ đồ phải do **bạn** tự đề ra (PROMPTS.md, nhóm 7). Form này chỉ liệt kê những gì cần trả lời
> trước khi hỏi AI. Viết bằng lời của bạn; câu trả lời chép sang `agent-skill/design.md` các mục 1–6.
> Gợi ý: quy trình bạn đã chạy thực tế (P-10 → P-17 cho 3 API) là nguyên liệu tốt nhất.

## P-60 · Mô tả thiết kế (bắt buộc trước khi xin phản biện)

AI hỗ trợ diễn đạt D1–D9 từ thiết kế, sơ đồ Mermaid và pseudocode hiện có.

| # | Câu hỏi | Mô tả thiết kế | Mục design.md |
|---|---|---|---|
| D1 | Generator giải quyết vấn đề gì, cho ai, trong phạm vi nào (1 endpoint? REST JSON?) | Generator giúp tester biến đặc tả thành test case cho một endpoint REST/JSON mỗi lượt. Mỗi ca cần truy được về yêu cầu và có dữ liệu để chạy lại. | §1 |
| D2 | Input cụ thể: file gì, định dạng gì, ai cung cấp | Tôi cung cấp method, path, OpenAPI hoặc đặc tả API, SRS có mã FR/SEC và fixture. API có trạng thái cần cách tạo và reset dữ liệu. Response thực đã che thông tin nhạy cảm là đầu vào tùy chọn. | §2 |
| D3 | Output cụ thể: bảng TC (cột nào), Postman collection, ma trận truy vết… | Đầu ra gồm bảng Markdown/CSV, ma trận truy vết, danh sách khoảng trống và bản xuất Postman cho ca đã duyệt. Mỗi ca có ID, kỹ thuật, mã yêu cầu, tiền điều kiện, thao tác, kết quả kỳ vọng và căn cứ. | §2 |
| D4 | Các thành phần (tên + trách nhiệm 1 dòng). Mỗi thành phần phải có trên sơ đồ | Bộ đọc đặc tả trích yêu cầu (B). Bộ lập mô hình xác định lớp, biên và trạng thái (D). Bộ sinh ca và đối chiếu tạo dữ liệu và expected (E, G). Bộ kiểm độ phủ tìm ca trùng và mục thiếu (G, H). Tester duyệt và quyết định ca được xuất (C, I, K, L, M, N). | §3 |
| D5 | Thứ tự bước; bước nào ứng với kỹ thuật nào (EP/BVA, state, security, schema) | Tôi đọc giao diện và yêu cầu (P-10), dựng EP/BVA và bảng quyết định (P-11), cạnh trạng thái (P-12), kiểm tra phòng thủ (P-13) và schema (P-14). Sau đó sinh ca (P-15), rà trùng và lập ma trận phủ (P-16). Ca bổ sung ở P-17 được đối chiếu lại trước khi duyệt. | §4 |
| D6 | Điểm human-in-the-loop: dừng ở đâu, người duyệt cái gì, tiêu chí cho qua | Tôi duyệt ba lần. Lần đầu chốt yêu cầu và fixture. Lần hai xác nhận khoảng trống cần bổ sung. Lần cuối kiểm expected và khả năng tái lập fixture trước khi xuất Postman. | §4 |
| D7 | Chống hallucination: ràng buộc expected vào FR/SEC thế nào, xử lý chỗ SRS im lặng | Mỗi kết quả dùng để chấm phải truy được về yêu cầu hoặc đặc tả. Khi tài liệu chưa quy định mã lỗi hay schema, tôi ghi mẫu quan sát riêng và chấm phần hành vi nghiệp vụ đã có căn cứ. | §5 |
| D8 | Đo chất lượng: độ phủ (đếm theo gì), tỉ lệ VALID sau audit, số TC tự thêm | Tôi đo tỷ lệ FR/SEC được ca đã duyệt bao phủ, rồi đếm lớp tương đương, điểm biên và cạnh trạng thái theo mẫu số riêng. Tôi tính tỷ lệ VALID theo từng nhóm ca đã audit. Nhóm EXT đợt hai có 5 ca/API do AI hỗ trợ; nhóm EXT tự viết có 15 ca (5/5/5), tự soạn nội dung, ý tưởng tham khảo gợi ý của AI; 8 PASS, 6 FAIL, 1 BLOCKED. Kết quả thực thi được thống kê riêng. | §5 |
| D9 | Giới hạn đã biết (vd không chạy được SUT, không biết dữ liệu thật) | Kết quả phụ thuộc vào đặc tả và khả năng dựng lại fixture. Đồng hồ thật có thể làm nhiễu ca sát biên. Response mẫu có thể phản ánh lỗi SUT, vì vậy tôi xác minh căn cứ và dữ liệu trước khi kết luận. | §6 |

Số liệu thực tế có thể dùng làm baseline cho D8 (điền sau khi audit xong):

| API | TC AI | VALID | INVALID | INCOMPLETE | TC tự thêm | Bug tìm được bởi TC AI / tự thêm |
|---|---|---|---|---|---|---|
| API1 | 40 | 7 | 0 | 33 | 5 tự viết (EXT-011…015); ngoài ra 8 EXT có AI hỗ trợ (3 đợt 1, 5 đợt 2, chưa tính) | TC AI: BUG-004 (TC-037), BUG-005 (P-17 TC-042). EXT có AI hỗ trợ: BUG-006 từ EXT-003/004 (đợt 1), có quan sát bổ sung ở EXT-007 (đợt 2). Tự viết: không phát hiện bug mới (API1-EXT-015 FAIL là quan sát, SRS không quy định). |
| API2 | 40 | 11 | 0 | 29 | 5 tự viết (EXT-016…020); ngoài ra 9 EXT có AI hỗ trợ (4 đợt 1, 5 đợt 2, chưa tính) | TC AI: BUG-001 (TC-001), BUG-002 (TC-018), BUG-003 một phần, BUG-005 (P-17 TC-041…043). Tự viết: BUG-009 (API2-EXT-016), tái hiện BUG-003 (API2-EXT-020). |
| API3 | 42 | 11 | 1 | 30 | 5 tự viết (EXT-021…025); ngoài ra 9 EXT có AI hỗ trợ (4 đợt 1, 5 đợt 2, chưa tính) | TC AI: BUG-008 (TC-019 chạy bản sửa G3-9), quan sát thêm BUG-005 (P-17 TC-050). EXT có AI hỗ trợ: BUG-007 từ EXT-001 (đợt 1). Tự viết: BUG-010 (API3-EXT-024). |

- [x] Sơ đồ đã tự vẽ, lưu trong `agent-skill/diagram/` (PNG + nguồn) — **trước** khi chạy P-60
- Đoạn dán vào P-60: bảng D1–D9 (không dán sơ đồ).

## P-61 · Các bước đã chốt (sau khi xử lý phản biện P-60)

| Bước | Tên hàm dự kiến | Kỹ thuật | Input → Output | Điểm kiểm tra của người (có/không, kiểm gì) |
|---|---|---|---|---|
| 1 | `extract_requirements`, `confirm_contract` | P-10 · truy vết FR/SEC | Endpoint + tài liệu + fixture → phạm vi, căn cứ và giả định | Có. Duyệt yêu cầu, mâu thuẫn và fixture. Trả gói chờ làm rõ nếu chưa duyệt. |
| 2 | `build_model`, `confirm_baseline` | P-11–P-14 · EP, BVA, bảng quyết định, state, bảo mật phòng thủ và schema | Hợp đồng + response đã che → mô hình, ràng buộc và baseline được duyệt | Có. Xác nhận nguồn cho ràng buộc schema và mẫu nào được dùng làm baseline. |
| 3 | `propose_cases`, `check_candidates`, `merge_equivalent_cases`, `trace_coverage` | P-15–P-16 · sinh ca, gộp assertion và truy vết | Mô hình → danh sách ca, cờ kiểm căn cứ và ma trận khoảng trống | Có ở bước kế tiếp. Ma trận hỗ trợ quyết định của tester. |
| 4 | `decide_gaps`, `fill_confirmed_gaps` | P-17 · bổ sung độ phủ | Mục chưa phủ → quyết định và ca bổ sung đã đối chiếu, tối đa hai vòng | Có. Chỉ sinh cho mục tester xác nhận thiếu. Ghi cả mục bác bỏ, hoãn và chưa xử lý. |
| 5 | `plan_setup_and_cleanup`, `check_fixture_plans`, `audit_cases` | Audit và chuẩn bị dữ liệu | Ca + danh mục fixture → kế hoạch dựng/reset/dọn + quyết định duyệt | Có. Tester duyệt expected, nguồn, fixture, nhãn audit và các nhận xét P-20 nếu có. |
| 6 | `build_postman_draft`, `check_postman_draft`, `confirm_postman_export`, `write` | Rà assertion và xuất Postman | Ca đủ điều kiện → bản nháp Postman, kết quả preflight và gói xuất | Có. Đọc script, rà phép thử đại diện trong môi trường thử và duyệt xuất từng ca. |

### Quyết định sau phản biện P-60

| Nhận xét AI | Quyết định | Lý do |
|---|---|---|
| W1 · Vòng P-17 không có điểm dừng | Chấp nhận | Tối đa hai vòng. Dừng khi hết mục chưa duyệt hoặc không có mục nào được xác nhận thiếu. Ghi lại khoảng trống còn lại. |
| W2/H2 · Fixture thiếu căn cứ và bước dọn | Chấp nhận | Fixture trỏ tới seed hoặc thao tác dựng đã xác nhận. Lập kế hoạch setup, reset và cleanup trước khi duyệt ca để chạy. |
| W3 · Dịch expected sang script Postman | Chấp nhận | Tạo bản nháp, kiểm cú pháp và đối chiếu assertion với expected trước khi xuất. Tester duyệt kết quả kiểm và phép chạy thử đại diện. |
| W4 · Validator có thể ghi đè quyết định | Chấp nhận | Validator trả kết quả kiểm riêng. Quyết định của tester được giữ trong bản review và dùng cùng các điều kiện kỹ thuật để quyết định xuất. |
| W5 · Phản hồi audit chưa quay lại prompt | Chấp nhận một phần | Dùng mẫu lỗi lặp lại để sửa prompt ở lượt sau theo quyết định của tester. Generator hiện không tự chỉnh prompt. |
| W6 · Gộp ca có nhiều assertion | Chấp nhận | Gộp theo fixture, hành động và mục tiêu thực thi. Giữ assertion khác nhau, cùng ID requirement gốc để truy vết. |
| H1/H3/H5 · Mã HTTP, schema và response quan sát | Chấp nhận | Status chưa chốt ghi chưa xác định. Mỗi ràng buộc schema ghi nguồn. Response thực được dùng làm baseline sau khi tester duyệt. |
| H4/H6 · Trích dẫn và diễn giải SRS | Chấp nhận một phần | Đối chiếu mã yêu cầu và đoạn nguồn. Tester xác nhận các diễn giải có ảnh hưởng, gồm mốc đếm lượt sai và thời gian khóa của FR-02. |
| Chỉ số VALID và nhãn CHARACTERIZATION | Chấp nhận một phần | Giữ VALID/INVALID/INCOMPLETE. Dùng characterization như thuộc tính của expected. Thống kê review tĩnh riêng với ca HTTP và giữ mẫu số cho từng nhóm. |
| Điểm duyệt P-14, P-20, trước Newman và P-40 | Chấp nhận một phần | Đưa duyệt baseline, nhãn audit và bản nháp Postman vào P-61. Phân loại lỗi khi chạy và quyết định báo bug thuộc P-40. |
| Câu hỏi bổ sung cho prompt P-11/P-12 | Chấp nhận | Rà nhiều tác nhân, đối tượng đối chứng, tầng parse/header và chuỗi nhiều bước khi lập mô hình. Dùng kết quả P-25 làm đầu vào. |

- P-61 dùng hai bảng trên làm đầu vào. Xem `agent-skill/pseudocode.py`.

## P-62 · Đặc tả skill (tùy chọn)

| Mục | Quyết định của tôi |
|---|---|
| Tên skill / lệnh gọi | |
| Input bắt buộc | đường dẫn spec, SRS, tên endpoint, … |
| Output | bảng TC (.md/.csv), Postman collection (.json), file nào ghi ở đâu |
| Điểm dừng chờ duyệt | sau P-10 (bảng tham số), sau P-16 (ma trận truy vết), thêm điểm nào? |
| Việc skill KHÔNG làm | gán nhãn audit, vẽ sơ đồ, kết luận bug khi chưa chạy |
| Cách demo | API nào, quay video ở đâu |

- Đoạn dán vào P-62: bảng P-61 đã chốt + bảng trên. Output ghi vào `agent-skill/skill/SKILL.md`.
