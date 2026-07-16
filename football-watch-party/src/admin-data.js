export const fallbackMatches = [
  { id: 'm1', kickoff: '2026-07-17T01:00:00Z', home: '藍浪', away: '金翼', stage: '小組賽', seats: 18 },
  { id: 'm2', kickoff: '2026-07-17T16:00:00Z', home: '紅星', away: '綠原', stage: '小組賽', seats: 6 },
  { id: 'm3', kickoff: '2026-07-20T19:00:00Z', home: '北境', away: '南島', stage: '十六強', seats: 24 },
  { id: 'm4', kickoff: '2026-07-24T00:00:00Z', home: '山城', away: '海港', stage: '八強', seats: 0 },
];

export async function loadAdminMatches(fetcher = fetch) {
  try {
    const response = await fetcher('./demo-data/matches.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('資料格式不正確');
    return { matches: data, usingFallback: false };
  } catch {
    return { matches: structuredClone(fallbackMatches), usingFallback: true };
  }
}
