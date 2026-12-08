# API1 – Audit bộ test case AI

| VALID | INVALID | INCOMPLETE | Tổng |
|---|---|---|---|
| 8 | 0 | 32 | 40 |

Nhãn đánh giá dự thảo gốc. Bản sửa là thiết kế đề xuất để chuẩn hóa fixture và oracle. Kết quả thực thi xem trong [báo cáo Newman](04_execution.md). Những ca review mã nguồn được kiểm bằng nguồn hoặc kết quả phân tích tĩnh.

| TC_ID | Yêu cầu | Ca kiểm thử | Nhãn | Căn cứ | Bản sửa |
|---|---|---|---|---|---|
| API1-TC-001 | FR-02 | Đăng nhập bằng thông tin hợp lệ | VALID | FR-02 và spec xác định request đăng nhập và phản hồi thành công. | — |
| API1-TC-002 | FR-02 | Email chưa đăng ký | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-003 | FR-02 | Thiếu email | INCOMPLETE | FR-02 định nghĩa từ chối. P-14 đã làm rõ kết quả của đúng lớp dữ liệu này. | Với tài khoản chưa khóa, kỳ vọng 401 JSON, error = Invalid email or password và không có token. Ghi 401 là baseline SUT. |
| API1-TC-004 | FR-02 | Email null | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-005 | FR-02 | Email rỗng | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-006 | FR-02 | Email kiểu số | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-007 | FR-02 | Email kiểu boolean | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-008 | FR-02 | Email kiểu mảng | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-009 | FR-02 | Email kiểu đối tượng | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-010 | FR-02 | Email thiếu phần miền | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-011 | FR-02 | Email có khoảng trắng biên | INCOMPLETE | FR-02 không định nghĩa chuẩn hóa danh tính hay mật khẩu. | Dùng hai request đối chứng trên fixture mở: giá trị gốc và giá trị đã biến đổi. Ghi status, có/không JWT và khác biệt. Phân loại characterization. |
| API1-TC-012 | FR-02 | Thay case phần local của email | INCOMPLETE | FR-02 không định nghĩa chuẩn hóa danh tính hay mật khẩu. | Dùng hai request đối chứng trên fixture mở: giá trị gốc và giá trị đã biến đổi. Ghi status, có/không JWT và khác biệt. Phân loại characterization. |
| API1-TC-013 | FR-02 | Email tiếng Việt | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-014 | FR-02 | Email dài 4096 ký tự ở phần local | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-015 | FR-02 | Mật khẩu sai | INCOMPLETE | FR-02 định nghĩa từ chối. P-14 đã làm rõ kết quả của đúng lớp dữ liệu này. | Với tài khoản chưa khóa, kỳ vọng 401 JSON, error = Invalid email or password và không có token. Ghi 401 là baseline SUT. |
| API1-TC-016 | FR-02 | Thiếu mật khẩu | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-017 | FR-02 | Mật khẩu null | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-018 | FR-02 | Mật khẩu rỗng | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-019 | FR-02 | Mật khẩu kiểu số | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-020 | FR-02 | Mật khẩu kiểu boolean | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-021 | FR-02 | Mật khẩu kiểu mảng | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-022 | FR-02 | Mật khẩu kiểu đối tượng | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-023 | FR-02 | Mật khẩu tiếng Việt khớp fixture | INCOMPLETE | FR-02 hỗ trợ kiểm thông tin khớp nhưng chưa có fixture xác nhận mật khẩu Unicode. | Tạo và xác nhận tài khoản thử với mật khẩu Unicode qua cơ chế fixture. Chỉ kiểm 200 và JWT sau khi fixture được thiết lập. |
| API1-TC-024 | FR-02 | Mật khẩu có khoảng trắng biên | INCOMPLETE | FR-02 không định nghĩa chuẩn hóa danh tính hay mật khẩu. | Dùng hai request đối chứng trên fixture mở: giá trị gốc và giá trị đã biến đổi. Ghi status, có/không JWT và khác biệt. Phân loại characterization. |
| API1-TC-025 | FR-02 | Mật khẩu rất dài | INCOMPLETE | FR-02 yêu cầu thông tin khớp tài khoản. Tài liệu chưa định nghĩa status HTTP cho lớp đầu vào này. | Dùng tài khoản mới hoặc reset bộ đếm. Xác nhận giá trị thử không khớp fixture, kiểm không cấp JWT và ghi nhận status thực tế. |
| API1-TC-026 | FR-02 | Body JSON thiếu Content-Type | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-027 | FR-02 | Body JSON với media type text/plain | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-028 | FR-02 | Media type có charset UTF-8 | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-029 | FR-02 | Tuyến đăng nhập không cần Authorization | VALID | FR-02 và spec xác định request đăng nhập và phản hồi thành công. | — |
| API1-TC-030 | FR-02 | Đăng nhập có sẵn token hợp lệ | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-031 | FR-02 | Body có trường ghi chú | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-032 | FR-02 | Query có tham số ghi chú | INCOMPLETE | FR-02/API spec chưa nêu chính sách cho biến thể này. | Dùng request JSON hợp lệ làm đối chứng, thay duy nhất đầu vào nêu ở tiêu đề. Ghi status, media type, có/không JWT. Đánh giá theo chính sách được duyệt. |
| API1-TC-033 | FR-02 | Vẫn mở sau hai lần sai | VALID | FR-02 quy định tài khoản bị khóa 30 giây sau lần sai thứ ba liên tiếp. Ca này kiểm phía được phép đăng nhập. | — |
| API1-TC-034 | FR-02 | Còn khóa ở khoảng giây 29 | INCOMPLETE | FR-02 quy định tài khoản bị khóa 30 giây sau lần sai thứ ba liên tiếp. Mốc bắt đầu đo và cách kiểm soát thời gian chưa xác định. | Dùng fixture độc lập, đo từ khi lượt sai thứ ba hoàn tất phía server, chạy ở t=29 s qua đồng hồ kiểm soát. Kỳ vọng không JWT. Ghi mã HTTP quan sát. |
| API1-TC-035 | FR-02 | Mở lại sau mốc 30 giây | VALID | FR-02 quy định tài khoản bị khóa 30 giây sau lần sai thứ ba liên tiếp. Ca này kiểm phía được phép đăng nhập. | — |
| API1-TC-036 | FR-02 | Lượt đúng ngắt chuỗi sai | INCOMPLETE | FR-02 nói rõ sai liên tiếp nhưng chuỗi request chưa đếm đủ. | Trên tài khoản mở, chạy Sai–Sai–Đúng–Sai–Sai–Đúng. Cả hai lượt đúng phải cấp JWT. |
| API1-TC-037 | SEC-01 | Response không chứa dữ liệu mật khẩu | VALID | Kiểm lộ dữ liệu qua response đăng nhập. Yêu cầu AI gán là SEC-01; căn cứ dùng khi chấm là FR-19 (không lộ mật khẩu) theo suy diễn, vì FR-19 viết cho màn quản trị. SEC-01 về lưu trữ cần bằng chứng riêng. | — |
| API1-TC-038 | SEC-05 | Truy vấn đăng nhập dùng tham số bind | VALID | SEC-05 quy định truy vấn tham số hóa. Review mã nguồn phù hợp với yêu cầu này. | — |
| API1-TC-039 | FR-02 | Content-Type phản hồi thành công | VALID | API spec ghi nhận phản hồi 200 có token JWT và user. Kiểm JSON và kiểu token phù hợp. | — |
| API1-TC-040 | FR-02 | Kiểu của token | VALID | API spec ghi nhận phản hồi 200 có token JWT và user. Kiểm JSON và kiểu token phù hợp. | — |

