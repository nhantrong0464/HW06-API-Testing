# Báo cáo CI/CD

## Cấu hình P-50

- Workflow chạy khi push, pull request nội bộ hoặc kích hoạt tay. Pull request từ fork không có secret của repo, nên job được bỏ qua. [GitHub Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)
- Runner checkout bài làm và SUT rồi cài backend bằng `npm ci`. Bản SUT tham chiếu ở workspace không có lệnh `npm start`; workflow chạy `node server.js` và đợi endpoint đọc sản phẩm phản hồi. [EShop SUT](https://github.com/ttbhanh/eshop-sut)
- Newman chạy ba thư mục luồng chính với secret `STUDENT_ID`. Fixture CI dùng tài khoản demo trong SRS. HTML và JUnit được upload khi có file, kể cả khi ca chạy thất bại.
- CI dùng ba ca luồng chính; các test thăm dò, hàng review và test chưa audit nằm ở các bảng riêng. Chưa có Git repo ở workspace và chưa có kết quả GitHub Actions.

## Bằng chứng chạy

| Mốc yêu cầu | Commit | Actions run | Screenshot |
|---|---|---|---|
| Pipeline pass | Chờ chạy thật | — | — |
| Đúng một assertion fail | Chờ chạy thật | — | — |
