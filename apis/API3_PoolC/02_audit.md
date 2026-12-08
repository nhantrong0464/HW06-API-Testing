# API3 – Audit bộ test case AI

| VALID | INVALID | INCOMPLETE | Tổng |
|---|---|---|---|
| 10 | 1 | 31 | 42 |

Nhãn đánh giá dự thảo gốc. Bản sửa là thiết kế đề xuất để chuẩn hóa fixture và oracle. Kết quả thực thi xem trong [báo cáo Newman](04_execution.md). Những ca review mã nguồn được kiểm bằng nguồn hoặc kết quả phân tích tĩnh.

| TC_ID | Yêu cầu | Ca kiểm thử | Nhãn | Căn cứ | Bản sửa |
|---|---|---|---|---|---|
| API3-TC-001 | FR-10 / FR-18 | Chuyển pending → confirmed | VALID | Cạnh nằm trong FR-10, vai trò admin theo FR-18 và có bước đọc lại. | — |
| API3-TC-002 | FR-10 / FR-18 | Chuyển pending → canceled | VALID | Cạnh nằm trong FR-10, vai trò admin theo FR-18 và có bước đọc lại. | — |
| API3-TC-003 | FR-10 / FR-18 | Chuyển confirmed → shipping | VALID | Cạnh nằm trong FR-10, vai trò admin theo FR-18 và có bước đọc lại. | — |
| API3-TC-004 | FR-10 / FR-18 | Chuyển confirmed → canceled | VALID | Cạnh nằm trong FR-10, vai trò admin theo FR-18 và có bước đọc lại. | — |
| API3-TC-005 | FR-10 / FR-18 | Chuyển shipping → delivered | VALID | Cạnh nằm trong FR-10, vai trò admin theo FR-18 và có bước đọc lại. | — |
| API3-TC-006 | FR-10 / FR-18 | Kiểm quy tắc pending → shipping | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-007 | FR-10 / FR-18 | Kiểm quy tắc pending → delivered | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-008 | FR-10 / FR-18 | Kiểm quy tắc confirmed → pending | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-009 | FR-10 / FR-18 | Kiểm quy tắc confirmed → delivered | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-010 | FR-10 / FR-18 | Kiểm quy tắc shipping → pending | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-011 | FR-10 / FR-18 | Kiểm quy tắc shipping → confirmed | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-012 | FR-10 / FR-18 | Kiểm quy tắc delivered → pending | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-013 | FR-10 / FR-18 | Kiểm quy tắc delivered → confirmed | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-014 | FR-10 / FR-18 | Kiểm quy tắc delivered → shipping | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-015 | FR-10 / FR-18 | Kiểm quy tắc delivered → canceled | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-016 | FR-10 / FR-18 | Kiểm quy tắc canceled → pending | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-017 | FR-10 / FR-18 | Kiểm quy tắc canceled → confirmed | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-018 | FR-10 / FR-18 | Kiểm quy tắc canceled → shipping | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-019 | FR-10 / FR-18 | Kiểm quy tắc canceled → delivered | INCOMPLETE | FR-10 yêu cầu lỗi và giữ trạng thái. Chỉ review guard chưa kiểm được hành vi qua HTTP. | Dựng đơn độc lập ở trạng thái nguồn. Gửi PUT bằng admin tới đích trong tiêu đề. Kỳ vọng bị từ chối và đọc lại thấy trạng thái nguồn. Ghi status thực đo. |
| API3-TC-020 | FR-10 / FR-18 | Làm rõ cạnh admin shipping → canceled | INCOMPLETE | FR-10 nêu user không được hủy khi shipping nhưng sơ đồ thiếu cạnh admin tương ứng. | Giữ ca ở trạng thái chờ thống nhất cạnh admin shipping → canceled. Chốt hợp đồng FR-10/FR-18 trước khi đặt oracle. |
| API3-TC-021 | FR-10 / FR-18 | Yêu cầu giữ nguyên pending | INCOMPLETE | FR-10 chưa nêu chính sách yêu cầu giữ nguyên trạng thái. | Dùng fixture đúng trạng thái nguồn, xác nhận đọc lại vẫn như cũ. Ghi status và sự kiện phát sinh. Chờ hợp đồng để chốt no-op hoặc lỗi. |
| API3-TC-022 | FR-10 / FR-18 | Yêu cầu giữ nguyên confirmed | INCOMPLETE | FR-10 chưa nêu chính sách yêu cầu giữ nguyên trạng thái. | Dùng fixture đúng trạng thái nguồn, xác nhận đọc lại vẫn như cũ. Ghi status và sự kiện phát sinh. Chờ hợp đồng để chốt no-op hoặc lỗi. |
| API3-TC-023 | FR-10 / FR-18 | Yêu cầu giữ nguyên shipping | INCOMPLETE | FR-10 chưa nêu chính sách yêu cầu giữ nguyên trạng thái. | Dùng fixture đúng trạng thái nguồn, xác nhận đọc lại vẫn như cũ. Ghi status và sự kiện phát sinh. Chờ hợp đồng để chốt no-op hoặc lỗi. |
| API3-TC-024 | FR-10 / FR-18 | Yêu cầu giữ nguyên delivered | INCOMPLETE | FR-10 chưa nêu chính sách yêu cầu giữ nguyên trạng thái. | Dùng fixture đúng trạng thái nguồn, xác nhận đọc lại vẫn như cũ. Ghi status và sự kiện phát sinh. Chờ hợp đồng để chốt no-op hoặc lỗi. |
| API3-TC-025 | FR-10 / FR-18 | Yêu cầu giữ nguyên canceled | INCOMPLETE | FR-10 chưa nêu chính sách yêu cầu giữ nguyên trạng thái. | Dùng fixture đúng trạng thái nguồn, xác nhận đọc lại vẫn như cũ. Ghi status và sự kiện phát sinh. Chờ hợp đồng để chốt no-op hoặc lỗi. |
| API3-TC-026 | FR-10 / FR-18 | Chuỗi pending → confirmed → shipping | VALID | Chuỗi gồm các cạnh FR-10 hợp lệ và kiểm trạng thái sau từng bước. | — |
| API3-TC-027 | FR-10 / FR-18 | Chuỗi pending → confirmed → canceled | VALID | Chuỗi gồm các cạnh FR-10 hợp lệ và kiểm trạng thái sau từng bước. | — |
| API3-TC-028 | FR-10 / FR-18 | Chuỗi confirmed → shipping → delivered | VALID | Chuỗi gồm các cạnh FR-10 hợp lệ và kiểm trạng thái sau từng bước. | — |
| API3-TC-029 | FR-10 / FR-18 | Thiếu trường status | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-030 | FR-10 / FR-18 | Status null | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-031 | FR-10 / FR-18 | Status rỗng | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-032 | FR-10 / FR-18 | Status sai kiểu | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-033 | FR-10 / FR-18 | Status sai chữ hoa thường | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-034 | FR-10 / FR-18 | Status có khoảng trắng | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-035 | FR-10 / FR-18 | Status Unicode | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-036 | FR-10 / FR-18 | Status quá dài để thăm dò | INCOMPLETE | FR-10 chỉ chấp nhận trạng thái trong enum. Oracle hiện tập trung vào đơn khác, bỏ sót đơn mục tiêu. | Dựng đơn pending đã xác nhận. Gửi đúng biến thể status. Kỳ vọng bị từ chối và đơn mục tiêu vẫn pending. Ghi status và error thực tế. |
| API3-TC-037 | FR-10 / FR-18 | ID chưa cấp | INCOMPLETE | FR-18 cập nhật đơn theo ID. P-14 đã có mẫu ID chưa cấp. | Xác minh ID chưa cấp và dùng admin với đích hợp lệ. Kỳ vọng 404 JSON có error theo baseline mẫu; đơn đối chứng giữ nguyên. |
| API3-TC-038 | FR-10 / FR-18 | ID bằng 0 | INCOMPLETE | FR-18 không nêu quy tắc phản hồi cụ thể cho lớp ID này. | Xác minh ID không trỏ tới đơn hợp lệ. Gửi với admin và status hợp lệ. Kỳ vọng không cập nhật đơn, đọc lại đơn đối chứng và ghi HTTP thực đo. |
| API3-TC-039 | FR-10 / FR-18 | ID dạng chữ | INCOMPLETE | FR-18 không nêu quy tắc phản hồi cụ thể cho lớp ID này. | Xác minh ID không trỏ tới đơn hợp lệ. Gửi với admin và status hợp lệ. Kỳ vọng không cập nhật đơn, đọc lại đơn đối chứng và ghi HTTP thực đo. |
| API3-TC-040 | SEC-02/03 | Guard yêu cầu JWT hợp lệ và role admin | VALID | SEC-02/03 yêu cầu đồng thời JWT hợp lệ và role admin. Phù hợp với review guard. | — |
| API3-TC-041 | SEC-05 | Truy vấn cập nhật dùng tham số bind | VALID | SEC-05 yêu cầu tham số hóa truy vấn. Review các lệnh đọc/cập nhật kiểm trực tiếp yêu cầu. | — |
| API3-TC-042 | FR-10 / FR-18 | Trạng thái đọc lại sau cạnh hợp lệ | INVALID | Cùng fixture, request và oracle đọc lại như API3-TC-001. Đếm riêng sẽ tăng độ phủ giả. | Gộp bước đọc lại vào TC-001. Dùng ID 042 để kiểm hợp đồng quan sát của response: 200 JSON và message chuỗi trong mẫu P-14, rồi đọc lại confirmed. |

