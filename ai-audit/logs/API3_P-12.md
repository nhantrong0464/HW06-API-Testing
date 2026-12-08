# Log API3 · P-12

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-12

## Prompt

```text
Lập mô hình trạng thái nghiệp vụ của API3, các cạnh và chuỗi hai bước có căn cứ. Ghi cách dựng fixture hợp lệ và các điểm chưa rõ.
```

## AI output

### Ma trận admin

**✓** = FR-10 cho phép. **✗** = không có cạnh được phép. **?** = cần làm rõ. **=** = cùng trạng thái, hợp đồng về no-op chưa nêu.

| Từ / Đến | pending | confirmed | shipping | delivered | canceled |
|---|---|---|---|---|---|
| pending | = | ✓ | ✗ | ✗ | ✓ |
| confirmed | ✗ | = | ✓ | ✗ | ✓ |
| shipping | ✗ | ✗ | = | ✓ | ? |
| delivered | ✗ | ✗ | ✗ | = | ✗ |
| canceled | ✗ | ✗ | ✗ | ✗ | = |

FR-10 mô tả admin có thể thao tác ở shipping, nhưng không vẽ cạnh shipping → canceled. Đánh dấu cần làm rõ kỳ vọng. User thường không có cạnh hợp lệ qua endpoint admin theo FR-12. Tuyến hủy đơn dành cho user là thao tác khác.

### Dựng fixture và truy vết

| Trạng thái đầu | Cách chuẩn bị hợp lệ |
|---|---|
| pending | Tài khoản thử có sản phẩm trong giỏ và checkout. Xác nhận đơn mới là pending. |
| confirmed | Đơn pending được admin xác nhận. |
| shipping | Đơn confirmed được admin chuyển sang shipping. |
| delivered | Đơn shipping được admin đánh dấu hoàn tất. |
| canceled | Admin hủy một đơn pending hoặc confirmed tùy nhánh đang kiểm. |

0-switch kiểm từng cạnh ✓ bằng đơn thử độc lập. Với mỗi ô ✗, kỳ vọng nghiệp vụ là thông báo phù hợp và giữ nguyên trạng thái đơn. Chuỗi 1-switch: pending → confirmed → shipping, pending → confirmed → canceled và confirmed → shipping → delivered. Đơn đã kết thúc phải vẫn ở trạng thái kết thúc khi đề nghị chuyển sang trạng thái khác. Các ô “=” cần ghi nhận kết quả thực tế hoặc làm rõ hợp đồng trước khi chốt expected.

## Nhận xét của tôi / chỉnh sửa

Dùng sơ đồ FR-10 làm căn cứ cho cạnh chuyển và trạng thái kết thúc. Đánh dấu riêng cạnh shipping → canceled và thao tác giữ nguyên trạng thái.
