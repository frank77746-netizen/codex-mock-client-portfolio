import { validateDemoCredentials } from './auth.js';
import { loadAdminMatches } from './admin-data.js';
import { escapeHtml, formatTaipei, reservationsCsv } from './logic.js';

const $ = (selector) => document.querySelector(selector);
let matches = [];

function reservations() {
  try {
    const value = JSON.parse(localStorage.getItem('football-reservations') || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

$('#loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const message = $('#loginMessage');
  const button = $('#loginButton');

  if (!validateDemoCredentials(data.user, data.password)) {
    message.textContent = '帳號或密碼不正確，請使用 demo / portfolio。';
    form.elements.user.focus();
    return;
  }

  button.disabled = true;
  button.textContent = '登入中…';
  message.textContent = '正在載入示範後台…';

  const loaded = await loadAdminMatches();
  matches = loaded.matches;
  render();

  $('#loginBox').hidden = true;
  $('#dashboard').hidden = false;
  message.textContent = '';
  if (loaded.usingFallback) {
    $('#dataNotice').hidden = false;
    $('#dataNotice').textContent = '賽程檔案暫時無法讀取，目前使用內建示範資料；管理功能仍可正常操作。';
  }
  $('#dashboard').focus();
});

function render() {
  $('#adminMatches').innerHTML = `<table><thead><tr><th>場次</th><th>時間</th><th>階段</th><th>剩餘席次</th></tr></thead><tbody>${matches.map((match) => `<tr><td>${escapeHtml(match.home)} vs ${escapeHtml(match.away)}</td><td>${escapeHtml(formatTaipei(match.kickoff))}</td><td><input data-stage="${escapeHtml(match.id)}" value="${escapeHtml(match.stage)}"></td><td><input data-seat="${escapeHtml(match.id)}" type="number" min="0" value="${escapeHtml(match.seats)}"></td></tr>`).join('')}</tbody></table>`;

  const rows = reservations();
  $('#reservations').innerHTML = rows.length
    ? `<table><thead><tr><th>姓名</th><th>電話</th><th>人數</th><th>場次</th><th>狀態</th></tr></thead><tbody>${rows.map((row) => `<tr><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.phone)}</td><td>${escapeHtml(row.guests)}</td><td>${escapeHtml(row.matchId)}</td><td><select data-status="${escapeHtml(row.id)}">${['待確認', '已確認', '取消'].map((status) => `<option ${status === row.status ? 'selected' : ''}>${status}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table>`
    : '<p class="notice">目前沒有預約資料。</p>';
}

document.addEventListener('change', (event) => {
  const target = event.target;
  if (target.dataset.seat) {
    matches.find((match) => match.id === target.dataset.seat).seats = Math.max(0, Number(target.value));
  }
  if (target.dataset.stage) {
    matches.find((match) => match.id === target.dataset.stage).stage = target.value;
  }
  if (target.dataset.status) {
    const rows = reservations();
    const row = rows.find((item) => item.id === target.dataset.status);
    if (row) row.status = target.value;
    localStorage.setItem('football-reservations', JSON.stringify(rows));
  }
});

$('#addMatch').addEventListener('click', () => {
  matches.push({ id: `m${Date.now()}`, home: '新隊伍 A', away: '新隊伍 B', stage: '新增場次', kickoff: new Date().toISOString(), seats: 30 });
  render();
});

$('#exportCsv').addEventListener('click', () => {
  const blob = new Blob([`\ufeff${reservationsCsv(reservations())}`], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'reservations.csv';
  link.click();
  URL.revokeObjectURL(link.href);
});
