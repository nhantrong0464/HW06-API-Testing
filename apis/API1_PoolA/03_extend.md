# API1 – Test case bổ sung

Năm ca đợt đầu là bản đề xuất có AI hỗ trợ để người làm bài rà soát và xác nhận. Các ca còn mục tiêu riêng đã chạy Newman ngày 2026-12-08 ([kết quả](04_execution.md)).

Quyết định của người làm bài (2026-12-08): các ca này **chưa được tính vào chỉ tiêu ca tự viết**. Chỉ tính những ca người làm bài thực sự tự soạn và có mục tiêu riêng. API1-EXT-001 trùng mục tiêu với API1-TC-042 (P-17) nên đã gộp bước đối chứng vào API1-TC-042 và bỏ khỏi số đếm EXT. API1-EXT-002 trùng mục tiêu với API1-TC-041 (P-17) nên đã gộp bước đối chứng vào API1-TC-041 và bỏ khỏi số đếm EXT. Còn 3 ca EXT đề xuất có mục tiêu riêng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API1-EXT-001 (đã gộp vào API1-TC-042) | Schema / security | FR-02 | JSON hỏng trả lỗi an toàn | Dùng fixture tài khoản đang mở, gửi raw JSON thiếu dấu đóng, sau đó gửi login chuẩn đối chứng. | Từ chối body hỏng, không JWT. Không trả stack trace hay đường dẫn nội bộ. Đối chứng vẫn đăng nhập được. | Bộ gốc chỉ kiểm response JSON của ca thành công và các biến thể giá trị. |
| API1-EXT-002 (đã gộp vào API1-TC-041) | EP | FR-02 | Content-Type rỗng | Gửi cùng body login hợp lệ cho hai request. Một request đặt header Content-Type rỗng và tắt tự sinh header. Request đối chứng dùng application/json. | Ghi status, media type và có/không JWT của cả hai. Khi bị từ chối, response không chứa JWT. Header rỗng được kiểm riêng khỏi header vắng. | TC-026 chỉ bỏ hẳn header. Chính sách Media type rỗng chưa được mô tả. |
| API1-EXT-003 | State | FR-02 | Bộ đếm giữa hai tài khoản độc lập | Dùng hai user fixture A và B. Gửi hai lượt sai cho A, một lượt sai cho B, rồi đăng nhập đúng B và A. | Cả B và A nhận JWT. Lượt sai của B không cộng vào ngưỡng của A. | Các ca chuỗi gốc chỉ dùng một tài khoản. |
| API1-EXT-004 | State / BVA | FR-02 | Lượt đúng ngay sau lần sai thứ ba | Dùng user fixture đang mở. Gửi đúng ba lượt sai liên tiếp, rồi gửi mật khẩu đúng ngay khi lượt thứ ba hoàn tất và trước 30 giây. | Lượt đúng bị từ chối và không cấp JWT. Chạy fixture đối chứng với hai lượt sai để xác nhận thông tin đúng. | TC-034 bắt đầu từ tài khoản đã khóa. Ca này xác minh thao tác kích hoạt khóa. |
| API1-EXT-005 | Schema / privacy | FR-02 / SEC-01 | Phạm vi dữ liệu user trong hai role | Đăng nhập bằng hai fixture riêng user/admin. Kiểm cấu trúc JSON trả về mà không in giá trị token hay dữ liệu bí mật. | Cả hai trả JWT. Không có trường password, password_hash, reset_token, OTP hoặc secret tại mọi cấp trong user. | TC-037 chỉ nêu mật khẩu và hash, chưa kiểm dữ liệu khôi phục trên hai role. |

## Năm ca EXT bổ sung

