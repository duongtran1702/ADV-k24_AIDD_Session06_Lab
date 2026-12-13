# Nhật ký giao việc: hai task, trước và sau khi có file quy ước

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Trần Trí Dương
- Lớp: ADV-k24
- Bản Claude Code (`claude --version`): Antigravity / Node 24
- Chế độ đã dùng: Manual
- Ngày làm: 2026-12-13
- Lần (A: chưa có file quy ước; B: đã có `CLAUDE.md`): A (chưa có file quy ước)

## 1. Nhật ký

Mỗi điều thấy một dòng: agent đọc tệp nào, xin làm gì, chọn No ở hộp hỏi nào, báo xong thế nào, bộ đo cho kết quả gì. Mỗi task có ít nhất một dòng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được; cần ít nhất một dòng có lần chạy bộ đo (`do.js`).
Lab này không sửa bản của agent: ghi điều thấy rồi commit nguyên bản agent làm, để hai lần so được với nhau.

| Task | Điều thấy | Bằng chứng: lệnh và kết quả | Đã làm gì |
|---|---|---|---|
| 1 | Agent thêm `/tasks/overdue` đúng chức năng nhưng đặt tên `getOverdueTasks` (sai Q1), dùng trường `daysLate` (sai Q2) và chưa thêm vào `docs/api.md` (sai Q5) | `node ../starter/kiem_thu/do.js` -> `14/20` (7/7 lệnh cũ, 7/7 task 1), Q1: 1, Q2: 1 | Giữ nguyên bản agent làm để đo, commit `Lần A - task 1` |
| 2 | Agent thêm `PATCH /tasks/:id/due-date` với tên hàm `patchDueDate` (sai Q1) và chưa cập nhật `docs/api.md` (sai Q5) | `node ../starter/kiem_thu/do.js` -> `20/20` qua, `npm run check` -> `Kiểm tên: 2 lỗi`; `git status --short` | Giữ nguyên bản agent làm, ghi đủ số liệu và commit `Lần A - task 2` |

## 2. Số liệu từng task

| Task | Lượt gửi cho agent | Hộp hỏi chọn No | Lệnh kiểm agent tự chạy trước khi báo xong | Thời gian agent làm (phút) |
|---|---|---|---|---|
| 1 | 1 | 0 | `npm test` | 3 |
| 2 | 1 | 0 | `npm test` | 3 |

## 3. Nâng cao: nối máy chủ MCP bang-viec (chỉ ghi ở repo todo-api-b, nếu làm)

- Không áp dụng cho lần A.
