import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calendarCsv,
  calendarDates,
  escapeHtml,
  filterTopics,
  findSimilar,
  generatePlan,
  safeList,
  scoreTopic,
  similarity,
  toIsoDate,
} from '../src/logic.js';
import { demoTopics } from '../src/data.js';

test('標題相似度可辨識重複題材', () => {
  assert.ok(similarity('AI 工具加入來源引用功能', 'AI 工具新增來源引用功能') > .45);
});

test('相似題材不包含自己', () => {
  assert.equal(findSimilar(demoTopics[0], [demoTopics[0]]).length, 0);
});

test('評分拆解加總等於總分', () => {
  const score = scoreTopic(demoTopics[0]);
  assert.equal(score.total, Object.values(score.parts).reduce((sum, value) => sum + value, 0));
});

test('關鍵字與狀態可組合篩選', () => {
  assert.equal(filterTopics(demoTopics, { keyword: 'AI', source: '', status: '待處理' }).length, 1);
});

test('內容企劃標示草稿並保留來源', () => {
  const plan = generatePlan(demoTopics[0]);
  assert.match(plan.short, /草稿/);
  assert.equal(plan.sources[0].name, demoTopics[0].source);
});

test('行事曆日期不受本機時區偏移', () => {
  assert.deepEqual(calendarDates('2026-07-20', 2), ['2026-07-20', '2026-07-21']);
});

test('CSV 包含指定欄位並跳脫標題', () => {
  const csv = calendarCsv([{ date: '2026-07-20', platform: 'IG', status: '草稿', title: 'A,B', owner: '王' }]);
  assert.match(csv, /日期,平台,狀態,內容標題/);
  assert.match(csv, /"A,B"/);
});

test('損壞儲存資料安全回復', () => {
  assert.deepEqual(safeList('{'), []);
});

test('匯入題材輸出跳脫 HTML 並防止 CSV 公式', () => {
  assert.equal(escapeHtml('<img onerror=alert(1)>'), '&lt;img onerror=alert(1)&gt;');
  assert.ok(calendarCsv([{ date: '2026-07-20', platform: 'IG', status: '草稿', title: '=1+1', owner: '王' }]).includes(",'=1+1,"));
});

test('RSS 日期無效時使用安全備援時間', () => {
  assert.equal(toIsoDate('not-a-date', '2026-07-17T00:00:00Z'), '2026-07-17T00:00:00.000Z');
});
