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

Bộ 40 ca bao phủ kiểu dữ liệu, media type, khóa tài khoản và schema. Audit giữ 8 ca VALID, các ca còn lại cần fixture cụ thể hoặc oracle được xác nhận. Các ca bổ sung đề xuất kiểm parser (đã gộp vào API1-TC-041/042), sự độc lập của bộ đếm, thao tác kích hoạt khóa và dữ liệu trả về theo role. Newman xác nhận HTTP/JSON/JWT của ca thành công và phát hiện trường nhạy cảm trong user ở cả bốn lượt chạy. [Audit API1](../apis/API1_PoolA/02_audit.md), [Extend API1](../apis/API1_PoolA/03_extend.md), [Kết quả API1](../reports/newman/API1.html)

## 4. API2 · Áp mã giảm giá

Bộ 40 ca bao phủ bảng C1–C5, các mốc 300000 và 500000, loại mã phần trăm và cố định. Audit giữ 9 ca VALID; API2-TC-034/035 chuyển sang INCOMPLETE vì chưa có fixture xác nhận lượt dùng qua checkout. Các ca bổ sung đề xuất đối chiếu tỷ lệ ở hai tổng, giới hạn lượt VIP100, lượt theo từng user và mã inactive; ca parser đã gộp vào API2-TC-043. Newman ghi nhận sai công thức SAVE10 và từ chối BIGBUY ở đúng ngưỡng. P-14 và xác minh ngoài Newman ghi nhận API áp mã khi thiếu JWT. [Audit API2](../apis/API2_PoolB/02_audit.md), [Extend API2](../apis/API2_PoolB/03_extend.md), [Kết quả API2](../reports/newman/API2.html)

## 5. API3 · Cập nhật trạng thái đơn

Bộ 42 ca bao phủ cạnh, URL ID, tham số status và guard. Audit giữ 10 ca VALID, phát hiện một ca trùng và đề xuất chuyển các cạnh cấm từ review thành ca HTTP có bước đọc lại đơn. Các ca bổ sung đề xuất kiểm role trên cạnh hợp lệ, khôi phục sau cạnh cấm, đơn đối chứng và trạng thái kết thúc; ca status sai kiểu đã gộp vào API3-TC-047. Newman xác nhận confirmed → shipping và confirmed → canceled, gồm đọc lại đơn. [Audit API3](../apis/API3_PoolC/02_audit.md), [Extend API3](../apis/API3_PoolC/03_extend.md), [Kết quả API3](../reports/newman/API3.html)

## 6. Postman, Newman và CI/CD

Collection thực thi có environment local/CI, pre-request gắn X-Student-Id, test scripts, JSON Schema, chaining và CSV. Collection demo Mock/Monitor dùng ví dụ hợp đồng FR-09 đã tách khỏi kết quả SUT. Bằng chứng đã có: [Console](../evidence/console/console.png) với header X-Student-Id tới localhost, [Collection Runner](../evidence/postman-features/collection-runner.png), [Mock Server](../evidence/postman-features/mock-server.png) tại `https://d6a0fc0f-5bd4-4e23-9cd7-336b805cc510.mock.pstmn.io`, [Monitor](../evidence/postman-features/monitor.png) Healthy 2/2. Gói Postman Free khóa data file trong Runner ([ảnh](../evidence/postman-features/runner-datafile-paywall.png)), nên CSV được chạy bằng Newman: `API2_runner.csv` 2 iteration ([report](../reports/newman/API2-data-driven.html)). [Postman features](../docs/postman_features.md)

| Newman local | Request | Assertion | Pass | Fail |
|---|---:|---:|---:|---:|
| API1 | 4 | 20 | 16 | 4 |
| API2 | 8 | 20 | 14 | 6 |
| API3 | 40 | 12 | 12 | 0 |
| **Tổng** | **52** | **52** | **42** | **10** |

Số request có bước dựng fixture. CI chạy scope luồng chính và bỏ qua hai assertion gắn known bug trong lần pass. Lần demo thứ hai chủ động tạo một ca fail bằng cách đổi kỳ vọng HTTP của API3-TC-003. [CI/CD report](../reports/cicd/cicd_report.md), [Run A](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47760785094), [Run B](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47760901778)

## 7. Bug summary

| Bug | API | Phát hiện | Cấp độ |
|---|---|---|---|
| [BUG-001](https://github.com/nhantrong0464/HW06-API-Testing/issues/1) | API2 | Sai công thức giảm giá phần trăm | Critical |
| [BUG-002](https://github.com/nhantrong0464/HW06-API-Testing/issues/2) | API2 | Từ chối tại đúng ngưỡng tối thiểu | Major |
| [BUG-003](https://github.com/nhantrong0464/HW06-API-Testing/issues/3) | API2 | Áp mã khi thiếu JWT | Critical |
| [BUG-004](https://github.com/nhantrong0464/HW06-API-Testing/issues/4) | API1 | Phản hồi login chứa mật khẩu | Critical |

Chi tiết và ảnh issue nằm trong [bug report](../bugs/bug_report.md).

## 8. Thiết kế generator

Generator đọc hợp đồng, tạo mô hình, sinh ca, đối chiếu mẫu response có thật và trả ma trận độ phủ cho người duyệt. Các điểm duyệt chốt yêu cầu, fixture, khoảng trống và oracle. Thiết kế, pseudocode và [sơ đồ tự viết bằng Mermaid](../agent-skill/diagram/generator.png) ([nguồn](../agent-skill/diagram/generator.mmd)) đã có. Video demo (tùy chọn) chưa thực hiện. [Thiết kế](../agent-skill/design.md), [Pseudocode](../agent-skill/pseudocode.py)

## 9. Test summary

| API | AI gốc đã audit | VALID | INVALID | INCOMPLETE | P-17 (CHƯA AUDIT) | EXT đề xuất (AI hỗ trợ) | TC có Newman | TC pass | TC fail | Bug |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| API1 | 40 | 8 | 0 | 32 | 2 | 3 | 4 | 3 | 1 | 1 |
| API2 | 40 | 9 | 0 | 31 | 4 | 4 | 2 | 0 | 2 | 3 |
| API3 | 42 | 10 | 1 | 31 | 8 | 4 | 2 | 2 | 0 | 0 |
| **Tổng** | **122** | **27** | **1** | **94** | **14** | **11** | **8** | **5** | **3** | **4** |

TC có Newman được đếm theo ID duy nhất có assertion phù hợp. Một request login có thể kiểm nhiều ID. Phạm vi thực thi này chưa bao gồm ca EXT và ca P-17. Bộ AI có 136 ID: 122 ca P-15 đã audit và 14 ca P-17 có trạng thái CHƯA AUDIT. Tỷ lệ nhãn tính trên mẫu số 122: VALID 27/122 (22,1%). Cột EXT đếm 11 ca đề xuất có AI hỗ trợ còn mục tiêu riêng (4 ca trùng đã gộp vào API1-TC-041/042, API2-TC-043, API3-TC-047). Các ca EXT chưa được tính vào chỉ tiêu ca tự viết. [Workbook](../excel/HW06_TestCases.xlsx)

## Phụ lục

- [AI Audit Report](../ai-audit/ai_audit_report.md) ghi các tương tác đã có trong repo.
- [AI Critique](../ai-audit/ai_critique.md) là bản nháp 236 từ cần người làm bài xác nhận theo trải nghiệm của mình.
