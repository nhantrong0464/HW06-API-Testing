# Chạy Postman và Newman

Nhập `studentId`, `userPassword` và `adminPassword` cho tài khoản thử trong environment local. Báo cáo htmlextra ẩn header và body để tránh đưa JWT và mật khẩu vào artifact. Thư mục `API1`, `API2`, `API3` chứa ba ca luồng chính. Các bảng test case còn cần audit trước khi có thể đưa vào bộ chạy.

## P-33 · Chạy riêng một API bằng Newman

Ví dụ PowerShell chạy API1. Đặt các biến môi trường `HW06_STUDENT_ID`, `HW06_USER_PASSWORD` và `HW06_ADMIN_PASSWORD` trong phiên hiện tại. Thay `$folder` bằng `'API2'` hoặc `'API3'` để chọn API tương ứng.

```powershell
$folder = 'API1'
New-Item -ItemType Directory -Force reports/newman | Out-Null
newman run postman/collections/HW06.postman_collection.json `
  -e postman/environments/local.postman_environment.json `
  --folder $folder `
  --env-var "studentId=$env:HW06_STUDENT_ID" `
  --env-var "userPassword=$env:HW06_USER_PASSWORD" `
  --env-var "adminPassword=$env:HW06_ADMIN_PASSWORD" `
  -r cli,htmlextra,junit `
  --reporter-htmlextra-skipSensitiveData `
  --reporter-htmlextra-export "reports/newman/$folder.html" `
  --reporter-junit-export "reports/newman/$folder.xml"
```

## Ca P-17, G3-9 và EXT (thư mục *-Extended)

Ba thư mục `API1-Extended`, `API2-Extended`, `API3-Extended` được sinh lại bằng `node postman/scripts/build_extended.js` từ định nghĩa ca trong script. Mỗi ca tự đăng ký user mới qua `/api/register`, nên có thể chạy lặp trên cùng backend. API1-EXT-007 chờ 31 giây trong pre-request. Lệnh tương tự P-33, thay `--folder` bằng `API1-Extended`, `API2-Extended` hoặc `API3-Extended` và xuất báo cáo `reports/newman/<API>-extended.html`. CI chỉ chạy ba thư mục luồng chính.

## P-32 · Chạy dữ liệu CSV

Chọn một thư mục `API1-Data`, `API2-Data` hoặc `API3-Data` trong Collection Runner và dùng file CSV cùng số trong `postman/data/`. Lệnh Newman tương đương dùng `--folder API1-Data -d postman/data/API1_runner.csv`. Bản CSV có hai dòng fixture mỗi API; `expectedMessage` để trống khi không có thông điệp được quy định. Các ca áp mã cần fixture chưa hết lượt. Các ca đơn hàng tạo đơn thử mới và nên chạy trên backend dành riêng cho thử nghiệm.

Nguồn tham khảo [Postman Newman command reference](https://learning.postman.com/docs/collections/using-newman-cli/newman-options), [Postman datasets](https://learning.postman.com/docs/tests-and-scripts/running-collections/test-data/collection-run-datasets) và [htmlextra](https://github.com/DannyDainton/newman-reporter-htmlextra).

## Kiểm tra cấu hình

Đã đối chiếu 122 mã TC giữa bảng Markdown và CSV, kiểm tra 39 liên kết audit và chạy thử script collection với response mô phỏng. Cả 9 lượt mô phỏng, gồm 3 ca luồng chính và 6 dòng CSV, hoàn thành 39 assertion. Kết quả này xác nhận cấu hình script và ánh xạ dữ liệu trong mô phỏng. Kết quả API thật và Newman cần được thu từ lần chạy SUT với MSSV và tài khoản fixture đã cấu hình.

## Thư mục *-SelfWritten

`API1-SelfWritten`, `API2-SelfWritten`, `API3-SelfWritten` chứa 14 ca EXT tự viết (API3-EXT-023 BLOCKED, không có request), cũng sinh bởi `postman/scripts/build_extended.js`. Chạy `API1-SelfWritten` sau cùng: API1-EXT-013 khóa tài khoản admin seed 180 giây. CI không chạy các thư mục này.
