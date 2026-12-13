# todo-api của nhóm chị Linh

## Lệnh
- Kiểm đủ (kiểm tên và chạy test, phải đạt trước khi báo xong): `npm run check`
- Chỉ chạy test: `npm test`
- Gọi thử API trên bản sao dữ liệu: `node scripts/goi_thu.js GET /tasks --today 2026-12-14`
- Gọi thử có thân yêu cầu: `node scripts/goi_thu.js POST /tasks title="In tài liệu" due_date=2026-12-20`

## Cấu trúc thư mục
- `src/server.js`: bảng route; route cụ thể đặt trên route có tham số
- `src/routes/`: hàm xử lý route theo nhóm (`src/routes/tasks.js`, `src/routes/members.js`, `src/routes/reports.js`)
- `src/utils/http.js`: `sendJson`, `sendError`, `readJsonBody`
- `src/utils/date.js`: `todayLocal`, `isValidDate`, `daysBetween`
- `src/utils/input.js`: `parseId`, `cleanTitle`, `parseFlag`
- `src/store.js`: `readTasks`, `writeTasks`, `readMembers`, `findTask`
- `docs/api.md`: bảng API hợp đồng cho app di động và báo cáo
- `test/ho_tro.js`: có `startApp` để chạy API với dữ liệu riêng

## Quy ước code
- Hàm xử lý route đặt tên `handle` + Động từ + Danh từ (như `handleListTasks`, `handleCompleteTask`)
- Trường JSON gửi và nhận viết `snake_case` (như `due_date`, `assignee_id`), biến trong mã viết camelCase
- Lỗi trả bằng `sendError(res, status, code, message)` với mã lỗi đã có trong `docs/api.md`; cần mã mới phải hỏi Bình
- Ngày hôm nay lấy qua `todayLocal()` trong `src/utils/date.js`, không dùng `new Date()` hay `Date.now()`; tận dụng hàm sẵn có trong `src/utils/` (`isValidDate`, `daysBetween`, `parseId`, `cleanTitle`)
- Route mới thêm một dòng vào `docs/api.md`

## Không được làm
- Không sửa `data/` (dữ liệu thật); gọi thử bằng `scripts/goi_thu.js`, không chạy `npm start` rồi gọi POST
- Không sửa `tools/bang-viec/`, `scripts/`, `package.json` hay test cũ có sẵn
- Không cài gói npm, không tự chạy `git commit`
