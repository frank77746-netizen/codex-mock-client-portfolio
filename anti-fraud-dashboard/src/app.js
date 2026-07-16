import { cases, cities, months, rules } from './data.js';
import { analyzeMessage, escapeHtml, filteredStats, safeList } from './logic.js';

const $ = (selector) => document.querySelector(selector);
let current = safeList(localStorage.getItem('fraud-stats'));
let currentRules = safeList(localStorage.getItem('fraud-rules'));
let currentCases = safeList(localStorage.getItem('fraud-cases'));
if (!current.length) current = months;
if (!currentRules.length) currentRules = rules;
if (!currentCases.length) currentCases = cases;

function render() {
  const stats = filteredStats(current, $('#typeFilter').value);
  const types = Object.entries(stats.filtered.reduce((acc, row) => {
    acc[row.type] = (acc[row.type] || 0) + row.cases;
    return acc;
  }, {})).sort((a, b) => b[1] - a[1]);
  $('#caseTotal').textContent = stats.totalCases.toLocaleString('zh-TW');
  $('#lossTotal').textContent = stats.totalLoss.toLocaleString('zh-TW');
  $('#topType').textContent = types[0]?.[0] || '無資料';
  const max = Math.max(...stats.byMonth.map((row) => row.cases), 1);
  $('#trendChart').innerHTML = stats.byMonth.length
    ? stats.byMonth.map((row) => `<div><span style="height:${Math.max(8, row.cases / max * 100)}%"></span><b>${escapeHtml(String(row.month).slice(5))}</b><small>${Number(row.cases).toLocaleString()}</small></div>`).join('')
    : '<p>沒有符合條件的資料。</p>';
  const first = stats.byMonth[0];
  const last = stats.byMonth.at(-1);
  $('#trendSummary').textContent = stats.byMonth.length
    ? `文字摘要：${$('#typeFilter').value}共有 ${stats.totalCases.toLocaleString()} 件示範案件；${first.month} 為 ${first.cases.toLocaleString()} 件，${last.month} 為 ${last.cases.toLocaleString()} 件。`
    : '文字摘要：目前篩選沒有資料。';
  const cityMax = Math.max(...cities.map((row) => row.cases));
  $('#cityChart').innerHTML = cities.map((row) => `<div><b>${escapeHtml(row.city)}</b><span><i style="width:${row.cases / cityMax * 100}%"></i></span><small>${row.cases.toLocaleString()}</small></div>`).join('');
}

$('#typeFilter').onchange = render;
$('#checkForm').onsubmit = (event) => {
  event.preventDefault();
  const message = new FormData(event.currentTarget).get('message');
  const result = analyzeMessage(message, currentRules);
  const steps = [
    '停止匯款、點連結或提供驗證碼',
    '改用官方網站、帳單或卡片背面電話自行聯絡',
    '保留訊息與交易證據，撥打 165 諮詢',
  ];
  $('#checkResult').innerHTML = `<span class="risk risk-${escapeHtml(result.risk)}">${escapeHtml(result.risk)}風險・規則分數 ${Number(result.score)}</span><h3>${result.hits.length ? '命中的可疑特徵' : '目前未命中既有規則'}</h3>${result.hits.length ? `<ul>${result.hits.map((hit) => `<li>${escapeHtml(hit)}</li>`).join('')}</ul>` : '<p>沒有命中不代表安全，仍應確認來源與要求是否合理。</p>'}<h3>建議查證步驟</h3><ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol><p class="disclaimer">${escapeHtml(result.disclaimer)}</p>`;
};

$('#caseList').innerHTML = currentCases.map((item) => `<article><span>${escapeHtml(item.type)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p><b>建議：${escapeHtml(item.action)}</b></article>`).join('');
document.querySelectorAll('[data-quiz]').forEach((button) => {
  button.onclick = () => {
    $('#quizResult').textContent = button.dataset.quiz === 'correct'
      ? '答對了：先停止互動，再用自己找到的官方管道查證。'
      : '不建議：ATM 無法解除分期或取消扣款，請先掛斷查證。';
  };
});
$('#fontToggle').onclick = () => document.documentElement.classList.toggle('large');
$('#contrastToggle').onclick = () => document.documentElement.classList.toggle('contrast');
render();
