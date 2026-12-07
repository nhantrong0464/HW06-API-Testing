# API2 – Bước 5: Bugs

| Bug ID | GitHub Issue | Title | Severity | TC phát hiện | AI có bắt được? |
|---|---|---|---|---|---|
| BUG-001 | [#1](https://github.com/nhantrong0464/HW06-API-Testing/issues/1) | Tính sai discount_amount cho mã percent | Critical | API2-TC-001 | Có |
| BUG-002 | [#2](https://github.com/nhantrong0464/HW06-API-Testing/issues/2) | Từ chối đơn có tổng đúng bằng min_order_amount | Major | API2-TC-018 | Có (BVA) |
| BUG-003 | [#3](https://github.com/nhantrong0464/HW06-API-Testing/issues/3) | Không yêu cầu JWT, gọi không token vẫn áp mã | Critical | Capture P-14 `err_no_token` | Một phần – TC-037 chỉ là ca review, không có ca HTTP chạy được |
