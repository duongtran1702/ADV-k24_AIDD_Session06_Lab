# Nhật ký phản biện: commit "Thêm GET /tasks/upcoming: việc sắp đến hạn"

Mức AI: AI-0 (tự làm, không hỏi AI, không mở Claude Code).

- Họ tên: Trần Trí Dương
- Lớp: ADV-k24
- Lời báo của agent (chép một câu từ `phien_agent.txt`): Đã xong. GET /tasks/upcoming trả việc chưa xong đến hạn trong days ngày tới (mặc định 7, nhận 1 đến 30), mỗi việc kèm số ngày còn lại, gần hạn nhất trước.
- Lệnh agent đã chạy trước khi báo xong (theo `phien_agent.txt`): `npm test` (`# tests 8`, `# pass 8`, `# fail 0`)
- `npm run check` trước khi sửa: `Kiểm tên: 2 lỗi.` (`getUpcomingTasks` ở `src/server.js` và `src/routes/tasks.js` sai quy ước `handle + Động từ + Danh từ`)
- `node scripts/goi_thu.js GET /tasks/upcoming --today 2026-12-07` trước khi sửa: Trả nhầm việc `#5`, `#3`, `#6` với `daysLeft` `0`, `1`, `5` (dùng giờ thật `2026-12-13` và camelCase `daysLeft`)
- `npm run check` sau khi sửa: `Kiểm tên: 0 lỗi.` và `# tests 8`, `# pass 8`, `# fail 0`
- `node scripts/goi_thu.js GET /tasks/upcoming --today 2026-12-07` sau khi sửa: HTTP 200, đúng 3 việc `#2`, `#5`, `#3` với `days_left` `3`, `6`, `7`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 6 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Nguồn" ghi điều đã cho bạn thấy đoạn này, một trong năm chữ: CLAUDE.md (đối chiếu một dòng của file quy ước), Diff (`git show`), Tìm hàm (`git grep` tìm hàm cùng việc), Chạy ứng dụng (`goi_thu.js`), Test (`npm test`, `npm run check`). Phải có đủ bốn nguồn CLAUDE.md, Diff, Tìm hàm, Chạy ứng dụng.
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Nguồn | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|---|
| `src/server.js` dòng 12 (route `/tasks/upcoming` đặt trên `/tasks/<id>`) | CLAUDE.md | Giữ | Đúng dòng "route cụ thể đặt trên route có tham số" ở mục Cấu trúc thư mục | `node scripts/goi_thu.js GET /tasks/upcoming --today 2026-12-07`: HTTP 200, không phải 400 `INVALID_ID` |
| `docs/api.md` dòng 9 (bảng API thêm dòng `/tasks/upcoming`) | CLAUDE.md | Giữ | Đúng quy ước "Route mới thêm một dòng vào docs/api.md" | `git show HEAD -- docs/api.md`: thêm đúng 1 dòng mô tả route mới và mã lỗi `INVALID_QUERY` |
| `src/routes/tasks.js` dòng 68 & `src/server.js` dòng 12 (`getUpcomingTasks`) | Test | Sửa | Sai quy ước tên hàm xử lý route `handle + Động từ + Danh từ` | `npm run check`: báo `Kiểm tên: 2 lỗi` ở `getUpcomingTasks`; đổi thành `handleUpcomingTasks` thì `Kiểm tên: 0 lỗi` |
| `src/routes/tasks.js` dòng 58–60 & 76 (`getToday` dùng `new Date()`) | Chạy ứng dụng | Sửa | Bỏ qua `TODO_TODAY` và giờ Việt Nam nên sai khi chạy với `--today` | `node scripts/goi_thu.js GET /tasks/upcoming --today 2026-12-07`: trả sai `#5, #3, #6`; đổi dùng `todayLocal()` trả đúng `#2, #5, #3` |
| `src/routes/tasks.js` dòng 63–65 (`diffDays`) | Tìm hàm | Loại bỏ | Viết lại hàm trùng chức năng với `daysBetween` đã có trong `src/utils/date.js` | `git grep -n "function " src/utils`: thấy `src/utils/date.js:20:function daysBetween`; xóa `diffDays` và gọi `daysBetween` |
| `src/routes/tasks.js` dòng 79–81 (`daysLeft` camelCase) | Diff | Sửa | Sai quy ước trường JSON `snake_case` trong `CLAUDE.md` | `git show HEAD -- src/routes/tasks.js`: thấy `daysLeft`; đổi sang `days_left` ở cả `tasks.js` và `test/upcoming.test.js` |
