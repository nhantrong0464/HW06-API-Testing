# API1 – Bước 2: Audit (human review)

## Tổng kết
| VALID | INVALID | INCOMPLETE | Tổng |
|---|---|---|---|
|  |  |  |  |

## Chi tiết
| TC_ID | Req | Title | Nhãn (VALID/INVALID/INCOMPLETE) | Lý do (trích FR/SEC) | Bản sửa |
|---|---|---|---|---|---|
| API1-TC-001 | FR-02 | Đăng nhập bằng thông tin hợp lệ | | | |
| API1-TC-002 | FR-02 | Email chưa đăng ký | | | |
| API1-TC-003 | FR-02 | Thiếu email | | | |
| API1-TC-004 | FR-02 | Email null | | | |
| API1-TC-005 | FR-02 | Email rỗng | | | |
| API1-TC-006 | FR-02 | Email kiểu số | | | |
| API1-TC-007 | FR-02 | Email kiểu boolean | | | |
| API1-TC-008 | FR-02 | Email kiểu mảng | | | |
| API1-TC-009 | FR-02 | Email kiểu đối tượng | | | |
| API1-TC-010 | FR-02 | Email thiếu phần miền | | | |
| API1-TC-011 | FR-02 | Email có khoảng trắng biên | | | |
| API1-TC-012 | FR-02 | Thay case phần local của email | | | |
| API1-TC-013 | FR-02 | Email tiếng Việt | | | |
| API1-TC-014 | FR-02 | Email dài 4096 ký tự ở phần local | | | |
| API1-TC-015 | FR-02 | Mật khẩu sai | | | |
| API1-TC-016 | FR-02 | Thiếu mật khẩu | | | |
| API1-TC-017 | FR-02 | Mật khẩu null | | | |
| API1-TC-018 | FR-02 | Mật khẩu rỗng | | | |
| API1-TC-019 | FR-02 | Mật khẩu kiểu số | | | |
| API1-TC-020 | FR-02 | Mật khẩu kiểu boolean | | | |
| API1-TC-021 | FR-02 | Mật khẩu kiểu mảng | | | |
| API1-TC-022 | FR-02 | Mật khẩu kiểu đối tượng | | | |
| API1-TC-023 | FR-02 | Mật khẩu tiếng Việt khớp fixture | | | |
| API1-TC-024 | FR-02 | Mật khẩu có khoảng trắng biên | | | |
| API1-TC-025 | FR-02 | Mật khẩu rất dài | | | |
| API1-TC-026 | FR-02 | Body JSON thiếu Content-Type | | | |
| API1-TC-027 | FR-02 | Body JSON với media type text/plain | | | |
| API1-TC-028 | FR-02 | Media type có charset UTF-8 | | | |
| API1-TC-029 | FR-02 | Tuyến đăng nhập không cần Authorization | | | |
| API1-TC-030 | FR-02 | Đăng nhập có sẵn token hợp lệ | | | |
| API1-TC-031 | FR-02 | Body có trường ghi chú | | | |
| API1-TC-032 | FR-02 | Query có tham số ghi chú | | | |
| API1-TC-033 | FR-02 | Vẫn mở sau hai lần sai | | | |
| API1-TC-034 | FR-02 | Còn khóa ở khoảng giây 29 | | | |
| API1-TC-035 | FR-02 | Mở lại sau mốc 30 giây | | | |
| API1-TC-036 | FR-02 | Lượt đúng ngắt chuỗi sai | | | |
| API1-TC-037 | SEC-01 | Response không chứa dữ liệu mật khẩu | | | |
| API1-TC-038 | SEC-05 | Truy vấn đăng nhập dùng tham số bind | | | |
| API1-TC-039 | FR-02 | Content-Type phản hồi thành công | | | |
| API1-TC-040 | FR-02 | Kiểu của token | | | |

## Ý kiến reviewer AI (P-20) – chấp nhận / bác bỏ
| Nhận xét AI | Quyết định | Lý do |
|---|---|---|
