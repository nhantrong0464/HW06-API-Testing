# API2 – Test case bổ sung

Năm ca dưới đây là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Trạng thái hiện tại: chưa chạy.

Quyết định của người làm bài (2026-12-08): các ca này **chưa được tính vào chỉ tiêu ca tự viết**. Chỉ tính những ca người làm bài thực sự tự soạn và có mục tiêu riêng. API2-EXT-004 trùng mục tiêu với API2-TC-043 (P-17) nên đã gộp bước đối chứng vào API2-TC-043 và bỏ khỏi số đếm EXT. Còn 4 ca EXT đề xuất có mục tiêu riêng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API2-EXT-001 | Metamorphic | FR-09 | Tỉ lệ 10% ở hai tổng khác nhau | SAVE10 còn hạn và đủ lượt. Dùng hai fixture cùng điều kiện, tổng lần lượt 400000 và 600000, mỗi request có JWT hợp lệ. | Giảm lần lượt 40000 và 60000. Tổng cuối lần lượt 360000 và 540000. Chênh giảm là 20000. | TC-001 kiểm một điểm. So sánh hai tổng phát hiện cách áp phần trăm như số tiền cố định. |
| API2-EXT-002 | State / BVA | FR-09 C5 | VIP100 đủ hai lượt rồi chặn lượt ba | Seed user mới, VIP100 còn hạn. Dùng tổng đủ ngưỡng. Hoàn tất checkout có mã hai lần và xác nhận ghi nhận từng lượt. Sau đó yêu cầu áp mã lần ba. | Hai checkout ghi nhận đúng hai lượt, mỗi lần giảm 100000. Lần áp tiếp theo không được chấp nhận. | Bộ gốc chưa kiểm ngưỡng bằng hai trên cùng user bằng checkout thật. |
| API2-EXT-003 | State | FR-09 C5 | Cạn lượt ở A, B vẫn dùng được | Tạo A và B độc lập. Dùng checkout hoàn tất lượt cuối SAVE10 ở A. Gửi áp mã cùng tổng đạt ngưỡng với JWT tương ứng của mỗi user. | A không được áp. B được giảm 10% nếu đủ C1–C4. Kiểm lượt theo từng user. | Bộ gốc kiểm ngưỡng với một người dùng, chưa đối chứng cách nhóm lượt. |
| API2-EXT-004 (đã gộp vào API2-TC-043) | EP / contract | FR-09 C3 | So sánh JSON và text/plain | Fixture SAVE10 hợp lệ, JWT hợp lệ, 400000. Hai request độc lập có cùng body, lần lượt dùng application/json và text/plain. | JSON phải tính 40000/360000. Với text/plain, ghi status/body, kết quả áp mã và đánh dấu characterization. | Các TC tính tiền giả định parser JSON. B-H3 chưa có dữ liệu đối chứng. |
| API2-EXT-005 | Decision table | FR-09 C1/C3 | Mã inactive dù tổng vượt ngưỡng | Seed mã fixed hết hiệu lực và mã fixed active tương đương, còn hạn/còn lượt. Dùng cùng tổng trên ngưỡng và cùng user chưa dùng mã. | Mã inactive không được áp. Mã active đối chứng áp đúng số tiền fixed, tổng cuối bằng tổng trừ số giảm. | TC-003 kiểm riêng inactive. Cặp đối chứng này kiểm phân biệt trạng thái mã với dữ liệu ngưỡng. |

## Phân tích vì sao AI bỏ sót (P-25)

Claude Code chạy P-25 ngày 2026-12-08 ([log](../../ai-audit/logs/P-25_r2.md)). Cột "Khoảng trống của bộ AI ban đầu" ở trên là nhận định của người làm bài. Bảng dưới là phân tích của AI để đối chiếu. (a) prompt thiếu thông tin, (b) giới hạn model, (c) đặc thù API.

| TC | (a) Prompt | (b) Model | (c) API | Nguyên nhân chính |
|---|---|---|---|---|
| API2-EXT-001 | Danh sách kỹ thuật (EP/BVA/state/schema) không có metamorphic. | Sinh ca theo ví dụ đơn điểm. | Công thức FR-09 rõ, nên quan hệ tỉ lệ kiểm được. | (a) |
| API2-EXT-002 | P-12 của API2 chỉ xét endpoint apply-coupon, không đưa checkout vào phạm vi. | Tránh dựng dữ liệu qua endpoint khác. | Lượt dùng chỉ tăng ở checkout, cần nhiều bước. | (c) |
| API2-EXT-003 | Không hỏi về cô lập giữa người dùng. | Mô hình một người dùng. | C5 tính theo từng user. | (a), (c) |
| API2-EXT-004 | Header được cho như hằng số. | Coi tầng parse là đã đúng. | Spec chỉ ghi "Body (JSON)". | (b) |
| API2-EXT-005 | Không yêu cầu cặp đối chứng. | Sinh ca một yếu tố; giả định có mã `is_active = 0` mà không nêu cách tạo. | Seed SRS không có mã inactive. | (b), (c) |

Đánh giá: bỏ sót chủ yếu do phạm vi mô hình hẹp (một endpoint, một user, một điểm dữ liệu). API2-EXT-004 được P-17 sinh lại thành API2-TC-043 khi G2-2 được xác nhận. API2-EXT-002 là ca khó nhất với AI vì cần chuỗi checkout thật và không suy được từ spec của riêng endpoint.
