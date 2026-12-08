# API3 – Test case bổ sung

Năm ca đợt đầu là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Các ca còn mục tiêu riêng đã chạy Newman ngày 2026-12-08 ([kết quả](04_execution.md)).

Quyết định của người làm bài (2026-12-08): các ca này **chưa được tính vào chỉ tiêu ca tự viết**. Chỉ tính những ca người làm bài thực sự tự soạn và có mục tiêu riêng. API3-EXT-004 trùng mục tiêu với API3-TC-047 (P-17) nên đã gộp bước đối chứng vào API3-TC-047 và bỏ khỏi số đếm EXT. Còn 4 ca EXT đề xuất có mục tiêu riêng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API3-EXT-001 | Authorization / state | SEC-03 / FR-18 | Role user trên cạnh hợp lệ | Dựng hai đơn pending của fixture. Dùng JWT user đổi đơn A sang confirmed. Dùng JWT admin đổi đơn B sang confirmed. Đọc lại hai đơn qua admin. | A bị từ chối và vẫn pending. B thành công và là confirmed. Ghi mã HTTP theo quan sát. | P-14 dùng confirmed → confirmed nên lỗi có thể đến từ guard chuyển trạng thái. |
| API3-EXT-002 | State | FR-10 / FR-18 | Cạnh cấm không ngăn cạnh hợp lệ sau đó | Admin dùng một đơn pending. Gửi pending → delivered, đọc lại. Tiếp theo gửi pending → confirmed rồi đọc lại lần hai. | Lần một báo lỗi và đơn giữ pending. Lần hai thành công và đơn chuyển confirmed. | TC-007 dừng ở review guard. Chuỗi này kiểm cơ chế phục hồi sau lần từ chối. |
| API3-EXT-003 | State | FR-10 / FR-18 | Không đổi đơn đối chứng sau hủy | Tạo hai đơn confirmed độc lập A và B. Admin hủy A, sau đó đọc lại A và B bằng API quản trị. | A chuyển canceled, B vẫn confirmed. Kiểm kết quả theo đúng ID từng đơn. | Các ca cạnh hợp lệ chỉ đọc lại đơn mục tiêu. |
| API3-EXT-004 (đã gộp vào API3-TC-047) | EP / state | FR-10 / FR-18 | Mảng status chứa một giá trị hợp lệ | Admin dùng đơn pending. Gửi status là mảng chỉ có chuỗi confirmed rồi đọc lại đơn. Dùng fixture khác gửi confirmed kiểu chuỗi để đối chứng. | Mảng bị từ chối, đơn giữ pending. Chuỗi hợp lệ cập nhật đơn đối chứng sang confirmed. | TC-032 chỉ thử kiểu số, nên chưa kiểm cách parser xử lý mảng một phần tử. |
| API3-EXT-005 | State | FR-10 / FR-18 | Sau delivered, lần cập nhật sau bị từ chối | Admin dựng đơn shipping, chuyển sang delivered và đọc lại. Tiếp theo gửi trạng thái canceled, đọc lại đơn. | Lượt một thành công. Lượt hai báo lỗi và trạng thái cuối vẫn delivered. | TC-015 review một cạnh từ delivered. Ca này xác nhận trạng thái kết thúc sau thao tác thành công qua API. |

## Năm ca EXT bổ sung

