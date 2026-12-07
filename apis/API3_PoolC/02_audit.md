# API3 – Bước 2: Audit (human review)

## Tổng kết
| VALID | INVALID | INCOMPLETE | Tổng |
|---|---|---|---|
|  |  |  |  |

## Chi tiết
| TC_ID | Req | Title | Nhãn (VALID/INVALID/INCOMPLETE) | Lý do (trích FR/SEC) | Bản sửa |
|---|---|---|---|---|---|
| API3-TC-001 | FR-10 / FR-18 | Chuyển pending → confirmed | | | |
| API3-TC-002 | FR-10 / FR-18 | Chuyển pending → canceled | | | |
| API3-TC-003 | FR-10 / FR-18 | Chuyển confirmed → shipping | | | |
| API3-TC-004 | FR-10 / FR-18 | Chuyển confirmed → canceled | | | |
| API3-TC-005 | FR-10 / FR-18 | Chuyển shipping → delivered | | | |
| API3-TC-006 | FR-10 / FR-18 | Kiểm quy tắc pending → shipping | | | |
| API3-TC-007 | FR-10 / FR-18 | Kiểm quy tắc pending → delivered | | | |
| API3-TC-008 | FR-10 / FR-18 | Kiểm quy tắc confirmed → pending | | | |
| API3-TC-009 | FR-10 / FR-18 | Kiểm quy tắc confirmed → delivered | | | |
| API3-TC-010 | FR-10 / FR-18 | Kiểm quy tắc shipping → pending | | | |
| API3-TC-011 | FR-10 / FR-18 | Kiểm quy tắc shipping → confirmed | | | |
| API3-TC-012 | FR-10 / FR-18 | Kiểm quy tắc delivered → pending | | | |
| API3-TC-013 | FR-10 / FR-18 | Kiểm quy tắc delivered → confirmed | | | |
| API3-TC-014 | FR-10 / FR-18 | Kiểm quy tắc delivered → shipping | | | |
| API3-TC-015 | FR-10 / FR-18 | Kiểm quy tắc delivered → canceled | | | |
| API3-TC-016 | FR-10 / FR-18 | Kiểm quy tắc canceled → pending | | | |
| API3-TC-017 | FR-10 / FR-18 | Kiểm quy tắc canceled → confirmed | | | |
| API3-TC-018 | FR-10 / FR-18 | Kiểm quy tắc canceled → shipping | | | |
| API3-TC-019 | FR-10 / FR-18 | Kiểm quy tắc canceled → delivered | | | |
| API3-TC-020 | FR-10 / FR-18 | Làm rõ cạnh admin shipping → canceled | | | |
| API3-TC-021 | FR-10 / FR-18 | Yêu cầu giữ nguyên pending | | | |
| API3-TC-022 | FR-10 / FR-18 | Yêu cầu giữ nguyên confirmed | | | |
| API3-TC-023 | FR-10 / FR-18 | Yêu cầu giữ nguyên shipping | | | |
| API3-TC-024 | FR-10 / FR-18 | Yêu cầu giữ nguyên delivered | | | |
| API3-TC-025 | FR-10 / FR-18 | Yêu cầu giữ nguyên canceled | | | |
| API3-TC-026 | FR-10 / FR-18 | Chuỗi pending → confirmed → shipping | | | |
| API3-TC-027 | FR-10 / FR-18 | Chuỗi pending → confirmed → canceled | | | |
| API3-TC-028 | FR-10 / FR-18 | Chuỗi confirmed → shipping → delivered | | | |
| API3-TC-029 | FR-10 / FR-18 | Thiếu trường status | | | |
| API3-TC-030 | FR-10 / FR-18 | Status null | | | |
| API3-TC-031 | FR-10 / FR-18 | Status rỗng | | | |
| API3-TC-032 | FR-10 / FR-18 | Status sai kiểu | | | |
| API3-TC-033 | FR-10 / FR-18 | Status sai chữ hoa thường | | | |
| API3-TC-034 | FR-10 / FR-18 | Status có khoảng trắng | | | |
| API3-TC-035 | FR-10 / FR-18 | Status Unicode | | | |
| API3-TC-036 | FR-10 / FR-18 | Status quá dài để thăm dò | | | |
| API3-TC-037 | FR-10 / FR-18 | ID chưa cấp | | | |
| API3-TC-038 | FR-10 / FR-18 | ID bằng 0 | | | |
| API3-TC-039 | FR-10 / FR-18 | ID dạng chữ | | | |
| API3-TC-040 | SEC-02/03 | Guard yêu cầu JWT hợp lệ và role admin | | | |
| API3-TC-041 | SEC-05 | Truy vấn cập nhật dùng tham số bind | | | |
| API3-TC-042 | FR-10 / FR-18 | Trạng thái đọc lại sau cạnh hợp lệ | | | |

## Ý kiến reviewer AI (P-20) – chấp nhận / bác bỏ
| Nhận xét AI | Quyết định | Lý do |
|---|---|---|