Nguồn: [SRS](../../docs/spec/SRS_eshop_README.md), [API spec](../../docs/spec/api_specification.md), [P-14](../../ai-audit/inputs/P-14_responses.md) và [P-17](../../ai-audit/inputs/P-17_gap_confirmation.md).

## Ca P-17 chờ audit

Bộ AI hiện có 42 ID: 40 ca P-15 đã audit và 2 ca P-17 chờ audit. Tỷ lệ nhãn ở bảng tổng kết vẫn tính trên 40 ca gốc (mẫu số 122 cho cả bộ).

| TC_ID | Yêu cầu | Ca kiểm thử | Trạng thái |
|---|---|---|---|
| API1-TC-041 | FR-02 | Content-Type rỗng | CHƯA AUDIT |
| API1-TC-042 | FR-02 | Lỗi parser JSON không lộ chi tiết | CHƯA AUDIT |

## Ý kiến reviewer AI (P-20) – chấp nhận / bác bỏ

Claude Code chạy P-20 ngày 2026-12-08 trên toàn bộ bảng nhãn ở trên ([log](../../ai-audit/logs/P-20_r2.md)). AI không sửa bảng. Cột Quyết định và Lý do do người làm bài điền.

| # | TC | Nhận xét AI | Quyết định | Lý do |
|---|---|---|---|---|
| R1-1 | API1-TC-033, API1-TC-034, API1-TC-035 | Căn cứ ghi "khóa sau ba lần sai liên tiếp trong 30 giây". FR-02 nói khóa khi sai từ 3 lần liên tiếp, và **thời gian khóa** là 30 giây. SRS không có cửa sổ đếm 30 giây. Lý do cần viết lại theo đúng FR-02. | Chấp nhận | FR-02 quy định tài khoản bị khóa 30 giây sau lần sai thứ ba liên tiếp. Giữ nhãn hiện tại của API1-TC-033/034/035 và sửa căn cứ. Ca 034 vẫn INCOMPLETE vì cần xác định mốc đo và cách kiểm soát thời gian. |
| R1-2 | API1-TC-035 | Nhãn VALID không nhất quán với API1-TC-034 (INCOMPLETE vì cần đồng hồ kiểm soát). Ca "sau giây 31" có cùng vấn đề đo mốc từ lượt sai thứ ba phía server (FR-02). Có thể cùng là INCOMPLETE, hoặc cả hai VALID nếu chấp nhận sai số đồng hồ thật. | | |
| R1-3 | API1-TC-033 | Tiền điều kiện "Fixture có 2 lần sai liên tiếp" thiếu bước reset bộ đếm trước đó. Response P-14 cho thấy `login_attempts` còn giữ giá trị 2 sau chuỗi capture, nên chạy lại có thể thành 3 lần sai và khóa (FR-02). | | |
| R1-4 | API1-TC-037 | Căn cứ SEC-01 nói về lưu trữ mật khẩu, không nói về response. Căn cứ trực tiếp hơn là FR-19 ("không lộ mật khẩu") và SEC-07 cho `reset_token`. Nhãn VALID có thể giữ, nhưng cần ghi rõ yêu cầu suy diễn. BUG-004 dùng cùng căn cứ nên cũng nên xem lại. | Chấp nhận | Giữ API1-TC-037 là VALID cho kiểm tra lộ dữ liệu qua response. BUG-004 dùng FR-19 làm căn cứ bảo mật suy diễn cho login, vì yêu cầu này viết cho màn quản trị. Bằng chứng trực tiếp là response login trả `user.password` chứa mật khẩu. SEC-01 cần bằng chứng riêng về cách lưu trữ. SEC-07 chỉ liên hệ với kiểm tra dữ liệu khôi phục, và `reset_token: null` chưa chứng minh vi phạm SEC-07. |
| R1-5 | API1-TC-038 | Review mã nguồn theo SEC-05 không thực thi được qua API. VALID là hợp lý với tư cách kiểm tra tĩnh, nhưng không nên đếm chung với ca HTTP khi tính tỉ lệ VALID hay độ phủ thực thi. | | |
| R1-6 | API1-TC-029 | Căn cứ chép nguyên văn của API1-TC-001 và không nói về Authorization. FR-02 chỉ yêu cầu gửi token ở "các yêu cầu có xác thực"; nên nêu rõ login là tuyến không cần xác thực. | | |
| R1-7 | API1-TC-003, API1-TC-015 | INCOMPLETE với bản sửa 401 là "baseline SUT". Riêng thông điệp `Invalid email or password` có căn cứ SRS: FR-02 yêu cầu "không để lộ chi tiết nguyên nhân". Phần assertion thông điệp có thể chấm Pass/Fail, phần mã 401 vẫn là quan sát. | | |
| R1-8 | API1-TC-002, API1-TC-004…010, API1-TC-016…022, API1-TC-025 | 16 dòng dùng chung một câu lý do và một bản sửa. Expected "không cấp JWT" đã suy được từ FR-02, chỉ status HTTP bỏ ngỏ. Nếu quy ước nhãn chấp nhận "status quan sát + invariant FR-02" thì một số ca có thể là VALID; nếu không, cần ghi quy ước này rõ một lần ở đầu bảng. | | |
| R1-9 | API1-TC-039, API1-TC-040 | Hai ca dùng cùng request với API1-TC-001 và chỉ khác assertion. Đây là trường hợp tương tự API3-TC-042 (bị gán INVALID vì trùng). Cần thống nhất tiêu chí trùng giữa hai API. | | |
| R1-10 | API1-TC-023 | Tiền điều kiện cần tạo tài khoản mật khẩu Unicode, nhưng spec chỉ có API đăng ký ở §1.1; nên ghi rõ dùng `POST /api/register` làm bước dựng fixture để ca thực thi được qua API. | | |
