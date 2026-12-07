# Chọn API

| Pool | API | FR | SEC | Lý do chọn |
|---|---|---|---|---|
| A | `POST /api/login` | FR-02 | SEC-01, SEC-05 | Có hai trường đầu vào, quy tắc khóa sau ba lần sai liên tiếp và mốc 30 giây. API spec nêu hai trường kết quả `token` và `user`. |
| B | `POST /api/apply-coupon` | FR-09 | SEC-02, SEC-05 | Có nhiều điều kiện độc lập, ngưỡng tổng đơn, giới hạn lượt dùng và công thức giảm giá theo loại mã. |
| C | `PUT /api/admin/orders/:id/status` | FR-10, FR-12, FR-18 | SEC-02, SEC-03, SEC-05 | Có năm trạng thái đơn hàng, các cạnh chuyển và hai trạng thái kết thúc. Endpoint yêu cầu quyền admin. |

- Bộ ba đã được người làm bài chốt.
- [ ] Đã đối chiếu bộ ba với các thành viên trong nhóm. Chờ thông tin bộ API của các thành viên.
