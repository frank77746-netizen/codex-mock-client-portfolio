import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, evaluateStore, generateAnnouncement, safeJson, tasksCsv } from '../src/logic.js';

const store = { name: '高雄店', temperature: 38, rain: 60, wind: 25 };
test('門檻會產生高風險與營運建議', () => {
  const result = evaluateStore(store, { heat: 35, rain: 25, wind: 15 });
  assert.equal(result.level, '高');
  assert.equal(result.suggestions.stopDelivery, true);
  assert.equal(result.suggestions.sandbags, true);
});
test('修改門檻即改變風險', () => assert.equal(evaluateStore(store, { heat: 40, rain: 70, wind: 30 }).level, '低'));
test('公告明示店名與人工確認語意', () => {
  const text = generateAnnouncement('暫停外送', { name: '高雄店' }, '溫暖');
  assert.match(text, /高雄店/);
  assert.match(text, /正式公告為準/);
});
test('CSV 正確跳脫逗號', () => assert.match(tasksCsv([{ storeName: 'A', title: '確認,招牌', owner: '王', done: true, note: '', updatedAt: 'now' }]), /"確認,招牌"/));
test('損壞快取使用備援', () => assert.deepEqual(safeJson('{', { ok: true }), { ok: true }));
test('首次啟動沒有儲存值時使用備援', () => assert.deepEqual(safeJson(null, []), []));
test('任務輸出跳脫 HTML 並防止 CSV 公式', () => {
  assert.equal(escapeHtml('<svg onload=alert(1)>'), '&lt;svg onload=alert(1)&gt;');
  assert.ok(tasksCsv([{ storeName: 'A', title: '=1+1', owner: '王', done: false, note: '', updatedAt: 'now' }]).includes(",'=1+1,"));
});
