# Đầu vào P-60, P-61, P-62 · Thiết kế AI test generator

> Thiết kế và sơ đồ phải do **bạn** tự đề ra (PROMPTS.md, nhóm 7). Form này chỉ liệt kê những gì cần trả lời
> trước khi hỏi AI. Viết bằng lời của bạn; câu trả lời chép sang `agent-skill/design.md` các mục 1–6.
> Gợi ý: quy trình bạn đã chạy thực tế (P-10 → P-17 cho 3 API) là nguyên liệu tốt nhất.

## P-60 · Mô tả thiết kế (bắt buộc trước khi xin phản biện)

> **Trạng thái: CHỜ NGƯỜI LÀM BÀI XÁC NHẬN.** Cột "Trả lời của tôi" được điền ngày 2026-12-08 từ `agent-skill/design.md` (nguồn chính), đối chiếu thành phần và luồng với `diagram/generator.mmd` và `pseudocode.py`. Sửa bằng lời của bạn trước khi coi là câu trả lời chính thức.

| # | Câu hỏi | Trả lời của tôi | Mục design.md |
|---|---|---|---|
| D1 | Generator giải quyết vấn đề gì, cho ai, trong phạm vi nào (1 endpoint? REST JSON?) | Sinh test case REST/JSON cho **một endpoint mỗi lượt**. Người dùng là tester có SRS, đặc tả API, dữ liệu kiểm thử và quyền truy cập môi trường thử. Mục tiêu: truy vết từ điều kiện nghiệp vụ tới test case và kiểm thử lặp lại được. | §1 |
| D2 | Input cụ thể: file gì, định dạng gì, ai cung cấp | Bắt buộc: method, path, API spec/OpenAPI, SRS có ID yêu cầu; fixture và quy tắc reset do người duyệt cung cấp nếu endpoint có trạng thái. Tùy chọn: response thật đã che bí mật, đồng hồ kiểm soát được, sơ đồ trạng thái, số liệu kiểm thử trước. (Sơ đồ: nút A, F; pseudocode: `endpoint, sources, samples, fixtures`.) | §2 |
| D3 | Output cụ thể: bảng TC (cột nào), Postman collection, ma trận truy vết… | Bảng TC Markdown/CSV (ID, kỹ thuật, FR/SEC, tiền điều kiện, bước chạy, expected, căn cứ); ma trận phủ; danh sách khoảng trống và quyết định; bản xuất Postman cho ca đã duyệt. (Sơ đồ: M, N; pseudocode: `exporter.write(...)`.) | §2 |
| D4 | Các thành phần (tên + trách nhiệm 1 dòng). Mỗi thành phần phải có trên sơ đồ | Đọc đặc tả (B; `reader`) · Lập mô hình (D; `designer.build_model`) · Sinh và đối chiếu (E, G; `designer.propose_cases`, `validator.validate/deduplicate`) · Kiểm độ phủ (H; `validator.trace_coverage`) · Duyệt và xuất (C, I, K, L, M, N; `reviewer`, `exporter`). Lệch cần xác nhận: pseudocode có `reviewer.audit_cases` nhưng sơ đồ không có nút audit riêng; sơ đồ có vòng J → G, pseudocode chỉ bổ sung một lượt. | §3 |
| D5 | Thứ tự bước; bước nào ứng với kỹ thuật nào (EP/BVA, state, security, schema) | P-10 bảng tham số và truy vết FR/SEC → P-11 EP/BVA → P-12 state transition → P-13 security phòng thủ → P-14 schema (tách expected theo hợp đồng và actual theo bằng chứng) → P-15 sinh ca, chuẩn hóa, phát hiện trùng → P-16 ma trận truy vết → P-17 chỉ bổ sung mục xác nhận thiếu. | §4 |
| D6 | Điểm human-in-the-loop: dừng ở đâu, người duyệt cái gì, tiêu chí cho qua | C: sau P-10, tester duyệt yêu cầu và fixture (qua khi nguồn và điều kiện nghiệp vụ đã chốt). I: sau P-16, tester phân loại khoảng trống Thiếu thật / Bác bỏ / Hoãn. K: trước khi xuất, tester duyệt expected và fixture; ca chưa có oracle hoặc fixture bị giữ ở L kèm lý do. | §4 |
| D7 | Chống hallucination: ràng buộc expected vào FR/SEC thế nào, xử lý chỗ SRS im lặng | Mỗi expected phải trích ít nhất một FR/SEC hoặc được đánh dấu characterization. Khi SRS im lặng về status HTTP, ghi invariant nghiệp vụ và lưu status quan sát riêng. Response thật chỉ là bằng chứng actual, không thay hợp đồng (P-14). | §5 |
| D8 | Đo chất lượng: độ phủ (đếm theo gì), tỉ lệ VALID sau audit, số TC tự thêm | Độ phủ yêu cầu = FR/SEC có ≥ 1 TC được duyệt / tổng FR/SEC trong phạm vi; đếm riêng lớp EP, điểm BVA, cạnh trạng thái với tổng mỗi nhóm. Tỷ lệ VALID = VALID / ca AI đã audit (baseline 27/122 = 22,1%). Số TC bổ sung và kết quả thực thi theo dõi riêng trong workbook. | §5 |
| D9 | Giới hạn đã biết (vd không chạy được SUT, không biết dữ liệu thật) | Chất lượng phụ thuộc đặc tả và fixture. Đồng hồ thật gây nhiễu ở ngưỡng thời gian hẹp. Response mẫu có thể phản ánh lỗi của SUT. Việc chốt hợp đồng và đánh giá bằng chứng thực thi thuộc người duyệt. | §6 |

Số liệu thực tế có thể dùng làm baseline cho D8 (điền sau khi audit xong):

| API | TC AI | VALID | INVALID | INCOMPLETE | TC tự thêm | Bug tìm được bởi TC AI / tự thêm |
|---|---|---|---|---|---|---|
| API1 | 40 | 8 | 0 | 32 | 0 (3 EXT đề xuất có AI hỗ trợ, chưa tính) | 1 (BUG-004 qua API1-TC-037) / 0 |
| API2 | 40 | 9 | 0 | 31 | 0 (4 EXT đề xuất có AI hỗ trợ, chưa tính) | 2 đủ (BUG-001 qua API2-TC-001, BUG-002 qua API2-TC-018) + 1 một phần (BUG-003) / 0 |
| API3 | 42 | 10 | 1 | 31 | 0 (4 EXT đề xuất có AI hỗ trợ, chưa tính) | 0 / 0 |

- [x] Sơ đồ đã tự vẽ, lưu trong `agent-skill/diagram/` (PNG + nguồn) — **trước** khi chạy P-60
- Đoạn dán vào P-60: bảng D1–D9 (không dán sơ đồ).

## P-61 · Các bước đã chốt (sau khi xử lý phản biện P-60)

| Bước | Tên hàm dự kiến | Kỹ thuật | Input → Output | Điểm kiểm tra của người (có/không, kiểm gì) |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| … | | | | |

Nhận xét P-60 tôi đã chấp nhận / bác bỏ (ghi cả lý do):

| Nhận xét AI | Quyết định | Lý do |
|---|---|---|
| | | |

- Đoạn dán vào P-61: bảng các bước đã chốt. Output ghi vào `agent-skill/pseudocode.py`.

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