Nguồn: [SRS](../../docs/spec/SRS_eshop_README.md), [API spec](../../docs/spec/api_specification.md), [P-14](../../ai-audit/inputs/P-14_responses.md) và [P-17](../../ai-audit/inputs/P-17_gap_confirmation.md).

## Ca P-17 chờ audit

Bộ AI hiện có 50 ID: 42 ca P-15 đã audit và 8 ca P-17 chờ audit. Tỷ lệ nhãn ở bảng tổng kết vẫn tính trên 42 ca gốc (mẫu số 122 cho cả bộ).

| TC_ID | Yêu cầu | Ca kiểm thử | Trạng thái |
|---|---|---|---|
| API3-TC-043 | FR-18 | ID là chuỗi số rất dài | CHƯA AUDIT |
| API3-TC-044 | FR-18 | ID số âm | CHƯA AUDIT |
| API3-TC-045 | FR-18 | ID số thập phân | CHƯA AUDIT |
| API3-TC-046 | FR-10 | Status kiểu boolean | CHƯA AUDIT |
| API3-TC-047 | FR-10 | Status kiểu mảng | CHƯA AUDIT |
| API3-TC-048 | FR-10 | Status kiểu object | CHƯA AUDIT |
| API3-TC-049 | FR-18 | Trường dư trong body | CHƯA AUDIT |
| API3-TC-050 | FR-18 | Body JSON với media type text/plain | CHƯA AUDIT |

