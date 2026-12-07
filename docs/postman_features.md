# Postman features và bằng chứng

| Feature | Dùng ở đâu | Bằng chứng |
|---|---|---|
| Workspace | Workspace dự kiến HW06-23120382 | Chờ xác nhận workspace |
| Collection và folder | API1–API3 và ba folder data-driven | [Collection](../postman/collections/HW06.postman_collection.json) |
| Environment | local và CI | [Environment exports](../postman/environments/) |
| Variables | Environment cho baseUrl, collection cho token, local cho fixture, iteration data cho CSV | [Collection](../postman/collections/HW06.postman_collection.json) |
| Pre-request | Gửi X-Student-Id cấp collection, dựng fixture ở API3 | [Pre-request script](../postman/scripts/pre-request.js) |
| Test script | pm.test, pm.expect, HTTP, content-type, phép tính và trạng thái | [Collection](../postman/collections/HW06.postman_collection.json) |
| JSON Schema | pm.response.to.have.jsonSchema cho login và coupon | [Collection](../postman/collections/HW06.postman_collection.json) |
| Chaining | pm.sendRequest dựng đơn, lưu JWT và order_id vào collection | [Order fixture](../postman/scripts/order-fixture.js) |
| Data-driven | Ba CSV đã chạy qua Newman | [CSV và lệnh](../postman/data/README.md), [Newman HTML](../reports/newman/) |
| Postman Console | Header X-Student-Id trên request tới localhost | Chờ ảnh trong `evidence/console/` |
| Mock Server | Ví dụ SAVE10 với tổng 400000, giảm 40000 | [Collection demo](../postman/collections/HW06-mock.postman_collection.json). Chờ URL và ảnh. |
| Monitor | Hai assertion cho status và số tiền trên cloud mock | [Collection demo](../postman/collections/HW06-mock.postman_collection.json). Chờ lần chạy và ảnh. |

## Chụp bằng chứng trên Postman

1. **Console.** Import collection chính và environment local. Chạy SUT tại localhost:3000, điền thông tin fixture trong biến cục bộ của Postman. Mở Console, gửi API1 và chụp dòng method, URL localhost và header X-Student-Id. Thu gọn request body và response trước khi chụp để che mật khẩu và JWT. Lưu `evidence/console/console.png`.
2. **Mock Server.** Import collection demo, tạo mock từ example đã lưu. Collection này chỉ chứa dữ liệu minh họa công thức FR-09. Điền URL thật vào `mockBaseUrl`, gửi request SAVE10, rồi chụp URL, HTTP 200 và số tiền trả về. Lưu `evidence/postman-features/mock-server.png`. [Postman Docs – Create a mock server from a collection](https://learning.postman.com/docs/design-apis/mock-apis/mock-servers/from-a-collection)
3. **Monitor.** Tạo monitor dùng collection demo với `mockBaseUrl` được đồng bộ trên cloud. Nếu mock private, cấu hình khóa trong biến bí mật của workspace có quyền truy cập. Chạy monitor và chụp màn hình kết quả có hai assertion. Lưu `evidence/postman-features/monitor.png`. Monitor mặc định trên Postman Cloud không truy cập được địa chỉ localhost của máy chạy SUT. [Postman Docs – Set up a monitor](https://learning.postman.com/docs/monitoring-your-api/setting-up-monitor), [Postman Docs – Monitor FAQ](https://learning.postman.com/docs/monitoring-your-api/faqs-monitors/)

Ảnh Collection Runner của giao diện Postman còn chờ. Báo cáo Newman hiện ghi nhận các lượt thực thi qua CSV.
