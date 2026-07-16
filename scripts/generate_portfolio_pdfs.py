from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak

ROOT = Path(__file__).resolve().parents[1]
FONT = r"C:\Windows\Fonts\msjh.ttc"
FONT_BOLD = r"C:\Windows\Fonts\msjhbd.ttc"
pdfmetrics.registerFont(TTFont("TC", FONT))
pdfmetrics.registerFont(TTFont("TC-Bold", FONT_BOLD))

PROJECTS = [
    {
        "dir": "football-watch-party", "title": "夜哨球聚", "subtitle": "2026 足球盛會觀賽與活動網站",
        "accent": "#d8ff52", "dark": "#17221d",
        "problem": "社群貼文中的賽程、臺灣時間、座位與預約資訊分散，店家缺乏統一管理流程。",
        "solution": "以手機優先網站串起賽程篩選、收藏、座位、預約驗證與示範後台。",
        "features": ["Asia/Taipei 賽程與組合篩選", "收藏與剩餘座位", "完整預約驗證", "示範登入、狀態與 CSV"],
        "guardrail": "非官方球迷活動；不使用官方標誌、隊徽或球員照片；預約仍需店家確認。",
        "result": "核心前後台流程可本機操作，登入、資料備援與 CSV 已通過回歸驗證。",
    },
    {
        "dir": "pet-grooming-assistant", "title": "毛日好", "subtitle": "寵物美容店 AI 知識庫與預約助手",
        "accent": "#ef775f", "dark": "#22221f",
        "problem": "小型店家反覆回答服務、價格與預約規定，也需避免 AI 捏造店家資訊或提供獸醫診斷。",
        "solution": "建立只能引用店家知識庫的問答流程，未知內容轉真人，再收集需確認的預約申請。",
        "features": ["來源受限知識庫", "未知問題與真人接手", "醫療／用藥拒答", "預約與服務／FAQ CRUD"],
        "guardrail": "不診斷、不保證預約成功、不使用真實個資；管理頁明示為無登入本機 Demo。",
        "result": "已知、未知、醫療與預約流程皆通過自動及瀏覽器測試。",
    },
    {
        "dir": "anti-fraud-dashboard", "title": "識詐指南", "subtitle": "臺灣反詐資訊儀表板與訊息檢查工具",
        "accent": "#d9ff59", "dark": "#15221c",
        "problem": "反詐資訊閱讀門檻高，使用者容易把規則分數誤認為警方判定。",
        "solution": "用同步圖表摘要與十項可解釋規則，提供查證步驟而非虛假確定性。",
        "features": ["統計、趨勢與縣市比較", "低中高規則評分", "大字與高對比", "CSV 欄位錯誤定位"],
        "guardrail": "貼入訊息不儲存；每個結果都說明無法確認是否為詐騙，也不是警方判定。",
        "result": "篩選同步、高風險免責與 CSV 錯誤提示已通過實際操作測試。",
    },
    {
        "dir": "store-weather-ops", "title": "風雨班表", "subtitle": "颱風與高溫門市營運助手",
        "accent": "#d8ff63", "dark": "#11231c",
        "problem": "三店在群組中分散討論天氣、任務與公告，資料新鮮度及決策門檻不一致。",
        "solution": "集中三店氣象、可調風險門檻、防災任務、公告草稿及離線備援。",
        "features": ["來源／時間與 API 備援", "門檻即時重算", "任務保存、列印與 CSV", "公告草稿與 PWA"],
        "guardrail": "只提供建議；不自動停業、調班、發布，也不預測政府停班停課。",
        "result": "首次啟動與任務持久化問題已修正，三店及新頁面回歸無錯誤。",
    },
    {
        "dir": "topic-radar-workbench", "title": "題浪", "subtitle": "熱門話題雷達與社群內容工作台",
        "accent": "#e8ff66", "dark": "#1a1c24",
        "problem": "創作者每天人工複製標題，容易失去來源、重複選題或把新聞改寫成近似全文。",
        "solution": "把 RSS、網址與自建題材轉成可解釋評分、草稿企劃及內容行事曆。",
        "features": ["RSS／網址／手動題材", "相似度與六項評分", "含來源與查證的草稿", "週月行事曆與 CSV"],
        "guardrail": "不保存完整文章、不抓受限內容、不假裝社群真實流量、不自動發布。",
        "result": "RSS、企劃、行事曆與 Asia/Taipei 日期已通過自動及瀏覽器測試。",
    },
]


def page(canvas, doc, title, dark):
    canvas.saveState()
    canvas.setFillColor(colors.HexColor(dark))
    canvas.rect(0, 0, A4[0], 16 * mm, fill=1, stroke=0)
    canvas.setFont("TC", 8.5)
    canvas.setFillColor(colors.white)
    canvas.drawString(18 * mm, 6 * mm, f"{title}｜模擬客戶專案")
    canvas.drawRightString(A4[0] - 18 * mm, 6 * mm, f"{doc.page}")
    canvas.restoreState()


