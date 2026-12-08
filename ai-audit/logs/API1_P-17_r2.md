# Log API1 · P-17 (chạy lại)

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date & time: 2026-12-08 14:32 +07:00 (Asia/Saigon)
- Bước HW: P-17
- Chạy lại: thay cho bản ngày 2026-12-03 đang chờ đầu vào.

## Prompt

```text
Chỉ bổ sung test cho các hạng mục sau (đã được tôi xác nhận là thiếu): [G1-3 Content-Type vắng và rỗng (1 ca); G1-5 Hợp đồng lỗi response, thêm một ca lỗi parser HTML và sửa oracle API1-TC-003/015 (1 ca)].
Giữ nguyên định dạng bảng và đánh số tiếp theo.
```

## AI output

| TC_ID | Kỹ thuật | Yêu cầu | Tên | Tiền điều kiện | Method và endpoint | Headers | Request hoặc thao tác | Status | Expected body/schema |
|---|---|---|---|---|---|---|---|---|---|
| API1-TC-041 | EP | FR-02 | Content-Type rỗng | Tài khoản thử đang mở. Tắt tự động thêm Content-Type. Request đối chứng dùng `application/json`. | `POST /api/login` | Content-Type: (giá trị rỗng); X-Student-Id: {{studentId}} | Body login hợp lệ, header Content-Type có mặt nhưng rỗng | Chưa xác định | Characterization: ghi status, media type và có/không token. Nếu không phải 200 thì body không có `token`. Đối chứng JSON vẫn trả 200 và token. |
| API1-TC-042 | Schema / Security | FR-02 | Lỗi parser JSON không lộ chi tiết | Tài khoản thử đang mở | `POST /api/login` | Content-Type: application/json; X-Student-Id: {{studentId}} | Raw body `{"email":` (JSON thiếu dấu đóng) | 400 | Content-Type JSON, khớp schema lỗi §1.5. Không có `token`, không có stack trace, tên lớp lỗi hay đường dẫn tệp. |

Chỉnh sửa ca hiện có theo G1-5 (giữ nguyên ID, không tính thêm): API1-TC-003 và API1-TC-015 đổi Status từ `4xx (giả định)` thành `401` và Expected thành `error = "Invalid email or password"`, không có `token`, khớp schema lỗi. Căn cứ: P-14 và FR-02 (thông báo lỗi không lộ nguyên nhân).

Lưu ý trùng lặp cho người duyệt: API1-TC-041 trùng mục tiêu với API1-EXT-002, API1-TC-042 trùng với API1-EXT-001 trong [03_extend.md](../../apis/API1_PoolA/03_extend.md). Cần chọn giữ một bên để không đếm hai lần.

Tổng sau P-17: 40 ca P-15 + 2 ca đề xuất = 42 ID. Hai ca mới chưa có nhãn audit.

## Nhận xét của tôi / chỉnh sửa

Quyết định ngày 2026-12-08: giữ API1-TC-041/042, bỏ API1-EXT-002/001 khỏi số đếm EXT; bước đối chứng hữu ích từ ca EXT đã gộp vào ca P-17. Ca P-17 mới có trạng thái CHƯA AUDIT, không tính vào mẫu số 122.