## Ý kiến reviewer AI (P-20) – chấp nhận / bác bỏ

Claude Code chạy P-20 ngày 2026-12-08 trên toàn bộ bảng nhãn ở trên ([log](../../ai-audit/logs/P-20_r2.md)). AI không sửa bảng. Cột Quyết định và Lý do do người làm bài điền.

| # | TC | Nhận xét AI | Quyết định | Lý do |
|---|---|---|---|---|
| R3-1 | API3-TC-020 | Lý do INCOMPLETE là sơ đồ "thiếu cạnh admin shipping → canceled". FR-10 nói đơn "phải tuân theo sơ đồ", và FR-20 chỉ cho hủy khi `pending` hoặc `confirmed`. Không có cạnh nghĩa là cạnh cấm, nên expected "từ chối" suy được từ SRS như API3-TC-006…019. | | |
| R3-2 | API3-TC-021…025 | Lập luận giống R3-1: sơ đồ FR-10 không có vòng X → X. Nếu cạnh không có trong sơ đồ được coi là cấm ở TC-006…019 thì no-op cũng nên theo cùng quy tắc, hoặc ghi rõ vì sao no-op được đối xử khác. | | |
| R3-3 | API3-TC-040 | VALID dựa trên review guard. P-14 chưa có bằng chứng runtime cho SEC-03 (ca role user dùng cạnh no-op). Nhãn của ca review có thể giữ, nhưng không nên coi SEC-03 đã được kiểm qua API cho tới khi chạy API3-EXT-001. | | |
| R3-4 | API3-TC-041 | Review SEC-05 không thực thi qua API; tách khỏi tỉ lệ VALID của ca HTTP. | | |
| R3-5 | API3-TC-042 | INVALID vì trùng TC-001, nhưng bản sửa tái dùng ID 042 cho một ca mới. Nếu ca 042 được dùng lại thì không còn là INVALID trong tổng kết sau sửa. Cần ghi rõ con số 1 INVALID là của bản gốc. Tiêu chí trùng cũng cần áp dụng đều cho API1-TC-039/040 và API2-TC-039/040 (R1-9, R2-10). | | |
| R3-6 | API3-TC-003, API3-TC-005 | Tiền điều kiện "đơn fixture confirmed/shipping" cần chuỗi PUT hợp lệ trước đó. Nếu bước dựng dùng chính API đang kiểm thì lỗi ở cạnh trước làm hỏng ca sau. Nên ghi rõ thứ tự dựng và kiểm đọc lại sau mỗi bước (FR-10). | | |
| R3-7 | API3-TC-001…005, API3-TC-026…028 | Expected chỉ kiểm đơn đích. FR-18 cập nhật theo ID; nên đọc lại một đơn đối chứng để phát hiện cập nhật nhầm đơn (đã có ở API3-EXT-003). | | |
| R3-8 | API3-TC-029…036 | Lý do "Oracle hiện tập trung vào đơn khác" đúng với dòng P-15 ("không làm đổi đơn khác"). Bản sửa hợp lý. P-14 cho biết thêm `not_a_status` trả 400 với thông điệp chuyển trạng thái, có thể dùng làm baseline quan sát. | | |
| R3-9 | API3-TC-037 | P-14 có 404 `Order not found`. Lý do vẫn INCOMPLETE vì FR-18 không định nghĩa mã. Expected "không cập nhật đơn đối chứng" suy được từ FR-18; xem quy ước chung ở R1-8. | | |
