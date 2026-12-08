# Log API2 · P-11

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-11

## Prompt

```text
Dùng bảng P-10 của API2 để phân hoạch từng trường. Chọn đại diện, biên có tài liệu và mô tả trường hợp thăm dò.
```

## AI output

| Tham số | Lớp và giá trị đại diện | Kỳ vọng |
|---|---|---|
| code | B-C1 tồn tại và hoạt động, B-C2 không có, B-C3 ngừng hoạt động | FR-09/C1. Từ chối mã không có hoặc không hoạt động. |
| code | B-C4 thiếu, B-C5 null, B-C6 rỗng, B-C7 số/mảng/object, B-C8 đổi hoa/thường, B-C9 khoảng trắng, B-C10 Unicode, B-C11 4096 ký tự | Khi không ánh xạ đến mã hợp lệ thì không giảm giá. Cách chuẩn hóa, cận độ dài và status chưa nêu. |
| total_amount | B-T1 SAVE10 tại 299999/300000/300001, B-T2 BIGBUY tại 499999/500000/500001 | FR-09/C3. Bằng ngưỡng và trên ngưỡng đủ điều kiện. |
| total_amount | B-T3 thiếu/null/rỗng, B-T4 chuỗi số/object, B-T5 âm/0, B-T6 số lẻ hoặc số lớn | Kiểm thử khoảng trống hợp đồng kiểu, cận và làm tròn; đối chiếu C3 khi có tổng xác định. |
| user_id | B-U1 danh tính khớp fixture, B-U2 thiếu, B-U3 null/rỗng, B-U4 chuỗi/số lẻ, B-U5 ID ngoài miền hoặc khác tài khoản | Kỳ vọng C5 được đánh giá theo tài khoản đã xác thực; chưa chốt xử lý trường body. |
| Authorization | B-A1 JWT hợp lệ, B-A2 vắng | C4. JWT hợp lệ là tiền điều kiện; vắng JWT không đáp ứng C4. |
| Content-Type | B-H1 JSON, B-H2 vắng/rỗng, B-H3 text/plain | JSON là cấu hình API spec. Mã lỗi và chính sách parser chưa nêu. |
| X-Student-Id | B-H4 đúng MSSV, B-H5 trống hoặc biến chưa phân giải | Kiểm cấu hình HW06 trước khi gửi. |
| Body/query | B-Q1 trường thừa hoặc query thừa là dữ liệu thông thường | Thăm dò chính sách chấp nhận trường dư. |

Cận nghiệp vụ bổ sung gồm thời điểm ngay trước/bằng/sau hạn C2 và số lượt `max−1/max/max+1` của C5. Dùng fixture có ngày và số lượt xác định. FR-09 không quy định một lần xem trước giảm giá có ghi nhận lượt dùng hay không.

## Nhận xét của tôi / chỉnh sửa

Giữ các điểm ngay dưới, đúng và trên ngưỡng. Kiểm thêm giá trị tiền để phân biệt lỗi ngưỡng với lỗi công thức.
