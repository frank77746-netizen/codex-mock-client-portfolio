export const zone='Asia/Taipei';
export function formatTaipei(iso){return new Intl.DateTimeFormat('zh-TW',{timeZone:zone,month:'numeric',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(iso))}
export function filterMatches(items,{date='',team='',stage=''}){const q=team.trim().toLowerCase();return items.filter(x=>(!date||x.localDate===date)&&(!stage||x.stage===stage)&&(!q||`${x.home} ${x.away}`.toLowerCase().includes(q)))}
export function validateBooking(data,matches){const e={};if(!data.name||data.name.trim().length<2)e.name='請輸入至少 2 個字的姓名';if(!/^09\d{8}$/.test(data.phone||''))e.phone='請輸入 09 開頭的 10 碼手機';const n=Number(data.guests);if(!Number.isInteger(n)||n<1||n>8)e.guests='人數須為 1 至 8 人';const match=matches.find(x=>x.id===data.matchId);if(!match)e.matchId='請選擇場次';else if(n>match.seats)e.guests=`此場次僅剩 ${match.seats} 席`;if(!data.agree)e.agree='請先同意活動規則';return e}
export function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
export function csvEscape(v){let s=String(v??'');if(/^[=+\-@]/.test(s))s=`'${s}`;return /[",\n]/.test(s)?`"${s.replaceAll('"','""')}"`:s}
export function reservationsCsv(rows){return ['編號,姓名,電話,人數,場次,狀態,建立時間',...rows.map(r=>[r.id,r.name,r.phone,r.guests,r.matchId,r.status,r.createdAt].map(csvEscape).join(','))].join('\n')}
