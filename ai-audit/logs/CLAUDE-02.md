# Log CLAUDE-02

- Tool / model: Claude Code (VS Code extension) / Claude Opus 5.5 (claude-opus-5-5)
- Date: 2026-12-04 (Asia/Saigon)
- Bước HW: P-14 – thu response thật

## Prompt

```text
chạy SUT chạy, chạy capture_p14 giúp tôi
```

## AI output

Khởi động eshop-sut (commit 85af3ba), tạo đơn thử, chạy `capture_p14.mjs` với tài khoản demo trong SRS và MSSV 23120382: 12/12 response lưu ở `ai-audit/inputs/responses/` (token/mật khẩu đã che, giữ tên field). Điền status và Content-Type thật vào form P-14. Nêu các quan sát chưa kết luận: login trả `password`, JSON hỏng trả HTML stack trace, apply-coupon không token trả 200 và tính sai tiền, ca role user của API3 chưa cô lập được SEC-03.

## Nhận xét của tôi / chỉnh sửa

Dùng mẫu đã che dữ liệu để đối chiếu schema và status quan sát. Yêu cầu hợp đồng vẫn là căn cứ chính để chấm.
