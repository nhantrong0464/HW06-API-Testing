# API2 – Test case bổ sung

Năm ca đợt đầu là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Các ca còn mục tiêu riêng đã chạy Newman ngày 2026-12-08 ([kết quả](04_execution.md)).

Quyết định của người làm bài (2026-12-08): các ca này **chưa được tính vào chỉ tiêu ca tự viết**. Chỉ tính những ca người làm bài thực sự tự soạn và có mục tiêu riêng. API2-EXT-004 trùng mục tiêu với API2-TC-043 (P-17) nên đã gộp bước đối chứng vào API2-TC-043 và bỏ khỏi số đếm EXT. Còn 4 ca EXT đề xuất có mục tiêu riêng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API2-EXT-001 | Metamorphic | FR-09 | Tỉ lệ 10% ở hai tổng khác nhau | SAVE10 còn hạn và đủ lượt. Dùng hai fixture cùng điều kiện, tổng lần lượt 400000 và 600000, mỗi request có JWT hợp lệ. | Giảm lần lượt 40000 và 60000. Tổng cuối lần lượt 360000 và 540000. Chênh giảm là 20000. | TC-001 kiểm một điểm. So sánh hai tổng phát hiện cách áp phần trăm như số tiền cố định. |
| API2-EXT-002 | State / BVA | FR-09 C5 | VIP100 đủ hai lượt rồi chặn lượt ba | Seed user mới, VIP100 còn hạn. Dùng tổng đủ ngưỡng. Hoàn tất checkout có mã hai lần và xác nhận ghi nhận từng lượt. Sau đó yêu cầu áp mã lần ba. | Hai checkout ghi nhận đúng hai lượt, mỗi lần giảm 100000. Lần áp tiếp theo không được chấp nhận. | Bộ gốc chưa kiểm ngưỡng bằng hai trên cùng user bằng checkout thật. |
| API2-EXT-003 | State | FR-09 C5 | Cạn lượt ở A, B vẫn dùng được | Tạo A và B độc lập. Dùng checkout hoàn tất lượt cuối SAVE10 ở A. Gửi áp mã cùng tổng đạt ngưỡng với JWT tương ứng của mỗi user. | A không được áp. B được giảm 10% nếu đủ C1–C4. Kiểm lượt theo từng user. | Bộ gốc kiểm ngưỡng với một người dùng, chưa đối chứng cách nhóm lượt. |
| API2-EXT-004 (đã gộp vào API2-TC-043) | EP / contract | FR-09 C3 | So sánh JSON và text/plain | Fixture SAVE10 hợp lệ, JWT hợp lệ, 400000. Hai request độc lập có cùng body, lần lượt dùng application/json và text/plain. | JSON phải tính 40000/360000. Với text/plain, ghi status/body, kết quả áp mã và đánh dấu characterization. | Các TC tính tiền giả định parser JSON. B-H3 chưa có dữ liệu đối chứng. |
| API2-EXT-005 | Decision table | FR-09 C1/C3 | Mã inactive dù tổng vượt ngưỡng | Seed mã fixed hết hiệu lực và mã fixed active tương đương, còn hạn/còn lượt. Dùng cùng tổng trên ngưỡng và cùng user chưa dùng mã. | Mã inactive không được áp. Mã active đối chứng áp đúng số tiền fixed, tổng cuối bằng tổng trừ số giảm. | TC-003 kiểm riêng inactive. Cặp đối chứng này kiểm phân biệt trạng thái mã với dữ liệu ngưỡng. |

## Năm ca EXT bổ sung

