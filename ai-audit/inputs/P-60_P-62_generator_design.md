# Đầu vào P-60, P-61, P-62 · Thiết kế AI test generator

> Thiết kế và sơ đồ phải do **bạn** tự đề ra (PROMPTS.md, nhóm 7). Form này chỉ liệt kê những gì cần trả lời
> trước khi hỏi AI. Viết bằng lời của bạn; câu trả lời chép sang `agent-skill/design.md` các mục 1–6.
> Gợi ý: quy trình bạn đã chạy thực tế (P-10 → P-17 cho 3 API) là nguyên liệu tốt nhất.

## P-60 · Mô tả thiết kế (bắt buộc trước khi xin phản biện)

| # | Câu hỏi | Trả lời của tôi | Mục design.md |
|---|---|---|---|
| D1 | Generator giải quyết vấn đề gì, cho ai, trong phạm vi nào (1 endpoint? REST JSON?) | | §1 |
| D2 | Input cụ thể: file gì, định dạng gì, ai cung cấp | | §2 |
| D3 | Output cụ thể: bảng TC (cột nào), Postman collection, ma trận truy vết… | | §2 |
| D4 | Các thành phần (tên + trách nhiệm 1 dòng). Mỗi thành phần phải có trên sơ đồ | | §3 |
| D5 | Thứ tự bước; bước nào ứng với kỹ thuật nào (EP/BVA, state, security, schema) | | §4 |
| D6 | Điểm human-in-the-loop: dừng ở đâu, người duyệt cái gì, tiêu chí cho qua | | §4 |
| D7 | Chống hallucination: ràng buộc expected vào FR/SEC thế nào, xử lý chỗ SRS im lặng | | §5 |
| D8 | Đo chất lượng: độ phủ (đếm theo gì), tỉ lệ VALID sau audit, số TC tự thêm | | §5 |
| D9 | Giới hạn đã biết (vd không chạy được SUT, không biết dữ liệu thật) | | §6 |

Số liệu thực tế có thể dùng làm baseline cho D8 (điền sau khi audit xong):

| API | TC AI | VALID | INVALID | INCOMPLETE | TC tự thêm | Bug tìm được bởi TC AI / tự thêm |
|---|---|---|---|---|---|---|
| API1 | 40 | | | | | |
| API2 | 40 | | | | | |
| API3 | 42 | | | | | |

- [ ] Sơ đồ đã tự vẽ, lưu trong `agent-skill/diagram/` (PNG + nguồn) — **trước** khi chạy P-60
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
