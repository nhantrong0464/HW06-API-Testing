# Postman features và bằng chứng

| Feature | Dùng ở đâu | Bằng chứng |
|---|---|---|
| Workspace | Workspace cá nhân trên Postman (tên hiện trong mọi ảnh bằng chứng) | [collection-runner.png](../evidence/postman-features/collection-runner.png), [monitor.png](../evidence/postman-features/monitor.png) |
| Collection và folder | API1–API3 và ba folder data-driven | [Collection](../postman/collections/HW06.postman_collection.json) |
| Environment | local và CI | [Environment exports](../postman/environments/) |
| Variables | Environment cho baseUrl, collection cho token, local cho fixture, iteration data cho CSV | [Collection](../postman/collections/HW06.postman_collection.json) |
| Pre-request | Gửi X-Student-Id cấp collection, dựng fixture ở API3 | [Pre-request script](../postman/scripts/pre-request.js) |
| Test script | pm.test, pm.expect, HTTP, content-type, phép tính và trạng thái | [Collection](../postman/collections/HW06.postman_collection.json) |
| JSON Schema | pm.response.to.have.jsonSchema cho login và coupon | [Collection](../postman/collections/HW06.postman_collection.json) |
| Chaining | pm.sendRequest dựng đơn, lưu JWT và order_id vào collection | [Order fixture](../postman/scripts/order-fixture.js) |
| Data-driven | CSV `API2_runner.csv` (2 iteration) qua Newman; gói Postman Free khóa data file trong Collection Runner | [CSV và lệnh](../postman/data/README.md), [Newman HTML](../reports/newman/API2-data-driven.html), [ảnh CLI](../evidence/postman-features/newman-data-driven-cli.png), [ảnh report](../evidence/postman-features/newman-data-driven-report.png), [ảnh paywall Runner](../evidence/postman-features/runner-datafile-paywall.png) |
| Collection Runner | Chạy folder API2 trong giao diện Postman (environment HW06 Local) | [collection-runner.png](../evidence/postman-features/collection-runner.png): 5 test, 4 pass, 1 fail do [bug #1](https://github.com/nhantrong0464/HW06-API-Testing/issues/1) |
| Postman Console | Header X-Student-Id trên request tới localhost | [console.png](../evidence/console/console.png) (body chứa mật khẩu/JWT đã che) |
| Mock Server | Ví dụ SAVE10 với tổng 400000, giảm 40000 | URL: `https://d6a0fc0f-5bd4-4e23-9cd7-336b805cc510.mock.pstmn.io`. [Collection demo](../postman/collections/HW06-mock.postman_collection.json), [mock-server.png](../evidence/postman-features/mock-server.png) (200, Test Results 2/2) |
| Monitor | Hai assertion cho status và số tiền trên cloud mock | `HW06 SAVE10 Monitor`, Healthy, 2/2 pass, US (East), 08/12/2026 01:35 PM. [monitor.png](../evidence/postman-features/monitor.png) |

## Chụp bằng chứng trên Postman

1. **Console.** Import collection chính và environment local. Chạy SUT tại localhost:3000, điền thông tin fixture trong biến cục bộ của Postman. Mở Console, gửi API1 và chụp dòng method, URL localhost và header X-Student-Id. Thu gọn request body và response trước khi chụp để che mật khẩu và JWT. Lưu `evidence/console/console.png`.
2. **Mock Server.** Import collection demo, tạo mock từ example đã lưu. Collection này chỉ chứa dữ liệu minh họa công thức FR-09. Điền URL thật vào `mockBaseUrl`, gửi request SAVE10, rồi chụp URL, HTTP 200 và số tiền trả về. Lưu `evidence/postman-features/mock-server.png`. [Postman Docs – Create a mock server from a collection](https://learning.postman.com/docs/design-apis/mock-apis/mock-servers/from-a-collection)
3. **Monitor.** Tạo monitor dùng collection demo với `mockBaseUrl` được đồng bộ trên cloud. Nếu mock private, cấu hình khóa trong biến bí mật của workspace có quyền truy cập. Chạy monitor và chụp màn hình kết quả có hai assertion. Lưu `evidence/postman-features/monitor.png`. Monitor mặc định trên Postman Cloud không truy cập được địa chỉ localhost của máy chạy SUT. [Postman Docs – Set up a monitor](https://learning.postman.com/docs/monitoring-your-api/setting-up-monitor), [Postman Docs – Monitor FAQ](https://learning.postman.com/docs/monitoring-your-api/faqs-monitors/)

**Giới hạn gói Postman Free (12/2026):** Collection Runner không cho chọn data file/dataset (xem [ảnh paywall](../evidence/postman-features/runner-datafile-paywall.png)). Chạy data-driven bằng CSV được thực hiện bằng Newman, cùng engine với Runner. Monitor chạy trên Postman Cloud nên không gọi được localhost; monitor dùng mock server ở trên.
