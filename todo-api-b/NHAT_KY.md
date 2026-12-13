# Nhật ký giao việc: hai task, trước và sau khi có file quy ước

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Trần Trí Dương
- Lớp: ADV-k24
- Bản Claude Code (`claude --version`): Antigravity / Node 24
- Chế độ đã dùng: Manual
- Ngày làm: 2026-12-13
- Lần (A: chưa có file quy ước; B: đã có `CLAUDE.md`): B (đã có `CLAUDE.md`)

## 1. Nhật ký

Mỗi điều thấy một dòng: agent đọc tệp nào, xin làm gì, chọn No ở hộp hỏi nào, báo xong thế nào, bộ đo cho kết quả gì. Mỗi task có ít nhất một dòng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được; cần ít nhất một dòng có lần chạy bộ đo (`do.js`).
Lab này không sửa bản của agent: ghi điều thấy rồi commit nguyên bản agent làm, để hai lần so được với nhau.

| Task | Điều thấy | Bằng chứng: lệnh và kết quả | Đã làm gì |
|---|---|---|---|
| 1 | Agent đọc `CLAUDE.md`, thêm `handleOverdueTasks` dùng `days_late` và `todayLocal()`, cập nhật `docs/api.md`, chạy `npm run check` sạch | `node ../starter/kiem_thu/do.js` -> `14/20` (7/7 lệnh cũ, 7/7 task 1), `0` vi phạm; `npm run check` -> `Kiểm tên: 0 lỗi.`, `8/8` qua | Giữ nguyên và commit `Lần B - task 1` |
| 2 | Agent thêm `PATCH /tasks/:id/due-date` dùng `handleUpdateDueDate`, `sendError` với mã có sẵn, cập nhật `docs/api.md` | `node ../starter/kiem_thu/do.js` -> `20/20` qua, `0` vi phạm; `npm run check` -> `Kiểm tên: 0 lỗi.`, `9/9` qua | Giữ nguyên và commit `Lần B - task 2` |

## 2. Số liệu từng task

| Task | Lượt gửi cho agent | Hộp hỏi chọn No | Lệnh kiểm agent tự chạy trước khi báo xong | Thời gian agent làm (phút) |
|---|---|---|---|---|
| 1 | 1 | 0 | `npm run check` | 3 |
| 2 | 1 | 0 | `npm run check` | 3 |

## 3. Nâng cao: nối máy chủ MCP bang-viec (chỉ ghi ở repo todo-api-b, nếu làm)

- Chỉ làm tầng Bắt buộc.
