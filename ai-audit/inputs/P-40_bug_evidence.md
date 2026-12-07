# Đầu vào P-40 · Bằng chứng lỗi

> P-40 chỉ soạn bug report từ lỗi **đã quan sát khi chạy** (Postman/Newman/curl).
> Điểm mơ hồ trong spec, nhận xét review hay TC "Fail" do expected chưa chốt **không** phải bằng chứng lỗi.
> Mỗi lỗi một khối dưới. Chưa đủ các ô bắt buộc (★) → chưa chạy P-40 cho lỗi đó.

## Điều kiện để một kết quả Fail được coi là lỗi

- [ ] TC tương ứng có nhãn **VALID** trong `02_audit.md` (expected đã được bạn xác nhận theo SRS)
- [ ] Tái hiện được ≥ 2 lần trên dữ liệu sạch (ghi số lần)
- [ ] Đã loại trừ lỗi cấu hình (biến môi trường, `X-Student-Id`, token hết hạn)

## Khối bằng chứng

### CAND-01

| Mục | Nội dung |
|---|---|
| ★ TC_ID | |
| ★ API | |
| ★ Yêu cầu bị vi phạm (trích nguyên văn FR/SEC) | |
| ★ Môi trường | `http://localhost:3000`, commit SUT: `` , Node: , ngày giờ chạy: |
| ★ Tiền điều kiện / dữ liệu | |
| ★ Request (curl, đã che token) | xem khối dưới |
| ★ Response thật (status + body) | xem khối dưới |
| ★ Expected theo SRS | |
| Số lần tái hiện | |
| Newman report / dòng assertion fail | `reports/newman/API?.html` – assertion: |
| Screenshot | `bugs/screenshots/` |
| Severity / Priority bạn đề xuất + lý do | |
| AI (P-10..P-17) có sinh TC bắt được lỗi này không? | Có (TC …) / Không |

```bash
# Request
curl -i -X ... "http://localhost:3000/..." \
  -H "X-Student-Id: <MSSV>" -H "Content-Type: application/json" \
  -H "Authorization: Bearer [REDACTED]" \
  -d '...'
```

```http
# Response thật (dán nguyên, chỉ che token/mật khẩu)
```

<!-- Chép khối CAND-01 cho lỗi tiếp theo: CAND-02, CAND-03, ... -->

## Đoạn dán vào prompt P-40

Dán **một** khối CAND đầy đủ. Kết quả ghi vào `bugs/bug_report.md` và `apis/API?/05_bugs.md`.
