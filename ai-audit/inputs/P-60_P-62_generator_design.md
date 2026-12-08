# Đầu vào P-60, P-61, P-62 · Thiết kế AI test generator

> Thiết kế và sơ đồ phải do **bạn** tự đề ra (PROMPTS.md, nhóm 7). Form này chỉ liệt kê những gì cần trả lời
> trước khi hỏi AI. Viết bằng lời của bạn; câu trả lời chép sang `agent-skill/design.md` các mục 1–6.
> Gợi ý: quy trình bạn đã chạy thực tế (P-10 → P-17 cho 3 API) là nguyên liệu tốt nhất.

## P-60 · Mô tả thiết kế (bắt buộc trước khi xin phản biện)

Bản nháp có AI hỗ trợ, đối chiếu với design.md, Mermaid và pseudocode.

> **Trạng thái: CHỜ NGƯỜI LÀM BÀI XÁC NHẬN.** Cột "Trả lời của tôi" được điền ngày 2026-12-08 từ `agent-skill/design.md` (nguồn chính), đối chiếu thành phần và luồng với `diagram/generator.mmd` và `pseudocode.py`. Sửa bằng lời của bạn trước khi coi là câu trả lời chính thức.

| # | Câu hỏi | Trả lời của tôi | Mục design.md |
|---|---|---|---|
| D1 | Generator giải quyết vấn đề gì, cho ai, trong phạm vi nào (1 endpoint? REST JSON?) | Generator giúp tester biến đặc tả thành test case cho một endpoint REST/JSON mỗi lượt. Mỗi ca cần truy được về yêu cầu và có dữ liệu để chạy lại. | §1 |
| D2 | Input cụ thể: file gì, định dạng gì, ai cung cấp | Tôi cung cấp method, path, OpenAPI hoặc đặc tả API, SRS có mã FR/SEC và fixture. API có trạng thái cần cách tạo và reset dữ liệu. Response thực đã che thông tin nhạy cảm là đầu vào tùy chọn. | §2 |
| D3 | Output cụ thể: bảng TC (cột nào), Postman collection, ma trận truy vết… | Đầu ra gồm bảng Markdown/CSV, ma trận truy vết, danh sách khoảng trống và bản xuất Postman cho ca đã duyệt. Mỗi ca có ID, kỹ thuật, mã yêu cầu, tiền điều kiện, thao tác, kết quả kỳ vọng và căn cứ. | §2 |
| D4 | Các thành phần (tên + trách nhiệm 1 dòng). Mỗi thành phần phải có trên sơ đồ | Bộ đọc đặc tả trích yêu cầu (B). Bộ lập mô hình xác định lớp, biên và trạng thái (D). Bộ sinh ca và đối chiếu tạo dữ liệu và expected (E, G). Bộ kiểm độ phủ tìm ca trùng và mục thiếu (G, H). Tester duyệt và quyết định ca được xuất (C, I, K, L, M, N). | §3 |
| D5 | Thứ tự bước; bước nào ứng với kỹ thuật nào (EP/BVA, state, security, schema) | Tôi đọc giao diện và yêu cầu (P-10), dựng EP/BVA và bảng quyết định (P-11), cạnh trạng thái (P-12), kiểm tra phòng thủ (P-13) và schema (P-14). Sau đó sinh ca (P-15), rà trùng và lập ma trận phủ (P-16). Ca bổ sung ở P-17 được đối chiếu lại trước khi duyệt. | §4 |
| D6 | Điểm human-in-the-loop: dừng ở đâu, người duyệt cái gì, tiêu chí cho qua | Tôi duyệt ba lần. Lần đầu chốt yêu cầu và fixture. Lần hai xác nhận khoảng trống cần bổ sung. Lần cuối kiểm expected và khả năng tái lập fixture trước khi xuất Postman. | §4 |
| D7 | Chống hallucination: ràng buộc expected vào FR/SEC thế nào, xử lý chỗ SRS im lặng | Mỗi kết quả dùng để chấm phải truy được về yêu cầu hoặc đặc tả. Khi tài liệu chưa quy định mã lỗi hay schema, tôi ghi mẫu quan sát riêng và chấm phần hành vi nghiệp vụ đã có căn cứ. | §5 |
| D8 | Đo chất lượng: độ phủ (đếm theo gì), tỉ lệ VALID sau audit, số TC tự thêm | Tôi đo tỷ lệ FR/SEC được ca đã duyệt bao phủ, rồi đếm lớp tương đương, điểm biên và cạnh trạng thái theo mẫu số riêng. Tôi tính tỷ lệ VALID theo từng nhóm ca đã audit. Ca EXT tự viết và kết quả thực thi được thống kê riêng. | §5 |
| D9 | Giới hạn đã biết (vd không chạy được SUT, không biết dữ liệu thật) | Kết quả phụ thuộc vào đặc tả và khả năng dựng lại fixture. Đồng hồ thật có thể làm nhiễu ca sát biên. Response mẫu có thể phản ánh lỗi SUT, vì vậy tôi xác minh căn cứ và dữ liệu trước khi kết luận. | §6 |

Số liệu thực tế có thể dùng làm baseline cho D8 (điền sau khi audit xong):

| API | TC AI | VALID | INVALID | INCOMPLETE | TC tự thêm | Bug tìm được bởi TC AI / tự thêm |
|---|---|---|---|---|---|---|
| API1 | 40 | 7 | 0 | 33 | 0 (8 EXT có AI hỗ trợ: 3 đợt 1, 5 đợt 2, chưa tính) | TC AI: BUG-004 (TC-037), CAND-01 (P-17 TC-042) / tự viết: 0. EXT có AI hỗ trợ: CAND-02 (EXT-003, 004, 007) |
| API2 | 40 | 11 | 0 | 29 | 0 (9 EXT có AI hỗ trợ: 4 đợt 1, 5 đợt 2, chưa tính) | TC AI: BUG-001 (TC-001), BUG-002 (TC-018), BUG-003 một phần, CAND-01 (P-17 TC-041…043) / tự viết: 0 |
| API3 | 42 | 11 | 1 | 30 | 0 (9 EXT có AI hỗ trợ: 4 đợt 1, 5 đợt 2, chưa tính) | TC AI: CAND-04 (TC-019 chạy bản sửa G3-9) / tự viết: 0. EXT có AI hỗ trợ: CAND-03 (EXT-001) |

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
