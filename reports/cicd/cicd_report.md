# Báo cáo CI/CD

## Cấu hình P-50

- Workflow chạy khi push, pull request nội bộ hoặc kích hoạt tay. Pull request từ fork không có secret của repo, nên job được bỏ qua. [GitHub Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)
- Runner checkout bài làm và SUT rồi cài backend bằng `npm ci`. Bản SUT tham chiếu ở workspace không có lệnh `npm start`; workflow chạy `node server.js` và đợi endpoint đọc sản phẩm phản hồi. [EShop SUT](https://github.com/ttbhanh/eshop-sut)
- Newman chạy ba thư mục luồng chính với secret `STUDENT_ID`. Fixture CI dùng tài khoản demo trong SRS. HTML và JUnit được upload khi có file, kể cả khi ca chạy thất bại.
- CI dùng ba ca luồng chính; các test thăm dò, hàng review và test chưa audit nằm ở các bảng riêng.

## Known bug trong CI

SUT có lỗi thật nên hai assertion luôn fail: `API1-TC-001 • không có trường nhạy cảm trong user` ([#4](https://github.com/nhantrong0464/HW06-API-Testing/issues/4)) và `API2-TC-001 • kết quả tính` ([#1](https://github.com/nhantrong0464/HW06-API-Testing/issues/1)). Workflow truyền `--env-var skipKnownBugs=true`; khi đó hai assertion chuyển thành `pm.test.skip` và có tag `[known bug #n]` trong tên, vẫn hiện trong report dưới dạng skipped. Chạy local không đặt biến này nên vẫn kiểm đầy đủ và fail theo bug.

## Bằng chứng chạy

| Mốc yêu cầu | Commit | Actions run | Kết quả Newman | Screenshot / log |
|---|---|---|---|---|
| Lần đầu (chưa có secret) | `37332cf` | [47758668907](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47758668907) | Dừng ở bước "Chạy luồng chính": thiếu secret `STUDENT_ID`. Sau khi đặt secret, rerun: 13 assertion, 2 fail do bug #1, #4 | — |
| Pipeline pass (Commit A) | [`bee7287`](https://github.com/nhantrong0464/HW06-API-Testing/commit/bee7287) `ci: newman pipeline (all pass)` | [47760785094](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47760785094) | ✅ 13 request, 13 assertion, 0 fail, 2 skipped (known bug) | [run_A_all_pass.png](screenshots/run_A_all_pass.png), [log](screenshots/run_A_all_pass_newman.txt) |
| Đúng một TC fail (Commit B) | [`6747daa`](https://github.com/nhantrong0464/HW06-API-Testing/commit/6747daa) `ci: demo one failing test` | [47760901778](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47760901778) | ❌ 13 assertion, 1 fail: `API3-TC-003 • HTTP` – expected 201 but got 200 | [run_B_one_fail.png](screenshots/run_B_one_fail.png), [log](screenshots/run_B_one_fail_newman.txt) |
| Revert (Commit C) | [`43be584`](https://github.com/nhantrong0464/HW06-API-Testing/commit/43be584) `ci: revert demo failing test (all pass)` | [47761907356](https://github.com/nhantrong0464/HW06-API-Testing/actions/runs/47761907356) | ✅ 13 assertion, 0 fail, 2 skipped (known bug) | — |

Commit B cố ý đổi expected status của API3-TC-003 từ `2xx` thành `201`; SUT trả 200 (đúng spec) nên chỉ assertion HTTP của ca này fail. Report HTML/JUnit của mỗi run nằm trong artifact `newman-reports` của run đó.

Ghi chú: trang run trên GitHub chỉ hiện log khi đã đăng nhập, nên phần kết quả Newman được lưu thêm dạng text (lấy bằng `gh run view --log`).
