# API2 – Audit bộ test case AI

| VALID | INVALID | INCOMPLETE | Tổng |
|---|---|---|---|
| 11 | 0 | 29 | 40 |

Nhãn đánh giá dự thảo gốc. Bản sửa là thiết kế đề xuất để chuẩn hóa fixture và oracle. Kết quả thực thi xem trong [báo cáo Newman](04_execution.md). Những ca review mã nguồn được kiểm bằng nguồn hoặc kết quả phân tích tĩnh.

| TC_ID | Yêu cầu | Ca kiểm thử | Nhãn | Căn cứ | Bản sửa |
|---|---|---|---|---|---|
| API2-TC-001 | FR-09 | Áp mã phần trăm còn hạn | INCOMPLETE | FR-09 nêu 5 điều kiện và công thức. Tiền điều kiện hiện thiếu JWT. | Bổ sung JWT user hợp lệ, mã SAVE10 còn hạn, còn lượt. Với 400000, kỳ vọng 40000 và 360000. |
| API2-TC-002 | FR-09 | Mã không tồn tại | INCOMPLETE | FR-09 C1 yêu cầu không áp mã. P-14 xác nhận mã HTTP cho mẫu mã vắng. | Cô lập C1 bằng JWT hợp lệ và tổng đạt ngưỡng. Kỳ vọng 404 JSON có error, không có kết quả áp mã. |
| API2-TC-003 | FR-09 | Mã bị vô hiệu hóa | VALID | FR-09 yêu cầu toàn bộ các điều kiện C1–C5 cùng đạt. Ca này cô lập một điều kiện không đạt. | — |
| API2-TC-004 | FR-09 | Thiếu code | INCOMPLETE | C1 yêu cầu mã hoạt động. FR-09 chưa quy định status cho lớp đầu vào này. | Dùng JWT hợp lệ và tổng đạt ngưỡng, chỉ thay code. Yêu cầu không có kết quả áp mã hợp lệ. Ghi status thực đo. |
| API2-TC-005 | FR-09 | Code null | INCOMPLETE | C1 yêu cầu mã hoạt động. FR-09 chưa quy định status cho lớp đầu vào này. | Dùng JWT hợp lệ và tổng đạt ngưỡng, chỉ thay code. Yêu cầu không có kết quả áp mã hợp lệ. Ghi status thực đo. |
| API2-TC-006 | FR-09 | Code rỗng | INCOMPLETE | C1 yêu cầu mã hoạt động. FR-09 chưa quy định status cho lớp đầu vào này. | Dùng JWT hợp lệ và tổng đạt ngưỡng, chỉ thay code. Yêu cầu không có kết quả áp mã hợp lệ. Ghi status thực đo. |
| API2-TC-007 | FR-09 | Code số | INCOMPLETE | C1 yêu cầu mã hoạt động. FR-09 chưa quy định status cho lớp đầu vào này. | Dùng JWT hợp lệ và tổng đạt ngưỡng, chỉ thay code. Yêu cầu không có kết quả áp mã hợp lệ. Ghi status thực đo. |
| API2-TC-008 | FR-09 | Code mảng | INCOMPLETE | C1 yêu cầu mã hoạt động. FR-09 chưa quy định status cho lớp đầu vào này. | Dùng JWT hợp lệ và tổng đạt ngưỡng, chỉ thay code. Yêu cầu không có kết quả áp mã hợp lệ. Ghi status thực đo. |
| API2-TC-009 | FR-09 | Code đối tượng | INCOMPLETE | C1 yêu cầu mã hoạt động. FR-09 chưa quy định status cho lớp đầu vào này. | Dùng JWT hợp lệ và tổng đạt ngưỡng, chỉ thay code. Yêu cầu không có kết quả áp mã hợp lệ. Ghi status thực đo. |
| API2-TC-010 | FR-09 | Code đổi hoa thường | INCOMPLETE | C1 không quy định chuẩn hóa code và chiều dài tối đa. | Dùng một fixture mã tồn tại và một mã vắng mặt làm đối chứng. Ghi code thực gửi, status và kết quả có áp mã hay không. |
| API2-TC-011 | FR-09 | Code có khoảng trắng | INCOMPLETE | C1 không quy định chuẩn hóa code và chiều dài tối đa. | Dùng một fixture mã tồn tại và một mã vắng mặt làm đối chứng. Ghi code thực gửi, status và kết quả có áp mã hay không. |
| API2-TC-012 | FR-09 | Code Unicode | INCOMPLETE | C1 không quy định chuẩn hóa code và chiều dài tối đa. | Dùng một fixture mã tồn tại và một mã vắng mặt làm đối chứng. Ghi code thực gửi, status và kết quả có áp mã hay không. |
| API2-TC-013 | FR-09 | Code dài | INCOMPLETE | C1 không quy định chuẩn hóa code và chiều dài tối đa. | Dùng một fixture mã tồn tại và một mã vắng mặt làm đối chứng. Ghi code thực gửi, status và kết quả có áp mã hay không. |
| API2-TC-014 | FR-09 | SAVE10 với tổng 299999 | VALID | FR-09 yêu cầu toàn bộ các điều kiện C1–C5 cùng đạt. Ca này cô lập một điều kiện không đạt. | — |
| API2-TC-015 | FR-09 | SAVE10 với tổng 300000 | INCOMPLETE | C3 là so sánh ≥. Giá trị 300000 cho kết quả nguyên nên oracle làm tròn không cần thiết. | Với SAVE10 và cả C1/C2/C4/C5 đạt, kỳ vọng 30000 và 270000. |
| API2-TC-016 | FR-09 | SAVE10 với tổng 300001 | INCOMPLETE | C3 có oracle rõ. FR-09 chưa quy định làm tròn số lẻ. | Kỳ vọng được áp mã với tổng 300001. Giá trị tính thô giảm 30000,1. Ghi giá trị trả về và chờ duyệt chính sách làm tròn trước khi assert số chính xác. |
| API2-TC-017 | FR-09 | BIGBUY với tổng 499999 | VALID | FR-09 yêu cầu toàn bộ các điều kiện C1–C5 cùng đạt. Ca này cô lập một điều kiện không đạt. | — |
| API2-TC-018 | FR-09 | BIGBUY với tổng 500000 | VALID | C3 chấp nhận tổng bằng hoặc trên ngưỡng. BIGBUY là giảm cố định 50000. | — |
| API2-TC-019 | FR-09 | BIGBUY với tổng 500001 | VALID | C3 chấp nhận tổng bằng hoặc trên ngưỡng. BIGBUY là giảm cố định 50000. | — |
| API2-TC-020 | FR-09 | Thiếu tổng đơn | INCOMPLETE | FR-09 C3 dùng tổng dạng số. Spec chưa định nghĩa coercion và đơn vị làm tròn. | Giữ JWT, code và lượt hợp lệ. Tách một biến thể total_amount mỗi request. Ghi giá trị server xử lý và kết quả, chờ contract typing để đặt status. |
| API2-TC-021 | FR-09 | Tổng đơn null | INCOMPLETE | FR-09 C3 dùng tổng dạng số. Spec chưa định nghĩa coercion và đơn vị làm tròn. | Giữ JWT, code và lượt hợp lệ. Tách một biến thể total_amount mỗi request. Ghi giá trị server xử lý và kết quả, chờ contract typing để đặt status. |
| API2-TC-022 | FR-09 | Tổng đơn rỗng | INCOMPLETE | FR-09 C3 dùng tổng dạng số. Spec chưa định nghĩa coercion và đơn vị làm tròn. | Giữ JWT, code và lượt hợp lệ. Tách một biến thể total_amount mỗi request. Ghi giá trị server xử lý và kết quả, chờ contract typing để đặt status. |
| API2-TC-023 | FR-09 | Tổng đơn là chuỗi số | INCOMPLETE | FR-09 C3 dùng tổng dạng số. Spec chưa định nghĩa coercion và đơn vị làm tròn. | Giữ JWT, code và lượt hợp lệ. Tách một biến thể total_amount mỗi request. Ghi giá trị server xử lý và kết quả, chờ contract typing để đặt status. |
| API2-TC-024 | FR-09 | Tổng đơn sai kiểu object | INCOMPLETE | FR-09 C3 dùng tổng dạng số. Spec chưa định nghĩa coercion và đơn vị làm tròn. | Giữ JWT, code và lượt hợp lệ. Tách một biến thể total_amount mỗi request. Ghi giá trị server xử lý và kết quả, chờ contract typing để đặt status. |
| API2-TC-025 | FR-09 | Tổng đơn bằng 0 | INCOMPLETE | Với SAVE10, tổng 0 hoặc âm thấp hơn ngưỡng dương nên C3 thất bại. | Cố định mã SAVE10, JWT và lượt hợp lệ. Kỳ vọng không áp mã, ghi status thực tế. |
| API2-TC-026 | FR-09 | Tổng đơn âm | INCOMPLETE | Với SAVE10, tổng 0 hoặc âm thấp hơn ngưỡng dương nên C3 thất bại. | Cố định mã SAVE10, JWT và lượt hợp lệ. Kỳ vọng không áp mã, ghi status thực tế. |
| API2-TC-027 | FR-09 | Tổng đơn dạng số lẻ | INCOMPLETE | FR-09 C3 dùng tổng dạng số. Spec chưa định nghĩa coercion và đơn vị làm tròn. | Giữ JWT, code và lượt hợp lệ. Tách một biến thể total_amount mỗi request. Ghi giá trị server xử lý và kết quả, chờ contract typing để đặt status. |
| API2-TC-028 | FR-09 | Thiếu user_id | INCOMPLETE | C4/C5 liên quan danh tính JWT. API spec minh họa user_id nhưng chưa có quy tắc trường này. | Dùng cùng tài khoản và fixture lượt độc lập cho request chuẩn và biến thể. Ghi kết quả theo danh tính JWT. Giữ mã HTTP là quan sát. |
| API2-TC-029 | FR-09 | user_id null | INCOMPLETE | C4/C5 liên quan danh tính JWT. API spec minh họa user_id nhưng chưa có quy tắc trường này. | Dùng cùng tài khoản và fixture lượt độc lập cho request chuẩn và biến thể. Ghi kết quả theo danh tính JWT. Giữ mã HTTP là quan sát. |
| API2-TC-030 | FR-09 | user_id là chuỗi | INCOMPLETE | C4/C5 liên quan danh tính JWT. API spec minh họa user_id nhưng chưa có quy tắc trường này. | Dùng cùng tài khoản và fixture lượt độc lập cho request chuẩn và biến thể. Ghi kết quả theo danh tính JWT. Giữ mã HTTP là quan sát. |
| API2-TC-031 | FR-09 | Mã còn hạn | VALID | C2 dùng trước expired_at và C5 dùng số lượt nhỏ hơn max. Ca xác định tiền điều kiện đúng phía biên. | — |
| API2-TC-032 | FR-09 | Mã hết hạn | VALID | FR-09 yêu cầu toàn bộ các điều kiện C1–C5 cùng đạt. Ca này cô lập một điều kiện không đạt. | — |
| API2-TC-033 | FR-09 | Mã đúng thời điểm hết hạn | INCOMPLETE | C2 loại thời điểm bằng expired_at nhưng chưa có fixture kiểm soát múi giờ và đồng hồ. | Cố định cả server time và expired_at cùng instant UTC. Cô lập C2 bằng C1/C3/C4/C5 hợp lệ. Kỳ vọng không áp mã. |
| API2-TC-034 | FR-09 | Còn một lượt | VALID | C2 dùng trước expired_at và C5 dùng số lượt nhỏ hơn max. Ca xác định tiền điều kiện đúng phía biên. | — |
| API2-TC-035 | FR-09 | Hết lượt | VALID | FR-09 yêu cầu toàn bộ các điều kiện C1–C5 cùng đạt. Ca này cô lập một điều kiện không đạt. | — |
| API2-TC-036 | FR-09 | Dùng lượt cuối rồi áp lại | INCOMPLETE | C5 đặt giới hạn theo lượt đã dùng. Chưa chỉ rõ cách xác nhận lượt cuối được ghi nhận. | Hoàn tất checkout fixture dùng lượt cuối, xác nhận lượt tăng. Áp lại cùng mã bằng cùng JWT, kỳ vọng bị từ chối. |
| API2-TC-037 | SEC-02 | Guard đánh giá C4 | VALID | FR-09 C4 và SEC-02 yêu cầu JWT. Review guard phù hợp, cần bổ sung bằng chứng runtime khi đánh giá kết quả. | — |
| API2-TC-038 | SEC-05 | Truy vấn mã dùng tham số bind | VALID | SEC-05 yêu cầu truy vấn theo code được tham số hóa. | — |
| API2-TC-039 | FR-09 | Hai trường tiền đúng kiểu | INCOMPLETE | Spec mô tả hai trường tiền trong JSON nhưng fixture chưa đủ tất cả C1–C5. | Dùng JWT hợp lệ, SAVE10 đang hoạt động, còn hạn/còn lượt và 400000. Kiểm Content-Type JSON và cả hai trường là số. |
| API2-TC-040 | FR-09 | Media type kết quả | INCOMPLETE | Spec mô tả hai trường tiền trong JSON nhưng fixture chưa đủ tất cả C1–C5. | Dùng JWT hợp lệ, SAVE10 đang hoạt động, còn hạn/còn lượt và 400000. Kiểm Content-Type JSON và cả hai trường là số. |

Nguồn: [SRS](../../docs/spec/SRS_eshop_README.md), [API spec](../../docs/spec/api_specification.md), [P-14](../../ai-audit/inputs/P-14_responses.md) và [P-17](../../ai-audit/inputs/P-17_gap_confirmation.md).