Bản nháp có AI hỗ trợ, đã chạy Newman ngày 2026-12-08 ([kết quả](04_execution.md)). Dùng tài khoản và dữ liệu thử riêng cho mỗi ca, trừ khi ca cần dùng cùng một fixture để đối chiếu. Gửi X-Student-Id theo cấu hình HW06. Kết quả dưới đây là kỳ vọng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API3-EXT-006 | State / tích hợp | FR-10 / FR-18 | Một đơn đi từ pending đến delivered | Dựng một đơn `pending` bằng checkout. Dùng JWT admin gửi `PUT /api/admin/orders/:id/status` lần lượt với `confirmed`, `shipping` và `delivered`. Đọc lại cùng ID qua `GET /api/admin/orders` sau mỗi bước. | Cùng một ID lần lượt là `confirmed`, `shipping`, `delivered`. Từng bước phải thành công trước khi chạy bước tiếp theo. | TC-026/028 kiểm hai cạnh mỗi ca. Ca này nối cả ba cạnh trên một đơn kể từ checkout. |
| API3-EXT-007 | State / xen kẽ | FR-10 / FR-18 | Hai đơn đi theo hai nhánh khi cập nhật xen kẽ | Dựng hai đơn `pending` A và B. Admin chuyển A sang `confirmed`, hủy B, rồi chuyển A sang `shipping`. Đọc lại cả hai ID sau mỗi lần PUT. | Các cặp trạng thái A/B lần lượt là `confirmed/pending`, `confirmed/canceled`, `shipping/canceled`. | EXT-003 kiểm một lần cập nhật trên một đơn. Ca này xen kẽ hai đơn đích với hai nhánh trạng thái khác nhau. |
| API3-EXT-008 | Tích hợp / nhất quán dữ liệu | FR-11 / FR-18 | Lịch sử đơn của user phản ánh cập nhật từ admin | Dựng đơn A của user thử. Đọc `GET /api/orders/my-orders` bằng JWT của chủ đơn. Chuyển A sang `confirmed` qua API admin. Đọc lại lịch sử cá nhân và danh sách admin theo đúng ID A. | Lịch sử cá nhân thấy A từ `pending` sang `confirmed`. Trạng thái cuối ở lịch sử và danh sách admin đều là `confirmed`. | TC-001 đọc lại trạng thái sau PUT. Ca này so dữ liệu từ hai endpoint thuộc hai vai trò. |
| API3-EXT-009 | Kiểm tác dụng phụ | FR-18 / API spec §6.2 | Cập nhật trạng thái giữ nguyên thông tin đơn | Dựng đơn `pending` với địa chỉ và tổng tiền biết trước. Đọc lại bản ghi, gửi PUT chỉ có `status=confirmed` dưới dạng JSON, rồi đọc lại cùng ID. | `status` đổi sang `confirmed`. ID, chủ đơn, tổng tiền và địa chỉ giao hàng giữ nguyên. Dùng giá trị thực sự đọc được ở bước trước làm đối chứng. | TC-049 kiểm body có trường dư. Ca này kiểm thao tác hợp lệ chỉ gửi status và đối chiếu thông tin đơn trước/sau. |
| API3-EXT-010 | Tích hợp / trạng thái kết thúc | FR-10 / FR-20 / FR-18 | Đơn user đã hủy không thể chuyển sang shipping | Dựng đơn của user thử và xác nhận bằng admin. Chủ đơn gọi `PUT /api/orders/:id/cancel`. Xác nhận đơn là `canceled`, sau đó admin thử chuyển cùng ID sang `shipping` qua API trạng thái. | User hủy thành công khi đơn còn `confirmed`. Lượt chuyển sang `shipping` bị từ chối. Đọc lại vẫn là `canceled`. | TC-018 xét cạnh từ fixture đã hủy. Ca này tạo trạng thái hủy bằng endpoint của chủ đơn rồi kiểm ràng buộc qua endpoint admin. |

## Đối chiếu P-25 cho đợt hai

Dùng cột “Khoảng trống của bộ AI ban đầu” trong bảng trên làm dự đoán. Đối chiếu với prompt P-11/P-12/P-15 và bộ ca gốc trong [01_generate.md](01_generate.md). Đây là phân tích cho các ca có AI hỗ trợ. Nhóm nguyên nhân nêu giả thuyết dựa trên hiện vật đã có.

| TC_ID | So với dự đoán | Phân tích P-25 | Nhóm nguyên nhân |
|---|---|---|---|
| API3-EXT-006 | Khớp | TC‑026/028 bao phủ hai đoạn của cùng đường đi. Prompt P‑12 ưu tiên 0-switch/1-switch nên thiếu kiểm cả ba cạnh liên tục từ checkout trên cùng một đơn. Độ phủ cạnh giữ nguyên, có thêm độ phủ chuỗi. | Prompt (a) |
| API3-EXT-007 | Khớp | TC gốc mô hình một đơn. EXT‑003 thêm đơn đối chứng cố định. Ca mới xen kẽ hai đơn, mỗi đơn có lịch sử trạng thái riêng, để kiểm tính độc lập của các cập nhật liên tiếp. | Prompt (a) / đặc thù API (c) |
| API3-EXT-008 | Khớp | Đọc lại qua admin xác nhận cập nhật đã lưu. Còn thiếu kỳ vọng lịch sử cá nhân và danh sách admin nhất quán cho cùng ID sau đó. Đặc tả chia hai góc nhìn thành hai endpoint. | Prompt (a) / đặc thù API (c) |
| API3-EXT-009 | Khớp một phần | TC‑049 đã nêu bất biến với trường bổ sung. Phần bổ sung thực sự là dùng payload hợp lệ tối thiểu, kiểm thông tin trước và sau thành công, gồm cả địa chỉ. | Prompt (a) |
| API3-EXT-010 | Khớp một phần | TC‑018 đã bao phủ cạnh cấm. Ca mới dựng trạng thái kết thúc qua endpoint hủy của chủ đơn, rồi kiểm cùng bất biến ở API admin. Đây là độ phủ liên endpoint, không tăng độ phủ cạnh. | Prompt (a) / đặc thù API (c) |

