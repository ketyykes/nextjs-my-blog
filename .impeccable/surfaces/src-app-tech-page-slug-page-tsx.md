---
version: 1
slug: "src-app-tech-page-slug-page-tsx"
primary_target: "src/app/tech-page/[slug]/page.tsx"
related_targets: ["src/app/globals.css","src/app/page.tsx"]
---

# 全站配色重新設計（驗證面：單篇文章頁）

## Scope

- 範圍：全站色彩 token 與氛圍層（背景、星雲、星官、分隔線、光暈、陰影、目前位置記號）。版面、字型（Noto Serif TC、Geist、Cinzel）、元件結構、文章內容與 slug 不動。
- 驗證面是單篇文章頁，visitor mode：Read。首頁（Experience）與其他頁跟著換色。
- 預設主題：深色；讀者可選淺色、深色、跟隨系統（已實作）。

## Audience and job

同行工程師與初學者從搜尋進入單篇文章，要快速讀懂解法與思考過程。

## Confirmed decisions

- 拉丁文從標題上方移到標題下方，當作標題的「學名」副標。
- 程式碼區塊底色改成玄色系，語法顏色維持 one-dark-pro；Mermaid 與 Giscus 跟著新配色。
- 星盤金退場，點綴工作由黃（土）接手。
- 不要：米色或奶油色底、珊瑚或陶土色強調、紫藍漸層、廉價中國風裝飾、密集儀表板。

## Direction contract

THESIS: 站名就是配色。水曜屬水、色玄，是夜；土曜屬土、色黃，是點綴與星雲；白天是青瓷紙，校正的筆是偏冷的正紅。拒絕「米色底加襯線標題加珊瑚橘」與「黑底配紫藍霓虹」這兩種類別預設。

OWN-WORLD: 玄 oklch(0.129 0.042 264.7) 是深色底，也是淺色的字墨；青瓷淡綠是淺色底；白（中性偏冷）是深色字；赤是唯一互動強調（連結底線、目前位置、焦點、方印），淺深各一值；黃只做曜日符號、軌道環、標籤框、拉丁學名；青只出現在星雲與星官。星雲是左上 Hα 暖橘、右下 OIII 青綠的極淡色暈。背景是敦煌星圖式點線星官，只在左右邊緣。分隔線是朱絲欄短雙線加一枚小方印。沒有零偏移光暈、沒有格線框線。

STORY: 讀者從搜尋落在文章頁，第一眼看到清楚的標題與好讀的內文，邊緣的星官與方印讓他知道這是「水土曜來了」，而不是任何一個技術部落格；讀過的連結褪成淡赤，留下自己的閱讀紀錄。

FIRST VIEWPORT: 導覽列在頂端，目前所在項目下方一枚赤色小方印；中央是曜日符號（黃）與日期、宋體大標題、標籤；標題下方朱絲欄雙線夾一枚方印；下面是素面閱讀欄（約 768px）與玄色程式碼區塊；左右兩側邊緣各有兩組點線星官，左上暖橘、右下青綠的極淡星雲。

FORM: 五行七曜（第二輪抽籤指定的第 7 個在地方向）；seed:fb26d1b97af11a42

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- 無。
