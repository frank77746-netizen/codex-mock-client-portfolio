# 架構

```text
weather.json / 未來正式 API
  ↓ 成功：保存最後資料　失敗：讀快取或內建 Demo
風險純函式 ← 可調門檻
  ↓
三店卡片、任務、公告草稿
  ↓
localStorage + Service Worker 離線快取
```

正式版需由後端代理 API 並加入登入、角色權限、同步與稽核。