## Phân tích vì sao AI bỏ sót (P-25) · đợt đầu

Claude Code chạy P-25 ngày 2026-12-08 ([log](../../ai-audit/logs/P-25_r2.md)). Cột "Khoảng trống của bộ AI ban đầu" ở trên là nhận định của người làm bài. Bảng dưới là phân tích của AI để đối chiếu. (a) prompt thiếu thông tin, (b) giới hạn model, (c) đặc thù API.

| TC | (a) Prompt | (b) Model | (c) API | Nguyên nhân chính |
|---|---|---|---|---|
| API3-EXT-001 | P-13 yêu cầu kiểm bảo mật phòng thủ, nên SEC-03 thành ca review (API3-TC-040). | Không lường được thứ tự guard có thể che lỗi quyền. | Cần hai fixture và hai role. | (a) |
| API3-EXT-002 | P-12 chỉ yêu cầu chuỗi 1-switch trên cạnh hợp lệ. | Sinh mỗi cạnh độc lập, không ghép cạnh cấm với cạnh hợp lệ. | — | (a) |
| API3-EXT-003 | Không yêu cầu oracle tác dụng phụ. | Oracle chỉ đặt trên đối tượng đích. | Cập nhật theo ID dễ nhầm đơn. | (b) |
| API3-EXT-004 | — | EP kiểu dữ liệu chọn một đại diện (số) cho lớp "sai kiểu". | Parser có thể ép mảng một phần tử thành chuỗi. | (b) |
| API3-EXT-005 | Không yêu cầu kiểm trạng thái kết thúc qua thực thi. | Ưu tiên review guard. | Cần ba bước dựng tới `delivered`. | (c) |

Đánh giá: điểm chung là bộ AI ban đầu kiểm từng cạnh và từng guard riêng lẻ, thiếu ca nhiều bước và oracle trên đối tượng không phải đích. API3-EXT-004 được P-17 sinh lại thành API3-TC-047 khi G3-4 được xác nhận.

### Tổng hợp 3 API

- 4/15 ca được P-17 sinh lại khi khoảng trống được nêu (API1-EXT-001/002, API2-EXT-004, API3-EXT-004): lỗi ở mô hình độ phủ, không ở khả năng sinh ca.
- 5/15 ca cần nhiều tác nhân hoặc đối tượng đối chứng (API1-EXT-003, API2-EXT-003, API2-EXT-005, API3-EXT-001, API3-EXT-003): prompt P-11/P-12 nên có câu hỏi bắt buộc về cô lập và tác dụng phụ.
- 3/15 ca cần chuỗi trạng thái nhiều bước hoặc endpoint khác (API2-EXT-002, API3-EXT-002, API3-EXT-005).
- 3/15 ca còn lại do kỹ thuật hoặc dữ liệu chưa có trong prompt: biên tại sự kiện gây khóa (API1-EXT-004), field thật của `user` (API1-EXT-005), quan hệ metamorphic (API2-EXT-001).
- Lưu ý quy trình: [03_extend.md](03_extend.md) ghi các ca EXT là "bản đề xuất có AI hỗ trợ", trong khi P-25 và PROMPTS.md (nhóm 3) giả định ca EXT do người làm bài tự viết. Quyết định của người làm bài: giữ ghi nhận bản đề xuất có AI hỗ trợ và chưa tính các ca này vào chỉ tiêu tự viết.

## Ca EXT tự viết

