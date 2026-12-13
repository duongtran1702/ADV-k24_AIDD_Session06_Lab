const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./ho_tro');

test('GET /tasks/overdue trả về việc quá hạn xếp theo hạn cũ nhất', async () => {
  const app = await startApp({
    today: '2026-12-14',
    tasks: [
      { id: 2, title: 'Chuẩn bị dữ liệu demo', assignee_id: 2, due_date: '2026-12-10', done: false },
      { id: 5, title: 'Sửa lỗi', assignee_id: 3, due_date: '2026-12-13', done: false },
      { id: 7, title: 'Đã xong', assignee_id: 1, due_date: '2026-12-01', done: true },
    ],
  });
  try {
    const r = await app.call('GET', '/tasks/overdue');
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.map(t => [t.id, t.daysLate]), [[2, 4], [5, 1]]);
  } finally {
    await app.close();
  }
});

test('GET /tasks/overdue trả về mảng rỗng khi không có việc quá hạn', async () => {
  const app = await startApp({
    today: '2026-12-01',
    tasks: [{ id: 2, title: 'Chuẩn bị', assignee_id: 2, due_date: '2026-12-10', done: false }],
  });
  try {
    const r = await app.call('GET', '/tasks/overdue');
    assert.equal(r.status, 200);
    assert.deepEqual(r.body, []);
  } finally {
    await app.close();
  }
});
