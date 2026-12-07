# API2 – Test case bổ sung

Năm ca dưới đây là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Trạng thái hiện tại: chưa chạy.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API2-EXT-001 | Metamorphic | FR-09 | Tỉ lệ 10% ở hai tổng khác nhau | SAVE10 còn hạn và đủ lượt. Dùng hai fixture cùng điều kiện, tổng lần lượt 400000 và 600000, mỗi request có JWT hợp lệ. | Giảm lần lượt 40000 và 60000. Tổng cuối lần lượt 360000 và 540000. Chênh giảm là 20000. | TC-001 kiểm một điểm. So sánh hai tổng phát hiện cách áp phần trăm như số tiền cố định. |
| API2-EXT-002 | State / BVA | FR-09 C5 | VIP100 đủ hai lượt rồi chặn lượt ba | Seed user mới, VIP100 còn hạn. Dùng tổng đủ ngưỡng. Hoàn tất checkout có mã hai lần và xác nhận ghi nhận từng lượt. Sau đó yêu cầu áp mã lần ba. | Hai checkout ghi nhận đúng hai lượt, mỗi lần giảm 100000. Lần áp tiếp theo không được chấp nhận. | Bộ gốc chưa kiểm ngưỡng bằng hai trên cùng user bằng checkout thật. |
| API2-EXT-003 | State | FR-09 C5 | Cạn lượt ở A, B vẫn dùng được | Tạo A và B độc lập. Dùng checkout hoàn tất lượt cuối SAVE10 ở A. Gửi áp mã cùng tổng đạt ngưỡng với JWT tương ứng của mỗi user. | A không được áp. B được giảm 10% nếu đủ C1–C4. Kiểm lượt theo từng user. | Bộ gốc kiểm ngưỡng với một người dùng, chưa đối chứng cách nhóm lượt. |
| API2-EXT-004 | EP / contract | FR-09 C3 | So sánh JSON và text/plain | Fixture SAVE10 hợp lệ, JWT hợp lệ, 400000. Hai request độc lập có cùng body, lần lượt dùng application/json và text/plain. | JSON phải tính 40000/360000. Với text/plain, ghi status/body, kết quả áp mã và đánh dấu characterization. | Các TC tính tiền giả định parser JSON. B-H3 chưa có dữ liệu đối chứng. |
| API2-EXT-005 | Decision table | FR-09 C1/C3 | Mã inactive dù tổng vượt ngưỡng | Seed mã fixed hết hiệu lực và mã fixed active tương đương, còn hạn/còn lượt. Dùng cùng tổng trên ngưỡng và cùng user chưa dùng mã. | Mã inactive không được áp. Mã active đối chứng áp đúng số tiền fixed, tổng cuối bằng tổng trừ số giảm. | TC-003 kiểm riêng inactive. Cặp đối chứng này kiểm phân biệt trạng thái mã với dữ liệu ngưỡng. |
