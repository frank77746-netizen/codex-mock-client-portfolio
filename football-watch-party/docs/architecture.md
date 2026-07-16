# 技術架構

```text
index.html / admin.html
        ↓ fetch
demo-data/matches.json
        ↓
src/logic.js（篩選、時區、驗證、CSV）
        ↓
localStorage（收藏、示範預約）
```

正式版應以 API／資料庫取代 localStorage，並在伺服器端加入登入、授權、輸入驗證、交易與稽核紀錄。
