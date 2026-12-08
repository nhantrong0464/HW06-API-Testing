# API2 – Audit bộ test case AI

| VALID | INVALID | INCOMPLETE | Tổng |
|---|---|---|---|
| 9 | 0 | 31 | 40 |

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
| API2-TC-034 | FR-09 | Còn một lượt | INCOMPLETE | C5 tính theo số lượt user đã dùng mã. Chưa có fixture xác nhận lượt dùng qua checkout (G2-4 đang hoãn). | Dùng VIP100 (tối đa 2 lượt): hoàn tất một checkout có mã bằng user thử và xác nhận lượt đã ghi. Áp mã lần nữa với cùng JWT, kỳ vọng giảm 100000. |
| API2-TC-035 | FR-09 | Hết lượt | INCOMPLETE | C5 tính theo số lượt user đã dùng mã. Chưa có fixture xác nhận lượt dùng qua checkout (G2-4 đang hoãn). | Dùng SAVE10 (tối đa 1 lượt): hoàn tất một checkout có mã và xác nhận lượt đã ghi. Áp lại với cùng JWT, kỳ vọng không áp mã. |
| API2-TC-036 | FR-09 | Dùng lượt cuối rồi áp lại | INCOMPLETE | C5 đặt giới hạn theo lượt đã dùng. Chưa chỉ rõ cách xác nhận lượt cuối được ghi nhận. | Hoàn tất checkout fixture dùng lượt cuối, xác nhận lượt tăng. Áp lại cùng mã bằng cùng JWT, kỳ vọng bị từ chối. |
| API2-TC-037 | SEC-02 | Guard đánh giá C4 | VALID | FR-09 C4 và SEC-02 yêu cầu JWT. Review guard phù hợp, cần bổ sung bằng chứng runtime khi đánh giá kết quả. | — |
| API2-TC-038 | SEC-05 | Truy vấn mã dùng tham số bind | VALID | SEC-05 yêu cầu truy vấn theo code được tham số hóa. | — |
| API2-TC-039 | FR-09 | Hai trường tiền đúng kiểu | INCOMPLETE | Spec mô tả hai trường tiền trong JSON nhưng fixture chưa đủ tất cả C1–C5. | Dùng JWT hợp lệ, SAVE10 đang hoạt động, còn hạn/còn lượt và 400000. Kiểm Content-Type JSON và cả hai trường là số. |
| API2-TC-040 | FR-09 | Media type kết quả | INCOMPLETE | Spec mô tả hai trường tiền trong JSON nhưng fixture chưa đủ tất cả C1–C5. | Dùng JWT hợp lệ, SAVE10 đang hoạt động, còn hạn/còn lượt và 400000. Kiểm Content-Type JSON và cả hai trường là số. |

Nguồn: [SRS](../../docs/spec/SRS_eshop_README.md), [API spec](../../docs/spec/api_specification.md), [P-14](../../ai-audit/inputs/P-14_responses.md) và [P-17](../../ai-audit/inputs/P-17_gap_confirmation.md).

## Ca P-17 chờ audit

Bộ AI hiện có 44 ID: 40 ca P-15 đã audit và 4 ca P-17 chờ audit. Tỷ lệ nhãn ở bảng tổng kết vẫn tính trên 40 ca gốc (mẫu số 122 cho cả bộ).

| TC_ID | Yêu cầu | Ca kiểm thử | Trạng thái |
|---|---|---|---|
| API2-TC-041 | FR-09 | Thiếu header Content-Type | CHƯA AUDIT |
| API2-TC-042 | FR-09 | Content-Type rỗng | CHƯA AUDIT |
| API2-TC-043 | FR-09 | Content-Type text/plain | CHƯA AUDIT |
| API2-TC-044 | FR-09 | Trường dư cố ghi đè số tiền | CHƯA AUDIT |

## Ý kiến reviewer AI (P-20) – chấp nhận / bác bỏ

