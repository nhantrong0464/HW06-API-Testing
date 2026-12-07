# Đầu vào P-20 và P-25 · Nhãn audit + TC tự viết

> Nhãn audit là quyết định của **bạn** (PROMPTS.md, quy tắc 5). AI ở P-20 chỉ phản biện nhãn đã có.

## P-20 · Nhãn audit

Nơi điền: bảng "Chi tiết" trong

- `apis/API1_PoolA/02_audit.md` (40 TC)
- `apis/API2_PoolB/02_audit.md` (40 TC)
- `apis/API3_PoolC/02_audit.md` (42 TC)

TC_ID, Req, Title đã chép sẵn từ `01_generate.md`. Bạn điền 3 cột còn lại.

### Quy ước nhãn (chốt trước khi gán, sửa nếu bạn hiểu khác)

| Nhãn | Dùng khi | Lý do tối thiểu phải có |
|---|---|---|
| VALID | Expected khớp SRS, tiền điều kiện đủ, chạy được qua API | FR/SEC căn cứ |
| INVALID | Expected trái SRS, kiểm sai yêu cầu, hoặc không thể thực thi qua API | FR/SEC bị hiểu sai + bản sửa |
| INCOMPLETE | Đúng hướng nhưng thiếu tiền điều kiện, expected mơ hồ ("4xx (giả định)"), thiếu dữ liệu | Thiếu gì + bản sửa |

### Sẵn sàng chạy P-20 khi

- [ ] API1: 40/40 dòng có nhãn và lý do
- [ ] API2: 40/40 dòng có nhãn và lý do
- [ ] API3: 42/42 dòng có nhãn và lý do
- [ ] Mỗi dòng INVALID/INCOMPLETE có cột "Bản sửa"
- [ ] Bảng "Tổng kết" đã đếm lại

### Đoạn dán vào prompt P-20

Dán **một API mỗi lần**: toàn bộ bảng "Chi tiết" của `02_audit.md` đó. Sau khi có phản hồi, ghi chấp nhận / bác bỏ vào mục "Ý kiến reviewer AI (P-20)" của cùng file.

## P-25 · TC tự viết

Nơi điền: `apis/API{n}_*/03_extend.md` (≥ 5 TC mỗi API, **tự viết**, không nhờ AI sinh).

### Sẵn sàng chạy P-25 khi

- [ ] API1: ≥ 5 dòng EXT có Technique, Req, Request, Expected
- [ ] API2: ≥ 5 dòng EXT
- [ ] API3: ≥ 5 dòng EXT
- [ ] Mỗi TC đã đối chiếu: không trùng TC nào trong 01_generate.md (ghi TC gần nhất nếu có)
- [ ] Cột "Vì sao AI bỏ sót" đã có **dự đoán của bạn** trước khi hỏi AI (để so sánh sau)

### Đoạn dán vào prompt P-25

Dán bảng `03_extend.md` của một API, kèm 1 dòng bối cảnh: prompt P-10..P-17 đã cung cấp cho AI những gì (spec, SRS, bảng đã chỉnh).