Bản nháp có AI hỗ trợ, đã chạy Newman ngày 2026-12-08 ([kết quả](04_execution.md#lần-chạy-2026-12-08--ca-p-17-và-ext)). Dùng tài khoản và dữ liệu thử riêng cho mỗi ca, trừ khi ca cần dùng cùng một fixture để đối chiếu. Gửi X-Student-Id theo cấu hình HW06. Kết quả dưới đây là kỳ vọng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API2-EXT-006 | Quan hệ biến đổi | FR-09 / API spec §5.1 | Mức giảm BIGBUY giữ nguyên khi tổng tăng | Dùng hai user thử chưa dùng `BIGBUY`, mã còn hạn. Gọi `POST /api/apply-coupon` với tổng `600000` và `800000`, mỗi lượt dùng JWT tương ứng. | Cả hai giảm `50000`. Tổng cuối lần lượt `550000` và `750000`. Chênh tổng cuối bằng chênh tổng ban đầu `200000`. | TC-017–019 kiểm quanh ngưỡng. EXT-001 kiểm quan hệ tỷ lệ của mã phần trăm. Ca này đối chiếu mức giảm cố định ở hai tổng trên ngưỡng. |
| API2-EXT-007 | State / lặp request | FR-09 C5 / FR-08 | Xem trước nhiều lần giữ nguyên lượt SAVE10 | Dùng user mới và giỏ đủ điều kiện tổng `400000`. Gọi `POST /api/apply-coupon` ba lần với cùng JWT, mã và tổng. Không checkout giữa ba lượt. Đối chiếu lượt dùng trong fixture thử nếu có. | Ba lượt đều giảm `40000` và còn `360000`. Số lượt đã dùng giữ nguyên nếu fixture cho phép kiểm trực tiếp. | TC-034–036 kiểm số lượt đã dùng quanh checkout. Chưa kiểm việc lặp thao tác xem trước trên cùng giỏ. |
| API2-EXT-008 | State / cô lập theo mã | FR-09 C5 | Hết lượt SAVE10 vẫn dùng được BIGBUY | Dùng cùng một user thử còn lượt cho cả hai mã. Hoàn tất checkout với `SAVE10` bằng fixture có hỗ trợ ghi nhận mã và xác nhận lượt đã tăng. Dùng cùng JWT gọi áp `SAVE10` và `BIGBUY` ở tổng `600000`. | `SAVE10` bị từ chối vì hết lượt. `BIGBUY` giảm `50000`, còn `550000`. Nếu không dựng được checkout có mã, ghi ca bị chặn ở fixture. | EXT-003 cô lập số lượt theo user. Ca này cô lập số lượt theo mã trên cùng một user. |
| API2-EXT-009 | Bảng quyết định | FR-09 C1–C5 | Cùng tổng nhưng hai mã có ngưỡng khác nhau | Dùng một user thử chưa dùng hai mã và không checkout giữa các request. Áp lần lượt `SAVE10` và `BIGBUY` với tổng `400000`. Xác nhận cả hai mã đang hoạt động và còn hạn. | `SAVE10` giảm `40000`, còn `360000`. `BIGBUY` bị từ chối do tổng chưa đạt `500000`. Ghi mã HTTP thực đo khi bị từ chối. | Bộ gốc thử ngưỡng từng mã riêng. Ca này giữ nguyên tổng và user để kiểm API tra ngưỡng theo mã đang gửi. |
| API2-EXT-010 | State / BVA | FR-09 C3/C5 | Thử lại cùng mã khi tổng đơn đã đạt ngưỡng | Dùng user chưa dùng `SAVE10`. Cùng JWT và mã, áp ở tổng `299999`, tiếp theo `300000`, rồi thử lại `299999`. Không checkout trong chuỗi. | Kết quả lần lượt là từ chối, giảm `30000` còn `270000`, rồi từ chối. Mỗi lượt phản ánh tổng gửi ở chính request đó. | TC-014–016 kiểm các tổng riêng lẻ. Chuỗi này kiểm kết quả khi cùng user vượt qua ngưỡng rồi quay trở lại dưới ngưỡng. |

## Đối chiếu P-25 cho đợt hai

Dùng cột “Khoảng trống của bộ AI ban đầu” trong bảng trên làm dự đoán. Đối chiếu với prompt P-11/P-12/P-15 và bộ ca gốc trong [01_generate.md](01_generate.md). Đây là phân tích cho các ca có AI hỗ trợ. Nhóm nguyên nhân nêu giả thuyết dựa trên hiện vật đã có.

| TC_ID | So với dự đoán | Phân tích P-25 | Nhóm nguyên nhân |
|---|---|---|---|
| API2-EXT-006 | Khớp một phần | TC‑018/019 đã dùng BIGBUY ở hai tổng hợp lệ. Khoảng trống nằm ở việc chưa kiểm độ bất biến của mức giảm như một quan hệ, với hai tổng cách xa ngưỡng và đối chiếu cả tổng cuối. | Prompt (a) |
| API2-EXT-007 | Khớp | TC‑034–036 tập trung vào fixture có lượt đã dùng. Ba lần xem trước tạo một chuỗi riêng để kiểm tác dụng phụ của thao tác. Đọc số lượt qua fixture giúp phân biệt bằng chứng trực tiếp với suy luận từ response. | Prompt (a) / đặc thù API (c) |
| API2-EXT-008 | Khớp | Mô hình đã đổi user hoặc thay số lượt còn lại. Ca mới cố định user và đổi mã sau khi tiêu một lượt, kiểm khóa phân nhóm theo cặp user và mã. Cần fixture ghi nhận lượt qua checkout. | Prompt (a) / đặc thù API (c) |
| API2-EXT-009 | Khớp | Bảng biên kiểm SAVE10 và BIGBUY theo từng nhóm riêng. Ca bổ sung dùng cùng tổng ở giữa hai ngưỡng. Mục tiêu là xác nhận nhánh nghiệp vụ thay đổi theo cấu hình của mã hiện tại. | Prompt (a) |
| API2-EXT-010 | Khớp một phần | TC‑014/015 đã bao phủ từng giá trị, nên không tăng số điểm BVA. Ca bổ sung chạy một chuỗi cùng user dưới ngưỡng → tại ngưỡng → dưới ngưỡng để kiểm việc đánh giá lại mỗi request. | Prompt (a) / đặc thù API (c) |

## Phân tích vì sao AI bỏ sót (P-25) · đợt đầu

Claude Code chạy P-25 ngày 2026-12-08 ([log](../../ai-audit/logs/P-25_r2.md)). Cột "Khoảng trống của bộ AI ban đầu" ở trên là nhận định của người làm bài. Bảng dưới là phân tích của AI để đối chiếu. (a) prompt thiếu thông tin, (b) giới hạn model, (c) đặc thù API.

| TC | (a) Prompt | (b) Model | (c) API | Nguyên nhân chính |
|---|---|---|---|---|
| API2-EXT-001 | Danh sách kỹ thuật (EP/BVA/state/schema) không có metamorphic. | Sinh ca theo ví dụ đơn điểm. | Công thức FR-09 rõ, nên quan hệ tỉ lệ kiểm được. | (a) |
| API2-EXT-002 | P-12 của API2 chỉ xét endpoint apply-coupon, không đưa checkout vào phạm vi. | Tránh dựng dữ liệu qua endpoint khác. | Lượt dùng chỉ tăng ở checkout, cần nhiều bước. | (c) |
| API2-EXT-003 | Không hỏi về cô lập giữa người dùng. | Mô hình một người dùng. | C5 tính theo từng user. | (a), (c) |
| API2-EXT-004 | Header được cho như hằng số. | Coi tầng parse là đã đúng. | Spec chỉ ghi "Body (JSON)". | (b) |
| API2-EXT-005 | Không yêu cầu cặp đối chứng. | Sinh ca một yếu tố; giả định có mã `is_active = 0` mà không nêu cách tạo. | Seed SRS không có mã inactive. | (b), (c) |

Đánh giá: bỏ sót chủ yếu do phạm vi mô hình hẹp (một endpoint, một user, một điểm dữ liệu). API2-EXT-004 được P-17 sinh lại thành API2-TC-043 khi G2-2 được xác nhận. API2-EXT-002 là ca khó nhất với AI vì cần chuỗi checkout thật và không suy được từ spec của riêng endpoint.
