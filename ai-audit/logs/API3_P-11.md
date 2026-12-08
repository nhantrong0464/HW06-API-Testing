# Log API3 · P-11

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-11

## Prompt

```text
Dùng bảng P-10 của API3 để phân hoạch từng trường. Chọn đại diện, biên có tài liệu và mô tả trường hợp thăm dò.
```

## AI output

| Tham số | Lớp và giá trị đại diện | Kỳ vọng |
|---|---|---|
| id | C-I1 ID đơn fixture tồn tại, C-I2 ID hợp lệ về hình thức nhưng chưa được cấp | Đơn tồn tại có thể chuyển nếu đúng điều kiện. Status và thông báo cho ID chưa cấp chưa nêu. |
| id | C-I3 thiếu segment, C-I4 0/âm/số lẻ, C-I5 chữ/Unicode, C-I6 4096 ký tự | Không có cận ID theo tài liệu. Kiểm cách định tuyến và ghi nhận kết quả; thiếu segment có thể đi ngoài endpoint. |
| status | C-S1 từng giá trị của enum | Giá trị trong enum còn phải qua bảng chuyển FR-10. |
| status | C-S2 thiếu, C-S3 null, C-S4 rỗng, C-S5 số/mảng/object, C-S6 sai hoa/thường, C-S7 khoảng trắng, C-S8 Unicode, C-S9 chuỗi dài | Không có căn cứ cho chuyển hợp lệ khi không xác định được đích. Cách chuẩn hóa, mã và thông báo chưa nêu. |
| Authorization | C-A1 admin có JWT hợp lệ, C-A2 vắng JWT, C-A3 vai trò user thường | FR-12, SEC-02/03. Chỉ quyền admin được phép cập nhật qua endpoint này. |
| Content-Type | C-H1 JSON, C-H2 vắng/rỗng, C-H3 text/plain | JSON là cấu hình được mô tả. Ca khác thăm dò. |
| X-Student-Id | C-H4 MSSV đã cấu hình, C-H5 vắng/rỗng | Kiểm trước khi gửi theo HW06. |
| Body/query | C-Q1 thêm trường hoặc query ghi chú | Chính sách với trường dư chưa nêu. |

Enum dùng EP theo từng trạng thái thay vì BVA số. Cột tương ứng trạng thái cùng tên và các cạnh ngoài đồ thị cần kiểm bằng bảng P-12.

## Nhận xét của tôi / chỉnh sửa

Dùng các lớp kiểu, định dạng ID và giá trị status để rà độ phủ. Chỉ chấm mã HTTP cụ thể khi có căn cứ.