Claude Code chạy P-20 ngày 2026-12-08 trên toàn bộ bảng nhãn ở trên ([log](../../ai-audit/logs/P-20_r2.md)). AI không sửa bảng. Cột Quyết định và Lý do do người làm bài điền.

| # | TC | Nhận xét AI | Quyết định | Lý do |
|---|---|---|---|---|
| R2-1 | API2-TC-001 | Căn cứ ghi "Tiền điều kiện hiện thiếu JWT", nhưng dòng TC ở P-15 đã có `Authorization: Bearer {{token_user}}`. Chỗ thiếu thật là C5: SAVE10 chỉ 1 lượt/người, cần user chưa dùng mã (FR-09). | | |
| R2-2 | API2-TC-034, API2-TC-035 | Gán VALID trong khi P-17 (G2-4) ghi API2-TC-034–036 cần fixture lượt dùng được xác nhận qua checkout. Tiền điều kiện "used = max−1" không nêu mã nào và cách đạt trạng thái đó qua API. Với SAVE10 (max 1) TC-034 là user chưa dùng; với VIP100 (max 2) cần một checkout trước (FR-09 C5). Nhãn và quyết định hoãn đang mâu thuẫn. | Chấp nhận | Đổi API2-TC-034/035 từ VALID sang INCOMPLETE cho đến khi có fixture xác nhận lượt dùng qua checkout. Giữ quyết định hoãn G2-4. |
| R2-3 | API2-TC-015 | Lý do nói "oracle làm tròn không cần thiết" và bản sửa có expected đầy đủ (30000/270000), nhưng nhãn là INCOMPLETE. Nếu chỗ thiếu chỉ là cụm "chính sách làm tròn" ở expected gốc, cần ghi rõ; nếu không, ca đủ điều kiện VALID theo FR-09 C3 và công thức. | | |
| R2-4 | API2-TC-037 | Căn cứ "Review guard phù hợp" đọc như guard JWT có tồn tại, trong khi P-14 và BUG-003 cho thấy gọi không token vẫn 200. Nhãn VALID đánh giá ca kiểm, không đánh giá SUT, nhưng câu căn cứ cần sửa để không mâu thuẫn với BUG-003 (FR-09 C4, SEC-02). Ca này nên chạy qua HTTP thay vì chỉ review. | | |
| R2-5 | API2-TC-038 | Review SEC-05 không thực thi qua API; tách khỏi tỉ lệ VALID của ca HTTP. | | |
| R2-6 | API2-TC-025, API2-TC-026 | Expected "không áp mã" suy trực tiếp từ C3 (0 và −1 nhỏ hơn 300000). Giống R1-8, nhãn INCOMPLETE chỉ vì status HTTP. Cần một quy ước chung. | | |
| R2-7 | API2-TC-017, API2-TC-018, API2-TC-019 | BIGBUY chỉ 1 lượt/người. Apply-coupon không tiêu lượt (chỉ checkout tiêu) nên ba ca chạy được trên cùng user, nhưng tiền điều kiện cần nói rõ không có checkout xen giữa (FR-09 C5). | | |
| R2-8 | API2-TC-032 | Mã `EXPIRED` có ngưỡng 100000 và hạn 2020-01-01. Để cô lập C2, tổng phải ≥ 100000 và JWT hợp lệ; tiền điều kiện hiện chỉ nói "expired_at đã qua". | | |
| R2-9 | API2-TC-028…030 | C4/C5 dựa trên danh tính JWT, còn `user_id` trong body có thể khiến server tính lượt theo user khác. Ngoài "ghi kết quả", nên có expected tối thiểu: lượt dùng được tính theo user trong JWT (FR-09 C5). Mục này liên quan G2-1 đang hoãn. | | |
| R2-10 | API2-TC-039, API2-TC-040 | Hai ca chỉ khác assertion trên cùng request với API2-TC-001. Cần thống nhất tiêu chí trùng với API3-TC-042 (xem R1-9). | | |
