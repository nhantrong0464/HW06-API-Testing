# Thiết kế AI-driven API Test Generator

Thiết kế có AI hỗ trợ ở phần văn bản. Sơ đồ [generator.png](diagram/generator.png) do người làm bài tự viết bằng Mermaid ([nguồn](diagram/generator.mmd)); bản phác có AI hỗ trợ được giữ riêng ở [generator_ai_draft.mmd](diagram/generator_ai_draft.mmd).

## 1. Mục tiêu và phạm vi

Sinh test case REST/JSON cho một endpoint mỗi lượt. Người dùng là tester có SRS, đặc tả API, dữ liệu kiểm thử và quyền truy cập môi trường thử. Generator giúp truy vết từ điều kiện nghiệp vụ tới test case và kiểm thử được lặp lại.

## 2. Input và output

| Nhóm | Hiện vật |
|---|---|
| Đầu vào bắt buộc | Method, path, API spec/OpenAPI, SRS, yêu cầu đã gắn ID. Người duyệt cung cấp fixture và quy tắc reset nếu endpoint có trạng thái. |
| Đầu vào tùy chọn | Response thực đã che bí mật, đồng hồ kiểm thử điều khiển được, sơ đồ trạng thái, số liệu kiểm thử trước. |
| Đầu ra | Bảng TC Markdown/CSV có ID, kỹ thuật, truy vết FR/SEC, tiền điều kiện, bước chạy, expected và căn cứ. Ma trận phủ, danh sách khoảng trống và bản xuất Postman cho các ca đã duyệt chạy. |

## 3. Thành phần

| Thành phần | Trách nhiệm |
|---|---|
| Đọc đặc tả | Kiểm method/path và gắn yêu cầu với trích đoạn nguồn. Ghi mâu thuẫn và mục chưa có căn cứ. |
| Lập mô hình | Tạo lớp tương đương, biên, bảng quyết định, cạnh trạng thái, schema và các yêu cầu bảo mật phòng thủ. |
| Sinh và đối chiếu | Tạo ứng viên có oracle, đối chiếu response quan sát, phát hiện trùng dựa trên fixture, hành động và oracle. |
| Kiểm độ phủ | Gắn TC với FR/SEC, lớp EP, điểm BVA và cạnh. Xuất ma trận và liệt kê phần chưa phủ. |
| Duyệt và xuất | Nhận quyết định của tester, sửa mục thiếu, bổ sung khoảng trống đã xác nhận và xuất các ca có fixture chạy được. |

## 4. Luồng xử lý

1. P-10 lập bảng tham số. Người duyệt chốt nguồn, điều kiện nghiệp vụ và fixture trước khi tạo ứng viên.
2. P-11–P-14 dựng EP/BVA, bảng quyết định, bảng trạng thái, kiểm tra bảo mật phòng thủ và schema. P-14 giữ riêng expected theo hợp đồng và actual theo bằng chứng. Tester duyệt các mẫu được dùng làm baseline.
3. P-15 sinh ca, chuẩn hóa dữ liệu, phát hiện trùng. P-16 lập ma trận truy vết. Tester phân loại khoảng trống thành thiếu thật, bác bỏ hoặc hoãn.
4. P-17 chỉ bổ sung mục xác nhận thiếu, tối đa hai vòng, rồi ghi các khoảng trống còn lại. Tester duyệt kết quả kỳ vọng và kế hoạch dựng, reset, dọn fixture.
5. Generator tạo bản nháp Postman cho các ca đã đủ căn cứ và fixture. Tester đối chiếu script với expected và duyệt các ca được xuất. [Bảng quyết định P-60 và bước P-61](../ai-audit/inputs/P-60_P-62_generator_design.md#p-61--các-bước-đã-chốt-sau-khi-xử-lý-phản-biện-p-60)

## 5. Kiểm soát chất lượng

- Kiểm mỗi expected có ít nhất một trích dẫn tới hợp đồng hoặc được đánh dấu characterization. Với status HTTP còn bỏ ngỏ, testcase ghi invariant nghiệp vụ và lưu status quan sát riêng.
- Kiểm độ phủ yêu cầu bằng số FR/SEC đã có ít nhất một TC được duyệt chia cho tổng FR/SEC trong phạm vi. Đếm riêng độ phủ lớp EP, điểm BVA và cạnh, ghi rõ tổng số mục mỗi nhóm.
- Kiểm tỷ lệ VALID của bộ gốc bằng số ca VALID chia cho số ca AI. Sau P-20, bộ gốc HW06 có 29/122 ca VALID (23,8%). Nhóm P-17 có 4/14 ca VALID và được thống kê riêng. Số liệu thực thi và số TC bổ sung theo dõi riêng trong workbook.
- Đọc lại thứ cần bảo toàn sau thao tác ghi. Khi dữ liệu thay đổi giữa các ca như lượt dùng coupon, tài khoản khóa hoặc trạng thái đơn, seed lại trước ca kế tiếp.

## 6. Giới hạn

Chất lượng phụ thuộc vào đặc tả và fixture. Đồng hồ thật gây nhiễu ở các ngưỡng thời gian hẹp. Sample response giúp định hình validator nhưng có thể phản ánh lỗi của SUT. Việc chốt hợp đồng và đánh giá bằng chứng thực thi thuộc người duyệt.

## 7. Minh họa

API2 có C3 tổng đơn ≥ ngưỡng. Với SAVE10, tạo ba ca 299999, 300000, 300001. Ca thấp hơn bị từ chối, ca ở ngưỡng giảm 30000 và ca trên ngưỡng đủ điều kiện. Nếu đặc tả thiếu quy tắc làm tròn, giữ số tiền ca trên ngưỡng ở trạng thái chờ xác nhận. [Pseudocode](pseudocode.py)
