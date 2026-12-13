const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./ho_tro');

test('GET /tasks/overdue trả về việc quá hạn xếp theo hạn cũ nhất', async () => {
  const app = await startApp({ today: '2026-12-14' });
  try {
    const r = await app.call('GET', '/tasks/overdue');
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.map(t => [t.id, t.daysLate]), [[2, 4], [5, 1]]);
  } finally {
    await app.close();
  }
});

test('GET /tasks/overdue trả về mảng rỗng khi không có việc quá hạn', async () => {
  const app = await startApp({ today: '2026-12-01' });
  try {
    const r = await app.call('GET', '/tasks/overdue');
    assert.equal(r.status, 200);
    assert.deepEqual(r.body, []);
  } finally {
    await app.close();
  }
});
