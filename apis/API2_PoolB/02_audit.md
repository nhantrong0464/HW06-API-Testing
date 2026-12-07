# API2 – Bước 2: Audit (human review)

## Tổng kết
| VALID | INVALID | INCOMPLETE | Tổng |
|---|---|---|---|
|  |  |  |  |

## Chi tiết
| TC_ID | Req | Title | Nhãn (VALID/INVALID/INCOMPLETE) | Lý do (trích FR/SEC) | Bản sửa |
|---|---|---|---|---|---|
| API2-TC-001 | FR-09 | Áp mã phần trăm còn hạn | | | |
| API2-TC-002 | FR-09 | Mã không tồn tại | | | |
| API2-TC-003 | FR-09 | Mã bị vô hiệu hóa | | | |
| API2-TC-004 | FR-09 | Thiếu code | | | |
| API2-TC-005 | FR-09 | Code null | | | |
| API2-TC-006 | FR-09 | Code rỗng | | | |
| API2-TC-007 | FR-09 | Code số | | | |
| API2-TC-008 | FR-09 | Code mảng | | | |
| API2-TC-009 | FR-09 | Code đối tượng | | | |
| API2-TC-010 | FR-09 | Code đổi hoa thường | | | |
| API2-TC-011 | FR-09 | Code có khoảng trắng | | | |
| API2-TC-012 | FR-09 | Code Unicode | | | |
| API2-TC-013 | FR-09 | Code dài | | | |
| API2-TC-014 | FR-09 | SAVE10 với tổng 299999 | | | |
| API2-TC-015 | FR-09 | SAVE10 với tổng 300000 | | | |
| API2-TC-016 | FR-09 | SAVE10 với tổng 300001 | | | |
| API2-TC-017 | FR-09 | BIGBUY với tổng 499999 | | | |
| API2-TC-018 | FR-09 | BIGBUY với tổng 500000 | | | |
| API2-TC-019 | FR-09 | BIGBUY với tổng 500001 | | | |
| API2-TC-020 | FR-09 | Thiếu tổng đơn | | | |
| API2-TC-021 | FR-09 | Tổng đơn null | | | |
| API2-TC-022 | FR-09 | Tổng đơn rỗng | | | |
| API2-TC-023 | FR-09 | Tổng đơn là chuỗi số | | | |
| API2-TC-024 | FR-09 | Tổng đơn sai kiểu object | | | |
| API2-TC-025 | FR-09 | Tổng đơn bằng 0 | | | |
| API2-TC-026 | FR-09 | Tổng đơn âm | | | |
| API2-TC-027 | FR-09 | Tổng đơn dạng số lẻ | | | |
| API2-TC-028 | FR-09 | Thiếu user_id | | | |
| API2-TC-029 | FR-09 | user_id null | | | |
| API2-TC-030 | FR-09 | user_id là chuỗi | | | |
| API2-TC-031 | FR-09 | Mã còn hạn | | | |
| API2-TC-032 | FR-09 | Mã hết hạn | | | |
| API2-TC-033 | FR-09 | Mã đúng thời điểm hết hạn | | | |
| API2-TC-034 | FR-09 | Còn một lượt | | | |
| API2-TC-035 | FR-09 | Hết lượt | | | |
| API2-TC-036 | FR-09 | Dùng lượt cuối rồi áp lại | | | |
| API2-TC-037 | SEC-02 | Guard đánh giá C4 | | | |
| API2-TC-038 | SEC-05 | Truy vấn mã dùng tham số bind | | | |
| API2-TC-039 | FR-09 | Hai trường tiền đúng kiểu | | | |
| API2-TC-040 | FR-09 | Media type kết quả | | | |

## Ý kiến reviewer AI (P-20) – chấp nhận / bác bỏ
| Nhận xét AI | Quyết định | Lý do |
|---|---|---|