Người làm bài tự soạn nội dung; ý tưởng hướng kiểm thử tham khảo gợi ý của AI (xem [AI audit log](../../ai-audit/ai_audit_report.md)). Đã chạy Newman ngày 2026-12-08 ([kết quả](04_execution.md#lần-chạy-2026-12-08--ca-ext-tự-viết)).

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API3-EXT-021 | Kiểm thử bảo mật (JWT Tampering) | SEC-03 / FR-12 | Sửa payload JWT đổi `role` thành `admin` mà không ký lại | 1. Lấy JWT hợp lệ của tài khoản user thường (`role: "user"`).<br>2. Giải mã payload, sửa `role` thành `"admin"`, mã hóa lại Base64URL nhưng giữ nguyên chữ ký cũ.<br>3. Gửi `PUT /api/admin/orders/:id/status` với token đã sửa. | Server phát hiện chữ ký không khớp, từ chối ngay (`401` hoặc `403`) và không đổi trạng thái đơn hàng. | TC-040 chỉ xem guard và EXT-001 dùng token user hợp lệ, chưa kiểm token bị giả mạo payload không ký lại. |
| API3-EXT-022 | Kiểm thử đồng thời (Concurrency / Race Condition) | FR-10 / FR-18 | Hai request đổi trạng thái cùng lúc trên một đơn (`confirmed` và `canceled`) | 1. Có một đơn hàng hợp lệ ở trạng thái ban đầu cho phép chuyển đổi.<br>2. Gửi đồng thời hai request `PUT /api/admin/orders/:id/status`: một cái đổi sang `confirmed`, một cái đổi sang `canceled`.<br>3. Kiểm tra trạng thái cuối cùng trong DB và response của cả hai request. | Không xảy ra race condition làm hỏng dữ liệu; đơn chỉ chốt ở một trạng thái hợp lệ nhất quán, request thua nhận phản hồi xung đột/không hợp lệ rõ ràng (`409` hoặc `400`). | Chưa kiểm tranh chấp đồng thời khi hai trạng thái cạnh tranh cùng cập nhật một đơn. |
| API3-EXT-023 | Kiểm thử tác dụng phụ (Side Effect) | FR-13 (Doanh thu dashboard) | Chuyển đơn sang `delivered` và kiểm tra cộng doanh thu lên dashboard | 1. Ghi nhận doanh thu hiện tại trên dashboard (và trạng thái đơn trước khi chuyển).<br>2. Admin gọi `PUT /api/admin/orders/:id/status` chuyển đơn sang `delivered`.<br>3. Truy vấn dữ liệu doanh thu dashboard. | Đơn chuyển sang `delivered` thành công và giá trị đơn được cộng đúng vào doanh thu trên dashboard theo FR-13 (không cộng trùng nếu gọi lại). | Chưa kiểm tác dụng phụ lên số liệu doanh thu dashboard khi đơn chuyển sang `delivered`. |
| API3-EXT-024 | Kiểm thử ngoại lệ nghiệp vụ | FR-10 (Chính sách hủy đơn) | User tự hủy đơn đang ở trạng thái `shipping` qua endpoint hủy | 1. Có đơn hàng của user hiện đang ở trạng thái `shipping`.<br>2. User dùng token của chính mình gọi endpoint hủy đơn. | Request bị từ chối (`400` hoặc `403`) theo FR-10, trạng thái đơn vẫn là `shipping`. | FR-10 cấm hành vi này nhưng chưa có ca kiểm thử nào bao phủ. |
| API3-EXT-025 | Toàn vẹn dữ liệu & cô lập bản ghi | FR-10 / FR-18 | Admin đổi trạng thái một đơn và xác minh các đơn của user khác giữ nguyên | 1. Có đơn `ord_1` của user A và đơn `ord_2` của user B (cùng trạng thái ban đầu).<br>2. Admin gọi `PUT /api/admin/orders/ord_1/status` đổi sang trạng thái mới.<br>3. Kiểm tra trạng thái của `ord_1` và `ord_2`. | `ord_1` cập nhật đúng trạng thái mới; `ord_2` và các đơn khác giữ nguyên trạng thái và dữ liệu ban đầu. | Chưa kiểm tính cô lập khi admin cập nhật một đơn để đảm bảo đơn của user khác không bị ảnh hưởng. |
