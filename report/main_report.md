# HW06 · Báo cáo kiểm thử API EShop

- **Sinh viên:** Nguyễn Ngọc Nhân Trọng · 23120382
- **Repo công khai:** [nhantrong0464/HW06-API-Testing](https://github.com/nhantrong0464/HW06-API-Testing)
- **Lần chạy tham chiếu:** 07/12/2026 · localhost:3000 · EShop SUT commit `85af3ba`

## 1. SUT và phạm vi

| Pool | Endpoint | Yêu cầu chính |
|---|---|---|
| A | `POST /api/login` | FR-02 khóa 30 giây sau lần sai thứ ba liên tiếp, FR-19 (suy diễn) không lộ mật khẩu, SEC-05 truy vấn tham số hóa |
| B | `POST /api/apply-coupon` | FR-09 điều kiện C1–C5 và công thức tiền, SEC-02 yêu cầu JWT |
| C | `PUT /api/admin/orders/:id/status` | FR-10/18 chuyển trạng thái đơn, SEC-02/03 xác thực và vai trò admin |

Căn cứ: [SRS](../docs/spec/SRS_eshop_README.md), [đặc tả API](../docs/spec/api_specification.md) và [lựa chọn API](../docs/01_api_selection.md).

## 2. Sinh, rà soát và bổ sung ca

P-10 xác định đầu vào và fixture. P-11 phân hoạch tương đương và giá trị biên. P-12 lập mô hình trạng thái. P-13 xác định yêu cầu bảo mật phòng thủ. P-14 đối chiếu schema bằng 12 response đã lưu, P-15 lập bộ TC, P-16 lập ma trận phủ và P-17 quyết định từng khoảng trống. Mỗi TC gốc được gán nhãn theo khả năng kiểm được, nguồn của oracle và sự trùng lặp. Bản sửa nằm cùng hàng audit.

P-14 ghi nhận API1 trả error JSON khi sai thông tin và HTML chứa stack trace khi không parse được JSON. API2 có đủ hai trường tiền kiểu số nhưng công thức trả sai. API3 trả 400 cho ca role user trên cạnh confirmed → confirmed. Để đánh giá guard phân quyền, ca bổ sung chọn cạnh pending → confirmed và đọc lại trạng thái. [P-14](../ai-audit/inputs/P-14_responses.md), [P-17](../ai-audit/inputs/P-17_gap_confirmation.md)

## 3. API1 · Đăng nhập

Bộ 40 ca bao phủ kiểu dữ liệu, media type, khóa tài khoản và schema. Audit giữ 7 ca VALID, các ca còn lại cần fixture cụ thể hoặc oracle được xác nhận. Các ca bổ sung đề xuất kiểm parser (đã gộp vào API1-TC-041/042), sự độc lập của bộ đếm, thao tác kích hoạt khóa và dữ liệu trả về theo role. Newman xác nhận HTTP/JSON/JWT của ca thành công và phát hiện trường nhạy cảm trong user ở cả bốn lượt chạy. [Audit API1](../apis/API1_PoolA/02_audit.md), [Extend API1](../apis/API1_PoolA/03_extend.md), [Kết quả API1](../reports/newman/API1.html)

## 4. API2 · Áp mã giảm giá

Bộ 40 ca bao phủ bảng C1–C5, các mốc 300000 và 500000, loại mã phần trăm và cố định. Audit giữ 11 ca VALID; API2-TC-034/035 chuyển sang INCOMPLETE vì chưa có fixture xác nhận lượt dùng qua checkout. Các ca bổ sung đề xuất đối chiếu tỷ lệ ở hai tổng, giới hạn lượt VIP100, lượt theo từng user và mã inactive; ca parser đã gộp vào API2-TC-043. Newman ghi nhận sai công thức SAVE10 và từ chối BIGBUY ở đúng ngưỡng. P-14 và xác minh ngoài Newman ghi nhận API áp mã khi thiếu JWT. [Audit API2](../apis/API2_PoolB/02_audit.md), [Extend API2](../apis/API2_PoolB/03_extend.md), [Kết quả API2](../reports/newman/API2.html)

## 5. API3 · Cập nhật trạng thái đơn

Bộ 42 ca bao phủ cạnh, URL ID, tham số status và guard. Audit giữ 11 ca VALID, phát hiện một ca trùng và đề xuất chuyển các cạnh cấm từ review thành ca HTTP có bước đọc lại đơn. Các ca bổ sung đề xuất kiểm role trên cạnh hợp lệ, khôi phục sau cạnh cấm, đơn đối chứng và trạng thái kết thúc; ca status sai kiểu đã gộp vào API3-TC-047. Newman xác nhận confirmed → shipping và confirmed → canceled, gồm đọc lại đơn. [Audit API3](../apis/API3_PoolC/02_audit.md), [Extend API3](../apis/API3_PoolC/03_extend.md), [Kết quả API3](../reports/newman/API3.html)

## 6. Postman, Newman và CI/CD

Collection thực thi có environment local/CI, pre-request gắn X-Student-Id, test scripts, JSON Schema, chaining và CSV. Collection demo Mock/Monitor dùng ví dụ hợp đồng FR-09 đã tách khỏi kết quả SUT. Bằng chứng đã có: [Console](../evidence/console/console.png) với header X-Student-Id tới localhost, [Collection Runner](../evidence/postman-features/collection-runner.png), [Mock Server](../evidence/postman-features/mock-server.png) tại `https://d6a0fc0f-5bd4-4e23-9cd7-336b805cc510.mock.pstmn.io`, [Monitor](../evidence/postman-features/monitor.png) Healthy 2/2. Gói Postman Free khóa data file trong Runner ([ảnh](../evidence/postman-features/runner-datafile-paywall.png)), nên CSV được chạy bằng Newman: `API2_runner.csv` 2 iteration ([report](../reports/newman/API2-data-driven.html)). [Postman features](../docs/postman_features.md)

| Newman local | Request | Assertion | Pass | Fail |
|---|---:|---:|---:|---:|
| API1 | 4 | 20 | 16 | 4 |
| API2 | 8 | 20 | 14 | 6 |
| API3 | 40 | 12 | 12 | 0 |
| **Tổng** | **52** | **52** | **42** | **10** |
| API1-Extended (08/12) | 59 | 27 | 21 | 6 |
| API2-Extended (08/12) | 66 | 29 | 14 | 15 |
| API3-Extended (08/12) | 246 | 78 | 74 | 4 |
| **Tổng 08/12** | **371** | **134** | **109** | **25** |
| API1-SelfWritten (08/12) | 30 | 18 | 17 | 1 |
| API2-SelfWritten (08/12) | 24 | 12 | 6 | 6 |
| API3-SelfWritten (08/12) | 32 | 10 | 6 | 4 |
| **Tổng ca tự viết** | **86** | **40** | **29** | **11** |

Số request có bước dựng fixture. CI chạy scope luồng chính và bỏ qua hai assertion gắn known bug trong lần pass. Lần demo thứ hai chủ động tạo một ca fail bằng cách đổi kỳ vọng HTTP của API3-TC-003. [CI/CD report](../reports/cicd/cicd_report.md), [Run A](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47760785094), [Run B](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47760901778)

## 7. Bug summary

| Bug | API | Phát hiện | Cấp độ |
|---|---|---|---|
| [BUG-001](https://github.com/nhantrong0464/HW06-API-Testing/issues/1) | API2 | Sai công thức giảm giá phần trăm | Critical |
| [BUG-002](https://github.com/nhantrong0464/HW06-API-Testing/issues/2) | API2 | Từ chối tại đúng ngưỡng tối thiểu | Major |
| [BUG-003](https://github.com/nhantrong0464/HW06-API-Testing/issues/3) | API2 | Áp mã khi thiếu JWT | Critical |
| [BUG-004](https://github.com/nhantrong0464/HW06-API-Testing/issues/4) | API1 | Phản hồi login chứa mật khẩu | Critical |
| [BUG-005](https://github.com/nhantrong0464/HW06-API-Testing/issues/5) | API1, API2, API3 | Body không parse được trả stack trace | Major |
| [BUG-006](https://github.com/nhantrong0464/HW06-API-Testing/issues/6) | API1 | Khóa sau 2 lần sai, khóa quá 30 giây | Major |
| [BUG-007](https://github.com/nhantrong0464/HW06-API-Testing/issues/7) | API3 | Role user gọi được API admin đổi trạng thái | Critical |
| [BUG-008](https://github.com/nhantrong0464/HW06-API-Testing/issues/8) | API3 | Chuyển được canceled → delivered | Major |
| [BUG-009](https://github.com/nhantrong0464/HW06-API-Testing/issues/9) | API2 | Xét lượt dùng mã theo `user_id` trong body | Major |
| [BUG-010](https://github.com/nhantrong0464/HW06-API-Testing/issues/10) | API3 (endpoint hủy) | User hủy được đơn đang shipping | Major |

Chi tiết và ảnh issue nằm trong [bug report](../bugs/bug_report.md).

## 8. Thiết kế generator

Generator đọc hợp đồng, tạo mô hình, sinh ca, đối chiếu mẫu response có thật và trả ma trận độ phủ cho người duyệt. Các điểm duyệt chốt yêu cầu, fixture, khoảng trống và oracle. Thiết kế, pseudocode và [sơ đồ tự viết bằng Mermaid](../agent-skill/diagram/generator.png) ([nguồn](../agent-skill/diagram/generator.mmd)) đã có. Video demo (tùy chọn) chưa thực hiện. [Thiết kế](../agent-skill/design.md), [Pseudocode](../agent-skill/pseudocode.py)

## 9. Test summary

| API | AI gốc đã audit | VALID | INVALID | INCOMPLETE | P-17 (đã audit) | EXT đề xuất (AI hỗ trợ) | EXT tự viết | TC có Newman | TC pass | TC fail | Bug |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| API1 | 40 | 7 | 0 | 33 | 2 | 3 | 5 | 19 | 13 | 6 | 3 |
| API2 | 40 | 11 | 0 | 29 | 4 | 4 | 5 | 19 | 5 | 14 | 5 |
| API3 | 42 | 11 | 1 | 30 | 8 | 4 | 5 | 37 | 33 | 4 | 4 |
| **Tổng** | **122** | **29** | **1** | **92** | **14** | **11** | **15** | **75** | **51** | **24** | **10** |

TC có Newman được đếm theo ID duy nhất có assertion phù hợp. Một request login có thể kiểm nhiều ID. Lần chạy thứ hai ngày 08/12/2026 (thư mục `API*-Extended`) chạy 53 ID gồm 14 ca P-17, 14 ca sửa G3-9 (API3-TC-006…019) và 25 ca EXT có AI hỗ trợ: 371 request (gồm request dựng fixture), 134 assertion với 109 pass, 25 fail; 38 ca PASS, 15 ca FAIL, API2-EXT-005 BLOCKED vì không dựng được mã inactive. Lần chạy này phát hiện 4 bug mới, đã lập issue #5…#8 (BUG-005…008: stack trace khi body không parse được, khóa sau 2 lần sai, role user gọi được API admin, cạnh canceled → delivered). Cột Bug đếm bug theo API; BUG-005 xuất hiện ở cả ba API nên tổng là 10 bug duy nhất. Bộ AI có 136 ID: 122 ca P-15 và 14 ca P-17 đã audit. Sau P-20, bộ gốc có 29/122 VALID (23,8%), 1 INVALID và 92 INCOMPLETE. Nhóm P-17 có 4 VALID và 10 INCOMPLETE. Cột EXT đếm 11 ca đề xuất có AI hỗ trợ của đợt đầu còn mục tiêu riêng (4 ca trùng đã gộp vào API1-TC-041/042, API2-TC-043, API3-TC-047). Nhóm EXT đợt hai có 15 ca do AI hỗ trợ (5/5/5). Đối chiếu P-25 trong ba file 03_extend.md cho thấy 10 dự đoán khớp và 5 khớp một phần. Nhóm EXT tự viết có 15 ca (5/5/5: API1-EXT-011…015, API2-EXT-016…020, API3-EXT-021…025), do người làm bài tự soạn nội dung, ý tưởng hướng kiểm thử tham khảo gợi ý của AI. Lần chạy thư mục `API*-SelfWritten` ngày 08/12/2026: 86 request, 40 assertion với 29 pass, 11 fail; 8 ca PASS, 6 ca FAIL, API3-EXT-023 BLOCKED vì SUT không có endpoint dashboard. Ca tự viết phát hiện 2 bug mới, đã lập issue #9, #10: BUG-009 (apply-coupon lấy `user_id` từ body thay vì token, API2-EXT-016) và BUG-010 (user hủy được đơn đang shipping, API3-EXT-024); API2-EXT-020 tái hiện BUG-003. BUG-006 được ghi nhận ở API1-EXT-003/004 đợt đầu, với quan sát bổ sung ở API1-EXT-007 đợt hai. BUG-007 được ghi nhận ở API3-EXT-001 đợt đầu. [Workbook](../excel/HW06_TestCases.xlsx)

## Phụ lục

- [AI Audit Report](../ai-audit/ai_audit_report.md) ghi các tương tác đã có trong repo.
- [AI Critique](../ai-audit/ai_critique.md) là bản nháp 236 từ cần người làm bài xác nhận theo trải nghiệm của mình.
