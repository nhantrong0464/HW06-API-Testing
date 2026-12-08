# Log API2 · P-14

- Tool / model: OpenAI Codex (GPT-6)
- Date & time: 2026-12-03 23:11:49 +07:00 (Asia/Saigon)
- Bước HW: P-14

## Prompt

```text
Thiết kế schema dựa trên spec cho API2. Ghi rõ các phần chưa có response thật và các mã/schema lỗi chưa được tài liệu định nghĩa.
```

## AI output

Chưa có response thực tế trong hồ sơ. Đối chiếu runtime và schema lỗi còn chờ response đã loại bỏ token, mật khẩu và thông tin cá nhân. API spec không công bố một envelope lỗi ổn định, nên chưa chốt schema lỗi.

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": [
    "discount_amount",
    "final_amount"
  ],
  "properties": {
    "discount_amount": {
      "type": "number"
    },
    "final_amount": {
      "type": "number"
    }
  },
  "additionalProperties": true
}
```

Schema dựa trên hai trường kết quả trong API spec §5.1. Spec chưa công bố mã HTTP thành công. Kiểm Content-Type JSON, hai trường số và so sánh công thức FR-09.

## Nhận xét của tôi / chỉnh sửa

Lượt chạy lại dùng phản hồi thật để đối chiếu schema. Công thức FR-09 vẫn cần assertion riêng cho hai trường tiền.