Bản nháp có AI hỗ trợ, đã chạy Newman ngày 2026-12-08 ([kết quả](04_execution.md#lần-chạy-2026-12-08--ca-p-17-và-ext)). Dùng tài khoản và dữ liệu thử riêng cho mỗi ca, trừ khi ca cần dùng cùng một fixture để đối chiếu. Gửi X-Student-Id theo cấu hình HW06. Kết quả dưới đây là kỳ vọng.

| TC_ID | Kỹ thuật | Yêu cầu | Tên ca | Tiền điều kiện và các bước | Kỳ vọng | Khoảng trống của bộ AI ban đầu |
|---|---|---|---|---|---|---|
| API1-EXT-006 | Tích hợp | FR-02 / API spec §2.1 | JWT mới dùng được để đọc hồ sơ | Tạo tài khoản thử có email và ID đã biết. Gửi `POST /api/login` với thông tin đúng. Lấy JWT vừa trả về và gọi `GET /api/users/me`. | Login trả `200` và JWT. `/api/users/me` trả hồ sơ khớp ID và email của fixture. Chỉ ghi kết quả đối chiếu, che JWT. | TC-001 kiểm response login, còn TC-040 kiểm kiểu token. Chưa gọi endpoint có xác thực bằng token vừa cấp. |
| API1-EXT-007 | State / BVA | FR-02 | Ba lượt sai liên tiếp cách nhau quá 30 giây | Dùng tài khoản thử còn mở và bộ đếm đã reset. Gửi hai lượt sai. Chờ trên 30 giây kể từ khi lượt hai hoàn tất, rồi gửi lượt sai thứ ba. Gửi thông tin đúng ngay sau lượt ba, trước khi hết 30 giây khóa. Dùng tài khoản độc lập để đối chứng rằng thông tin đúng có thể đăng nhập. | Lượt đúng sau lượt sai thứ ba bị từ chối và không có JWT. Ghi mốc bắt đầu, thời điểm gửi và response. Tài khoản đối chứng nhận JWT. | TC-033–036 kiểm số lượt sai hoặc thời điểm hết khóa. Chưa kiểm khoảng nghỉ giữa lượt sai thứ hai và thứ ba. |
| API1-EXT-008 | Tích hợp / trạng thái | FR-02 / FR-03 | Đăng nhập sau khi đặt lại mật khẩu | Dùng tài khoản thử đã xác nhận đăng nhập bằng mật khẩu cũ. Lấy OTP qua luồng đặt lại mật khẩu demo, dùng OTP để đặt mật khẩu mới hợp lệ, rồi gửi đúng một lần login với mật khẩu cũ và một lần với mật khẩu mới. | Mật khẩu cũ bị từ chối và không cấp JWT. Mật khẩu mới đăng nhập thành công và cấp JWT cho cùng tài khoản. Che OTP, mật khẩu và JWT trong bằng chứng. | TC-015 thử mật khẩu sai trên trạng thái tĩnh. Chưa kiểm đồng bộ thông tin xác thực sau khi đã đổi mật khẩu. |
| API1-EXT-009 | Schema / EP | API spec §1.2 / OpenAPI | Body cấp cao nhất là mảng một object | Với tài khoản thử đang mở, gửi `POST /api/login` có body là mảng chứa một object thông tin hợp lệ. Gửi lại cùng thông tin dưới dạng object theo đặc tả làm đối chứng. Giữ `Content-Type: application/json` ở cả hai lượt. | Body dạng mảng bị từ chối và không cấp JWT. Body dạng object đăng nhập được. Ghi mã lỗi thực đo cho mảng. | TC-008/021 đổi kiểu từng trường. Ca này đổi kiểu của toàn bộ body và giữ nguyên dữ liệu bên trong. |
| API1-EXT-010 | Quan hệ biến đổi / JSON | FR-02 / API spec §1.2 | Hai cách mã hóa JSON của cùng email | Dùng tài khoản thử có email bắt đầu bằng `a`. Gửi hai request có cùng thông tin hợp lệ, lần đầu ghi ký tự `a` trực tiếp, lần hai biểu diễn ký tự đó bằng escape JSON `\u0061` trong raw body. Giữ nguyên các trường khác. | Cả hai request trả `200`, nhận JWT và thông tin cùng tài khoản. So ID hoặc email đã giải mã. Ghi có JWT mà không so giá trị hai token. | TC-012/013 đổi giá trị email. Ca này đổi cách biểu diễn JSON của cùng một giá trị. |

## Đối chiếu P-25 cho đợt hai

Dùng cột “Khoảng trống của bộ AI ban đầu” trong bảng trên làm dự đoán. Đối chiếu với prompt P-11/P-12/P-15 và bộ ca gốc trong [01_generate.md](01_generate.md). Đây là phân tích cho các ca có AI hỗ trợ. Nhóm nguyên nhân nêu giả thuyết dựa trên hiện vật đã có.

| TC_ID | So với dự đoán | Phân tích P-25 | Nhóm nguyên nhân |
|---|---|---|---|
| API1-EXT-006 | Khớp một phần | P‑15 chốt assertion ở response login và TC‑001/040 chỉ xác nhận việc cấp token và kiểu dữ liệu. Collection có dùng token để dựng ca khác. Khoảng trống cụ thể là thiếu assertion hồ sơ đọc được bằng đúng danh tính của ca login này. | Prompt (a) / đặc thù API (c) |
| API1-EXT-007 | Khớp | Các ca FR‑02 có đếm lượt sai và đo thời gian từ lúc bị khóa. Chưa đổi khoảng cách giữa hai lượt sai trước ngưỡng. Cần tách thời gian chờ giữa các lần sai khỏi thời gian khóa sau lượt thứ ba. | Prompt (a) / đặc thù API (c) |
| API1-EXT-008 | Khớp | TC‑015 thay giá trị mật khẩu nhưng không thay trạng thái tài khoản. Thiếu luồng kết hợp đặt lại mật khẩu và đăng nhập, cùng fixture đăng nhập được trước khi reset và có OTP demo. | Prompt (a) / đặc thù API (c) |
| API1-EXT-009 | Khớp | EP gốc phân lớp kiểu của từng thuộc tính. Kiểm tra kiểu của node gốc phải được nêu riêng khi lập mô hình schema. Mảng cấp cao nhất là JSON hợp lệ về cú pháp và là biến thể khác ca lỗi parser. | Prompt (a) / model (b) |
| API1-EXT-010 | Khớp | TC‑012/013 thay giá trị email sau giải mã. Hai payload tương đương về giá trị cần một phép kiểm bất biến về danh tính, và phải giữ nguyên raw body để client không tự chuẩn hóa cách biểu diễn. | Prompt (a) / đặc thù API (c) |

## Phân tích vì sao AI bỏ sót (P-25) · đợt đầu

Claude Code chạy P-25 ngày 2026-12-08 ([log](../../ai-audit/logs/P-25_r2.md)). Cột "Khoảng trống của bộ AI ban đầu" ở trên là nhận định của người làm bài. Bảng dưới là phân tích của AI để đối chiếu. (a) prompt thiếu thông tin, (b) giới hạn model, (c) đặc thù API.

| TC | (a) Prompt | (b) Model | (c) API | Nguyên nhân chính |
|---|---|---|---|---|
| API1-EXT-001 | P-11 chỉ liệt kê giá trị của `email`/`password`, không có tầng parse body. | Mô hình suy luận trên giá trị JSON, mặc định body luôn parse được. | Spec không mô tả lỗi; trang HTML stack trace chỉ thấy khi chạy thật. | (b), (c) |
| API1-EXT-002 | Content-Type được cho như hằng số trong bảng header. | Gộp "vắng" và "rỗng" thành một lớp. | Postman tự thêm header, khó tạo trạng thái rỗng. | (b) |
| API1-EXT-003 | P-12 mô hình hóa một tài khoản, không hỏi về cô lập giữa nhiều người dùng. | FSM một thực thể. | FR-02 không nói rõ bộ đếm theo từng tài khoản. | (a) |
| API1-EXT-004 | P-12 yêu cầu 0-switch/1-switch, không yêu cầu biên tại sự kiện kích hoạt. | Chọn trạng thái "đã khóa" làm tiền điều kiện thay vì kiểm lượt gây khóa. | Phụ thuộc thời gian thực. | (b) |
| API1-EXT-005 | Prompt chưa có danh sách field của `user` vì lúc đó chưa có response thật. | Không biết dữ liệu thật, chỉ nghĩ tới `password`. | Spec không liệt kê field `user`. | (a), (c) |

Đánh giá: hai ca đầu nằm ở tầng HTTP/parser mà prompt không đưa vào mô hình tham số. P-17 sinh lại được chúng (API1-TC-041, API1-TC-042) khi khoảng trống được nêu rõ, nên chỗ thiếu là mô hình độ phủ chứ không phải khả năng sinh ca. Ca 3 và 5 cho thấy prompt nên luôn hỏi về nhiều tác nhân và nên có response thật trước P-15.