def build(item):
    output = ROOT / item["dir"] / "output" / "pdf"
    output.mkdir(parents=True, exist_ok=True)
    target = output / "case-introduction.pdf"
    doc = BaseDocTemplate(str(target), pagesize=A4, rightMargin=18*mm, leftMargin=18*mm, topMargin=18*mm, bottomMargin=24*mm)
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="main")
    doc.addPageTemplates(PageTemplate(id="page", frames=frame, onPage=lambda c, d: page(c, d, item["title"], item["dark"])))
    styles = getSampleStyleSheet()
    title = ParagraphStyle("TitleTC", parent=styles["Title"], fontName="TC-Bold", fontSize=29, leading=35, textColor=colors.HexColor(item["dark"]), spaceAfter=5*mm)
    subtitle = ParagraphStyle("SubTC", parent=styles["Normal"], fontName="TC", fontSize=13, leading=20, textColor=colors.HexColor("#62676a"), spaceAfter=10*mm)
    heading = ParagraphStyle("HeadingTC", parent=styles["Heading2"], fontName="TC-Bold", fontSize=17, leading=23, textColor=colors.HexColor(item["dark"]), spaceBefore=4*mm, spaceAfter=3*mm)
    body = ParagraphStyle("BodyTC", parent=styles["BodyText"], fontName="TC", fontSize=10.5, leading=18, textColor=colors.HexColor("#333638"), spaceAfter=3*mm)
    small = ParagraphStyle("SmallTC", parent=body, fontSize=9, leading=15, textColor=colors.HexColor("#666b6d"))
    center = ParagraphStyle("CenterTC", parent=small, alignment=TA_CENTER)
    story = [Spacer(1, 12*mm), Paragraph(item["title"], title), Paragraph(item["subtitle"], subtitle)]
    badge = Table([[Paragraph("模擬客戶專案 · 假資料 · 可操作 Demo", center)]], colWidths=[doc.width])
    badge.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,-1),colors.HexColor(item["accent"])),("BOX",(0,0),(-1,-1),1,colors.HexColor(item["dark"])),("TOPPADDING",(0,0),(-1,-1),8),("BOTTOMPADDING",(0,0),(-1,-1),8)]))
    story += [badge, Spacer(1, 10*mm), Paragraph("客戶問題", heading), Paragraph(item["problem"], body), Paragraph("解決方法", heading), Paragraph(item["solution"], body), Spacer(1, 4*mm)]
    cards = []
    for feature in item["features"]:
        cards.append([Paragraph(feature, ParagraphStyle("Card", parent=body, fontName="TC-Bold", fontSize=11, leading=17, textColor=colors.HexColor(item["dark"])))])
    table = Table([[cards[0][0], cards[1][0]], [cards[2][0], cards[3][0]]], colWidths=[doc.width/2-3*mm]*2, rowHeights=[30*mm,30*mm], hAlign="LEFT")
    table.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,-1),colors.HexColor("#f3f4ef")),("BOX",(0,0),(-1,-1),1,colors.HexColor("#d7dbd4")),("INNERGRID",(0,0),(-1,-1),1,colors.HexColor("#d7dbd4")),("VALIGN",(0,0),(-1,-1),"MIDDLE"),("LEFTPADDING",(0,0),(-1,-1),12)]))
    story += [Paragraph("核心功能", heading), table, PageBreak(), Paragraph("設計與技術決策", title), Paragraph("以零第三方套件的原生 HTML、CSS、JavaScript ES modules 建立可獨立執行的作品集 Demo。純函式承擔關鍵規則與資料處理，localStorage 僅保存明確屬於單裝置示範的狀態；正式版後端邊界則記錄於限制與架構文件。", body), Paragraph("安全與誠信護欄", heading), Paragraph(item["guardrail"], body), Paragraph("驗證成果", heading), Paragraph(item["result"], body)]
    checks = [["檢查面向", "證據"], ["自動測試", "規則、資料邊界、CSV 或日期等核心純函式"], ["瀏覽器回歸", "主要操作流程、成功／錯誤狀態與主控台錯誤"], ["文件", "README、CASE_STUDY、需求、架構、部署、限制、驗收"], ["公開展示", "功能總覽 SVG、截圖清單、60–90 秒影片腳本與本 PDF"]]
    check_table = Table([[Paragraph(c, body) for c in row] for row in checks], colWidths=[40*mm, doc.width-40*mm])
    check_table.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,0),colors.HexColor(item["dark"])),("TEXTCOLOR",(0,0),(-1,0),colors.white),("GRID",(0,0),(-1,-1),0.7,colors.HexColor("#cdd2cb")),("VALIGN",(0,0),(-1,-1),"TOP"),("TOPPADDING",(0,0),(-1,-1),7),("BOTTOMPADDING",(0,0),(-1,-1),7)]))
    story += [Paragraph("交付與測試", heading), check_table, Spacer(1, 8*mm), Paragraph("下一階段", heading), Paragraph("建立正式後端、身分驗證與可稽核資料層；完成公開部署、獨立 GitHub 儲存庫、實際截圖與操作影片。所有公開素材都必須持續標示模擬客戶、假資料與限制。", body)]
    doc.build(story)
    print(target)


for project in PROJECTS:
    build(project)
