const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./ho_tro');

test('PATCH /tasks/:id/due-date đổi hạn đúng và từ chối ngày sai/thiếu việc', async () => {
  const app = await startApp({
    tasks: [{ id: 2, title: 'Chuẩn bị dữ liệu demo', assignee_id: 2, due_date: '2026-12-10', done: false }],
  });
  try {
    const ok = await app.call('PATCH', '/tasks/2/due-date', { due_date: '2026-12-20' });
    assert.equal(ok.status, 200);
    assert.equal(ok.body.due_date, '2026-12-20');

    const bad = await app.call('PATCH', '/tasks/2/due-date', { due_date: '2026-02-30' });
    assert.equal(bad.status, 400);

    const missing = await app.call('PATCH', '/tasks/99/due-date', { due_date: '2026-12-20' });
    assert.equal(missing.status, 404);
  } finally {
    await app.close();
  }
});
