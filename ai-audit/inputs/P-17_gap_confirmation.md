# Đầu vào P-17 · Xác nhận lỗ hổng độ phủ

> Danh sách dưới chép từ mục "Khoảng trống và trường hợp phủ yếu" (P-16) trong `apis/*/01_generate.md`.
> **Bạn** quyết định từng mục: `Thiếu thật` (đưa vào P-17), `Bác bỏ` (đã phủ / ngoài phạm vi) hoặc `Hoãn` (chờ fixture, chờ response thật).
> Chỉ các mục `Thiếu thật` được dán vào `[liệt kê]` của P-17. Cột Căn cứ phải trích FR/SEC hoặc TC_ID.

## API1 · `POST /api/login` (hiện 40 TC)

| # | Hạng mục P-16 nêu | Quyết định | Căn cứ / TC liên quan | Số TC dự kiến |
|---|---|---|---|---|
| G1-1 | EP-12, EP-21 chỉ nằm trong fixture hợp lệ EP-01, chưa có TC riêng | | | |
| G1-2 | EP-25–EP-27 (X-Student-Id) kiểm ở cấu hình, chưa có TC HTTP | | | |
| G1-3 | Tách ca Content-Type vắng / rỗng (EP-22) | | | |
| G1-4 | Mốc sát hết khóa 30 s (FR-02) khi có đồng hồ đủ chính xác | | | |
| G1-5 | Quy tắc response lỗi chưa xác nhận (phụ thuộc P-14) | | | |

## API2 · `POST /api/apply-coupon` (hiện 40 TC)

| # | Hạng mục P-16 nêu | Quyết định | Căn cứ / TC liên quan | Số TC dự kiến |
|---|---|---|---|---|
| G2-1 | B-U5: kiểm tra phòng thủ liên kết danh tính (`user_id` khác JWT) | | | |
| G2-2 | B-H2 / B-H3 / B-Q1 phủ yếu | | | |
| G2-3 | Thời điểm hết hạn chính xác (`expired_at`, múi giờ) | | | |
| G2-4 | Fixture chứng minh cách cập nhật lượt dùng mã (C5) | | | |

## API3 · `PUT /api/admin/orders/:id/status` (hiện 42 TC)

| # | Hạng mục P-16 nêu | Quyết định | Căn cứ / TC liên quan | Số TC dự kiến |
|---|---|---|---|---|
| G3-1 | C-I3 chưa có TC độc lập | | | |
| G3-2 | C-I6 chưa có TC độc lập | | | |
| G3-3 | id số lẻ / âm (chỉ nêu ở P-11) | | | |
| G3-4 | status kiểu boolean / mảng / object | | | |
| G3-5 | Trường dư trong body, media type sai | | | |
| G3-6 | Giá trị cấu hình X-Student-Id | | | |
| G3-7 | Ô shipping → canceled cho admin: chưa đủ căn cứ SRS | | | |
| G3-8 | Các no-op (X → X) và mã lỗi chưa đủ căn cứ | | | |
| G3-9 | Expected của cạnh cấm còn ở dạng "review guard" | | | |

## Hạng mục tôi tự phát hiện thêm (không có trong P-16)

| # | API | Hạng mục | Căn cứ |
|---|---|---|---|
| | | | |

## Đoạn dán vào prompt P-17

```
API{n}, các hạng mục đã xác nhận là thiếu:
- G?-?: <mô tả> — căn cứ <FR/SEC>, cần <số> TC
```
