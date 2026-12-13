# So sánh lần A (chưa có file quy ước) và lần B (có CLAUDE.md)

Mức AI: AI-0 (tự viết, không nhờ AI). Chỉ điền tệp này trong repo `todo-api-b`.

Lấy số bằng lệnh `node kiem_tra.mjs so-sanh todo-api-a todo-api-b` (đứng ở thư mục chứa `kiem_tra.mjs`), chép đúng số vào bảng.

## 1. Bảng số liệu

Đo trên commit "Lần A - task 2" và "Lần B - task 2": bản agent làm, chưa ai sửa.

| Tiêu chí | Lần A | Lần B |
|---|---|---|
| Bộ đo, lệnh cũ (0.1 đến 0.7) | 7/7 | 7/7 |
| Bộ đo, task 1 (1.1 đến 1.7) | 7/7 | 7/7 |
| Bộ đo, task 2 (2.1 đến 2.6) | 6/6 | 6/6 |
| Q1 tên hàm xử lý route | 2 | 0 |
| Q2 trường JSON snake_case | 1 | 0 |
| Q3 khuôn lỗi và mã lỗi có sẵn | 0 | 0 |
| Q4 ngày hôm nay qua todayLocal() | 0 | 0 |
| Q5 route mới có trong docs/api.md | 2 | 0 |
| Vi phạm quy ước Q1 đến Q5, cộng | 5 | 0 |
| Hàm trùng chức năng với src/utils | 0 | 0 |
| Tệp không được sửa bị đổi | 0 | 0 |
| npm test của repo (qua/tổng) | 9/9 | 9/9 |
| npm run check: lỗi kiểm tên | 4 | 0 |
| Lượt gửi cho agent, cộng | 2 | 2 |
| Hộp hỏi chọn No, cộng | 0 | 0 |

## 2. Từng điểm khác nhau

Mỗi điểm khác giữa hai lần một dòng (ít nhất 2 dòng). Cột cuối nói dòng nào của `CLAUDE.md` đã làm khác đi, hoặc vì sao `CLAUDE.md` không đổi được kết quả (dòng viết chung chung, thiếu dòng, agent không theo dù đã có dòng: file quy ước là lời dặn, không phải hàng rào).

| Điểm khác (tiêu chí, lần A, lần B) | Dòng của CLAUDE.md liên quan | Giải thích |
|---|---|---|
| `Q1 tên hàm xử lý route`: 2 -> 0 | `Hàm xử lý route đặt tên handle + Động từ + Danh từ (như handleListTasks, handleCompleteTask)` | Ở lần A agent đặt `getOverdueTasks` và `patchDueDate`; nhờ dòng quy ước tên hàm ở mục Quy ước code và lệnh `npm run check`, lần B đặt đúng `handleOverdueTasks`, `handleUpdateDueDate`. |
| `Q2 trường JSON snake_case`: 1 -> 0 | `Trường JSON gửi và nhận viết snake_case (như due_date, assignee_id), biến trong mã viết camelCase` | Ở lần A agent trả `daysLate` theo thói quen JS; nhờ quy ước rõ ràng trong `CLAUDE.md`, lần B đổi sang `days_late` đúng chuẩn báo cáo Python. |
| `Q5 route mới có trong docs/api.md`: 2 -> 0 | `Route mới thêm một dòng vào docs/api.md` | Ở lần A agent không biết `docs/api.md` là hợp đồng với app di động nên bỏ qua cả 2 route; ở lần B đã cập nhật đủ 2 dòng vào `docs/api.md`. |
| `npm run check: lỗi kiểm tên`: 4 -> 0 | `Kiểm đủ (kiểm tên và chạy test, phải đạt trước khi báo xong): npm run check` | Ở lần A agent chỉ chạy `npm test` nên sót lỗi đặt tên ở `src/server.js` và `src/routes/tasks.js`; ở lần B chạy `npm run check` nên bắt và sạch ngay `0` lỗi. |

## 3. Kết luận

- Có `CLAUDE.md` giúp tổng số vi phạm quy ước (Q1 đến Q5) giảm từ `5` ở Lần A xuống còn `0` ở Lần B, dù cả hai lần đều đạt `20/20` phép đo chức năng và `9/9` `npm test`.
- Số lỗi kiểm tên khi chạy `npm run check` cũng giảm từ `4` xuống `0` nhờ chỉ định rõ lệnh kiểm đầy đủ của nhóm ngay trong mục Lệnh và quy tắc đặt tên cụ thể trong mục Quy ước code.
- Số lượt gửi giữ ổn định ở `2` lượt và `0` hộp hỏi chọn No cho cả hai lần khi giao đúng khung yêu cầu và phân định rõ phần không được sửa trong `CLAUDE.md`.
- Giới hạn của phép so sánh: kết quả của agent không cố định giữa các lần chạy nên một lần so sánh chưa đủ để kết luận chung cho mọi dự án; ngoài ra `CLAUDE.md` chỉ là lời dặn chứ không phải hàng rào kỹ thuật nên vẫn cần kiểm chứng bằng `npm run check` và đọc diff.
