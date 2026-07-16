import { cases, months, rules } from './data.js';
import { escapeHtml, parseStatsCsv, safeList } from './logic.js';

const $ = (selector) => document.querySelector(selector);
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let ruleRows = safeList(localStorage.getItem('fraud-rules'));
let statRows = safeList(localStorage.getItem('fraud-stats'));
let caseRows = safeList(localStorage.getItem('fraud-cases'));
if (!ruleRows.length) ruleRows = structuredClone(rules);
if (!statRows.length) statRows = structuredClone(months);
if (!caseRows.length) caseRows = structuredClone(cases);

function render() {
  save('fraud-rules', ruleRows);
  save('fraud-stats', statRows);
  save('fraud-cases', caseRows);
  $('#ruleAdmin').innerHTML = `<table><thead><tr><th>特徵</th><th>關鍵字</th><th>分數</th></tr></thead><tbody>${ruleRows.map((row) => `<tr><td>${escapeHtml(row.label)}</td><td><input data-terms="${escapeHtml(row.id)}" value="${escapeHtml(row.terms.join('、'))}"></td><td><input data-score="${escapeHtml(row.id)}" type="number" min="1" max="10" value="${escapeHtml(row.score)}"></td></tr>`).join('')}</tbody></table>`;
  $('#updatedAt').textContent = `本機資料預覽更新：${new Intl.DateTimeFormat('zh-TW', { dateStyle: 'medium', timeStyle: 'medium', timeZone: 'Asia/Taipei' }).format(new Date())} Asia/Taipei`;
  $('#dataPreview').innerHTML = `<table><thead><tr><th>月份</th><th>類型</th><th>案件</th><th>財損（百萬元）</th></tr></thead><tbody>${statRows.map((row) => `<tr><td>${escapeHtml(row.month)}</td><td>${escapeHtml(row.type)}</td><td>${escapeHtml(row.cases)}</td><td>${escapeHtml(row.loss)}</td></tr>`).join('')}</tbody></table>`;
}

$('#csvForm').onsubmit = (event) => {
  event.preventDefault();
  const parsed = parseStatsCsv(new FormData(event.currentTarget).get('csv'));
  if (parsed.errors.length) {
    $('#csvResult').className = 'error';
    $('#csvResult').innerHTML = `匯入失敗：<br>${parsed.errors.map(escapeHtml).join('<br>')}`;
    return;
  }
  statRows = parsed.rows;
  $('#csvResult').className = 'success';
  $('#csvResult').textContent = `匯入成功，共 ${statRows.length} 列。`;
  render();
};

$('#caseForm').onsubmit = (event) => {
  event.preventDefault();
  caseRows.push({ ...Object.fromEntries(new FormData(event.currentTarget)), id: `case-${Date.now()}` });
  event.currentTarget.reset();
  render();
};

document.addEventListener('change', (event) => {
  if (event.target.dataset.score) {
    ruleRows.find((row) => row.id === event.target.dataset.score).score = Number(event.target.value);
  }
  if (event.target.dataset.terms) {
    ruleRows.find((row) => row.id === event.target.dataset.terms).terms = event.target.value.split('、').map((value) => value.trim()).filter(Boolean);
  }
  render();
});
render();
