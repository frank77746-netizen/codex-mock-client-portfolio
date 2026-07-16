# Codex 作品集模擬客戶專案包

本工作區包含五個依真實商業情境設計的模擬委託。每案均為獨立資料夾、可本機操作，並包含 README、CASE_STUDY、AI_RULES、CHANGELOG、需求／架構／部署／限制／驗收文件、假資料與測試。

根目錄的 `index.html` 是公開作品集入口；GitHub Pages 以五個獨立子路徑提供操作 Demo。

- 線上作品集：<https://frank77746-netizen.github.io/codex-mock-client-portfolio/>
- 公開原始碼：<https://github.com/frank77746-netizen/codex-mock-client-portfolio>

| 專案 | 資料夾 | 本機埠 | 核心能力 |
|---|---|---:|---|
| 2026 足球觀賽活動 | [`football-watch-party`](https://frank77746-netizen.github.io/codex-mock-client-portfolio/football-watch-party/) | 4173 | 賽程、時區、收藏、預約、後台、CSV |
| 寵物美容 AI 助手 | [`pet-grooming-assistant`](https://frank77746-netizen.github.io/codex-mock-client-portfolio/pet-grooming-assistant/) | 4174 | 受限知識庫、引用、拒答、預約、CRUD |
| 臺灣反詐工具 | [`anti-fraud-dashboard`](https://frank77746-netizen.github.io/codex-mock-client-portfolio/anti-fraud-dashboard/) | 4175 | 資料視覺化、規則引擎、CSV、無障礙 |
| 門市天氣營運助手 | [`store-weather-ops`](https://frank77746-netizen.github.io/codex-mock-client-portfolio/store-weather-ops/) | 4176 | API 備援、門檻、任務、PWA、公告 |
| 熱門話題雷達 | [`topic-radar-workbench`](https://frank77746-netizen.github.io/codex-mock-client-portfolio/topic-radar-workbench/) | 4177 | RSS、相似度、評分、草稿、行事曆 |

每案執行方式：進入資料夾後執行 `npm run dev`；檢查使用 `npm run check`。所有資料皆為假資料，所有品牌、角色、隊名與網址皆為虛構或示範用途。

目前本機交付證據：42 項自動測試、25 張桌機／手機／錯誤狀態截圖、5 張功能總覽圖、5 份兩頁式 PDF 案例摘要，以及各案 60–90 秒展示影片腳本。整體驗收與未完成的公開發佈項目記錄於 `PORTFOLIO_REVIEW.md`。

> 本專案為依照真實商業情境設計的模擬委託，用於展示需求分析、網站開發、資料處理、測試及交付能力。
