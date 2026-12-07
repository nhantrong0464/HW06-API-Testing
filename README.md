# HW06 – API Testing (EShop SUT)

- Sinh viên: {Họ tên} – {StudentID}
- GitHub repo (public): {link}
- SUT: https://github.com/ttbhanh/eshop-sut (backend `http://localhost:3000`)
- Video demo Agent Skill (tùy chọn): {YouTube link}

## Bản đồ thư mục
| Thư mục / file | Nội dung |
|---|---|
| `docs/00_phan_tich_yeu_cau.md` | Phân tích đề |
| `TASKS.md`, `PROMPTS.md` | Kế hoạch & khung prompt |
| `docs/01_api_selection.md` | 3 API đã chọn |
| `apis/API{1,2,3}_*/` | Pipeline từng API |
| `postman/` | Collection, environment, data, scripts |
| `reports/newman/`, `reports/cicd/` | Newman HTML, CI/CD report |
| `excel/` | Test cases + summary |
| `bugs/` | Bug report + screenshot Issues |
| `agent-skill/` | Sơ đồ tự vẽ, pseudocode, skill |
| `ai-audit/` | AI Audit Report, AI Critique, logs |
| `report/main_report.md` | Báo cáo chính |
| `git_commit_log.txt` | Git log |

## Test summary
| API | Generated (AI) | VALID | INVALID→sửa | INCOMPLETE→sửa | Added (human) | Executed | Passed | Failed | Bugs |
|---|---|---|---|---|---|---|---|---|---|
| API1 |  |  |  |  |  |  |  |  |  |
| API2 |  |  |  |  |  |  |  |  |  |
| API3 |  |  |  |  |  |  |  |  |  |
| **Tổng (3 API)** |  |  |  |  |  |  |  |  |  |

## Self-assessment
| No. | Criteria | Grade | Self-Assessed |
|---|---|---|---|
| 1 | API 1 — full pipeline (generate + audit + extend + execute + bugs) | 30 |  |
| 2 | API 2 — full pipeline | 30 |  |
| 3 | API 3 — full pipeline | 30 |  |
| 4 | Agent Skills (AI-driven test generator) | 10 |  |
|  | **Total** | **100** |  |

## Xuất git log
```bash
git log --reverse --pretty=format:"%h | %ad | %an | %s" --date=iso > git_commit_log.txt
```
