# Sơ đồ generator

| File | Nguồn gốc |
|---|---|
| [generator.mmd](generator.mmd) | Mã Mermaid do người làm bài tự viết và chỉnh sửa. Đây là sơ đồ nộp bài. |
| [generator.png](generator.png) | Ảnh xuất từ `generator.mmd` bằng `mermaid-cli` (`mmdc -s 2 -b white`), không đổi nội dung. |
| [generator_ai_draft.mmd](generator_ai_draft.mmd) | Bản phác thảo có AI hỗ trợ, chỉ giữ để minh bạch; không phải sơ đồ nộp bài. |

Sơ đồ thể hiện luồng P-10 → P-17 của [thiết kế](../design.md) với ba điểm duyệt của tester: sau P-10 (yêu cầu và fixture), sau P-16 (khoảng trống cần bổ sung) và trước khi xuất (kết quả kỳ vọng và fixture chạy).
