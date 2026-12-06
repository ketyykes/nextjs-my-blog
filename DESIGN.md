---
name: 水土曜來了
description: 站名就是配色：水曜色玄是夜，土曜色黃是點綴，白天是青瓷紙，校正的筆是偏冷的正紅。
colors:
  xuan: "oklch(0.129 0.042 264.695)"
  xuan-card: "oklch(0.18 0.04 264)"
  xuan-slate: "oklch(0.25 0.04 262)"
  xuan-ink-button: "oklch(0.2 0.045 264)"
  code-xuan: "oklch(0.175 0.042 264)"
  night-white: "oklch(0.95 0.008 160)"
  night-rule: "oklch(0.95 0.008 160 / 12%)"
  night-mist: "oklch(0.74 0.02 200)"
  celadon-ground: "oklch(0.962 0.02 165)"
  celadon-card: "oklch(0.985 0.01 165)"
  celadon-muted: "oklch(0.93 0.025 165)"
  celadon-rule: "oklch(0.86 0.03 170)"
  celadon-mist: "oklch(0.44 0.03 220)"
  zhu: "oklch(0.52 0.21 20)"
  zhu-night: "oklch(0.66 0.2 18)"
  zhu-faded: "oklch(0.78 0.07 20)"
  zhu-faded-night: "oklch(0.45 0.09 18)"
  huang: "oklch(0.46 0.1 70)"
  huang-night: "oklch(0.78 0.12 75)"
  qing: "oklch(0.5 0.08 190)"
  qing-night: "oklch(0.72 0.09 190)"
  nebula-halpha-night: "oklch(0.62 0.14 45 / 0.17)"
  nebula-oiii-night: "oklch(0.7 0.09 190 / 0.14)"
  nebula-blush-day: "oklch(0.88 0.045 12 / 0.18)"
  nebula-oiii-day: "oklch(0.86 0.05 190 / 0.34)"
  mermaid-celadon: "#e7f7ef"
typography:
  display:
    fontFamily: "Noto Serif TC, Songti TC, serif"
    fontSize: "min(8rem, 14svh)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Noto Serif TC, Songti TC, serif"
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1.25
    letterSpacing: "0.025em"
  title:
    fontFamily: "Noto Serif TC, Songti TC, serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: "2.25rem"
    letterSpacing: "0.025em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Cinzel, Noto Serif TC, serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
    letterSpacing: "0.5em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
    letterSpacing: "0.1em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  full: "9999px"
spacing:
  nav-height: "64px"
  gutter: "16px"
  reading-column: "768px"
  section-gap: "56px"
components:
  nav-link:
    textColor: "{colors.celadon-mist}"
    typography: "{typography.body}"
  nav-link-active:
    textColor: "{colors.xuan-ink-button}"
  tag-chip:
    backgroundColor: "{colors.celadon-card}"
    textColor: "{colors.celadon-mist}"
    typography: "{typography.mono}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  tag-chip-hover:
    textColor: "{colors.zhu}"
  article-row:
    backgroundColor: "{colors.celadon-card}"
    rounded: "{rounded.xl}"
    padding: "16px 24px"
  article-row-hover:
    textColor: "{colors.zhu}"
  pagination-active:
    textColor: "{colors.zhu}"
    rounded: "{rounded.md}"
  button-outline-hover:
    backgroundColor: "{colors.zhu}"
    textColor: "{colors.celadon-card}"
    rounded: "{rounded.md}"
  code-block:
    backgroundColor: "{colors.code-xuan}"
    textColor: "{colors.night-white}"
    typography: "{typography.mono}"
    rounded: "{rounded.lg}"
  mermaid-panel:
    backgroundColor: "{colors.mermaid-celadon}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Design System: 水土曜來了

## Overview

**Creative North Star: "五行七曜"**

站名就是配色。水曜屬水、色玄，是夜，所以深色模式是本站的主要身分（`defaultTheme="dark"`，另有「淺色／深色／跟隨系統」三個選項）；土曜屬土、色黃，只負責點綴；白天的底是青瓷淡綠的紙，而不是米色或奶油色；在這兩種底色上校正、標記、指出「你在這裡」的筆，是一支偏冷的正紅（赤）。整個系統刻意拒絕兩種技術部落格的類別預設：「米色底加襯線標題加珊瑚橘」，以及「黑底配紫藍霓虹」。

氛圍層全部退到視窗邊緣。固定在後方的星空背景只在左右兩側放星點與敦煌星圖式的點線星官，中央約 768px 的閱讀欄用遮罩清空，保持素面；左上一團極淡的 Hα 暖色星雲、右下一團 OIII 青綠星雲。標題下方以「朱絲欄」短雙線夾一枚赤色小方印作為落款與分隔。程式碼區塊在兩種模式下都是玄色，語法顏色維持 one-dark-pro。

密度偏低、節奏從容：宋體大標題、Geist 內文、Cinzel 拉丁學名排在中文標題「下方」，像圖鑑裡中文名下的學名。動態以慢速描繪、軌道旋轉與淡入為主，全部遵守 `prefers-reduced-motion`。

**Key Characteristics:**
- 深色（玄）是主身分，淺色是青瓷紙，兩者共用同一組角色：玄在深色是底、在淺色是字墨。
- 赤是唯一的互動與狀態色；黃是純裝飾；青只在星雲與大氣層。
- 方印（SealMark）是系統的簽名：目前位置、分隔線落款、星官裡的赤星。
- 星官只在視窗邊緣，閱讀欄永遠素面。
- 沒有光暈、沒有漸層文字、沒有方格紙；深度靠色階與透明度，不靠陰影。

## Colors

一組以五行對色的雙模式色盤：玄與青瓷是兩種底，赤是唯一的筆，黃是金屬點綴，青是大氣。

### Primary
- **赤（Cool Vermilion Red）** (`zhu` / `zhu-night`)：色相 18–20 的偏冷正紅，刻意避開珊瑚與陶土橘。這是全站**唯一**的互動與狀態色：文章連結底線、連結懸停字色、導覽列目前位置的方印、焦點環（`--ring`）、閱讀進度條、分頁目前頁、標籤與文章列的懸停框、輸入游標（`caret-color`）、原生表單控制項（`accent-color`）、文字選取底色（赤 28% 混透明）。
- **褪赤（Faded Vermilion）** (`zhu-faded` / `zhu-faded-night`)：讀過的連結底線。因為 `:visited` 不接受透明度，所以用實色；在深色模式反而是較暗的值，讓讀過的連結往背景退。

### Secondary
- **黃（Ochre, 土）** (`huang` / `huang-night`)：純裝飾色。天體符號（曜日、導覽品牌標、頁首天體）、軌道環、拉丁學名、日期前的曜日符號、標籤的外框（30% 不透明）、條列符號（70%）、引言左線（60%）、首頁古星圖格線、作品集卡片的靜態外框。淺色值壓到 L 0.46 以維持小字對比。

### Tertiary
- **青（Teal, 木）** (`qing` / `qing-night`)：只存在於大氣層，目前透過右下的 OIII 星雲（`nebula-oiii-*`）與首頁 WebGL 星系外緣、星雲（`#6fc4bf`、`#52b0ab`、`#2f6a66`）呈現，沒有任何元件用青色寫字或畫框。

### Neutral
- **玄（Xuan Deep Navy）** (`xuan`)：深色模式的底與首頁 `--ground`；同一個值是淺色模式的字墨（`--foreground`）。
- **玄卡（Xuan Card）** (`xuan-card`)：深色模式的卡片與浮層。
- **玄灰（Xuan Slate）** (`xuan-slate`)：深色模式的 secondary / muted / accent 面。
- **玄墨鈕（Xuan Ink）** (`xuan-ink-button`)：淺色模式的 `--primary`，也就是品牌字、目前導覽項文字的顏色。
- **程式碼玄（Code Xuan）** (`code-xuan`)：兩種模式共用的程式碼區塊底，比玄底略亮一階；程式碼字色 `oklch(0.92 0.01 160)`。
- **夜白（Night White）** (`night-white`)：深色模式的字色與 `--primary`，微帶綠的冷白。
- **夜線（Night Rule）** (`night-rule`)：深色模式的邊框，夜白 12%（輸入框 16%）。
- **夜霧（Night Mist）** (`night-mist`)：深色模式的次要文字。
- **青瓷底（Celadon Ground）** (`celadon-ground`)：淺色模式的底，也是淺色首頁的 `--ground`。
- **青瓷卡（Celadon Card）** (`celadon-card`)：淺色模式的卡片與浮層。
- **青瓷灰（Celadon Muted）** (`celadon-muted`)：淺色模式的 secondary / muted 面與行內程式碼底。
- **青瓷線（Celadon Rule）** (`celadon-rule`)：淺色模式的邊框與輸入框。
- **青瓷霧（Celadon Mist）** (`celadon-mist`)：淺色模式的次要文字（日期、說明、未選中的導覽）。
- **星雲色暈**：深色是 Hα 暖橘（`nebula-halpha-night`，左上 12% 8%）與 OIII 青綠（`nebula-oiii-night`，右下 92% 88%）；淺色是極淡的赤粉（`nebula-blush-day`）與青（`nebula-oiii-day`）。
- **Mermaid 青瓷圖版** (`mermaid-celadon`)：兩種模式都固定用這塊淡青瓷板，主題變數同步寫在 `MERMAID_THEME_VARIABLES`（節點底 `#f4fbf7`、節點框 `#7a5a22` 黃、線與字 `#101a2f`／`#020618` 玄、註記框 `#c50031` 赤）。

### Named Rules
**The One Brush Rule.** 赤是唯一的互動色。任何「可以點」「正在這裡」「已被選取」「正在對焦」的訊號都用赤；其他顏色一律不得表達狀態。

**The Ochre Is Ornament Rule.** 黃從不表示狀態，也不當連結色。它只畫天體、軌道、學名與外框；被懸停時，黃框要讓位給赤框。

**The Two Grounds Rule.** 淺色底是青瓷淡綠（色相 165），永遠不是米色、奶油色或羊皮紙；深色底是玄（色相 264），永遠不是純黑或紫。

**The Ink Swap Rule.** 玄在深色模式是底，在淺色模式是字墨；夜白在深色模式是字，青瓷是淺色模式的紙。新增顏色時先找它在兩個模式各自的角色。

## Typography

**Display Font:** Noto Serif TC（後備 Songti TC, serif）
**Body Font:** Geist（後備 ui-sans-serif, system-ui）
**Label/Mono Font:** Cinzel（拉丁學名，後備 Noto Serif TC）；Geist Mono（日期、標籤、分頁、程式碼）

**Character:** 宋體的厚重筆畫撐起中文標題，像刻本的書名；Geist 讓長篇技術內文保持清爽；Cinzel 的羅馬碑體大寫以極寬字距排成拉丁學名，是古星圖的註記，不是標題。

### Hierarchy
- **Display**（900，`text-6xl` → `sm:text-7xl` → `md:min(6rem,12svh)` → `lg:min(8rem,14svh)`，行高 1，字距 0.04em）：只用在首頁主視覺的站名。
- **Headline**（900，`text-3xl` → `md:text-5xl`，`leading-tight`，`tracking-wide`）：單篇文章 H1 與各頁頁首 H1（頁首為 `text-4xl` → `md:text-5xl`）。
- **Title**（700，`text-3xl` → `md:text-5xl`，`tracking-wide`）：首頁各區的 SectionHeading；文章內文的 h2–h4 也用宋體（`prose-headings:font-serif`）。
- **Body**（400，1rem，行高 1.75）：文章內文在約 768px（`max-w-3xl`）的欄寬內；內文字色是前景 86% 混底色，不是 slate 灰。
- **Label**（400，0.75rem / 11px，字距 0.3em–0.6em，全大寫，黃色）：拉丁學名，永遠緊接在中文標題「下方」（`mt-3`）。
- **Mono**（400，0.75rem，`tracking-wider`／`tracking-widest`）：日期（`YYYY-MM-DD ddd`）、標籤、分頁數字、閱讀時間等中繼資料。

### Named Rules
**The Scientific Name Rule.** 拉丁文是學名，排在中文標題下方、方印分隔線上方；不得移到標題上方當小標（eyebrow／kicker）。

**The Serif For Names Rule.** 宋體只給「名字」：站名、頁名、文章標題、段落標題。說明文字、按鈕、導覽一律用 Geist。

## Layout

- **容器**：`container mx-auto px-4`（左右 16px）；導覽列固定在頂端，高 64px（`h-16`）。
- **閱讀欄**：文章與文章列表都收在 `max-w-3xl`（768px）置中；標籤雲放寬到 `max-w-5xl`。
- **頁首**：天體符號（112–128px，含兩道軌道環）→ 宋體標題 → 拉丁學名 → 朱絲欄方印 → 說明，全部置中；上 64/96px、下 48/64px。
- **文章頁第一屏**：曜日符號＋日期 → 宋體大標題 → 標籤（置中）→ 朱絲欄方印（`mt-8`）→ 素面內文，`not-prose` 頁首下方留 48px。
- **區塊**：SectionHeading 與內容之間 56px（`mb-14`）。
- **背景構圖**：星官與星點由 `READING_COLUMN_MASK`（0–16% 可見、32–68% 透明、84–100% 可見）推到兩側；四組星官固定在左右 3–4vw、上 12–14% 與 58–60%，只在 `lg`（1024px）以上顯示。
- **斷點**：沿用 Tailwind 預設；`md`（768px）切換桌機導覽與標題尺寸，`lg`（1024px）才顯示星官。手機導覽展開成垂直清單，每項前一枚方印（目前項實心赤，其他項空心淡灰）。

## Elevation & Depth

本系統是平面的：深度由三層固定背景（星雲色暈、星點、星官）與色階（底 → 卡 70% → 浮層）表達，而不是陰影。卡片用半透明的 `bg-card/70` 疊在星空上，導覽列捲動後是 `bg-background/60` 加 `backdrop-blur-md` 的毛玻璃。文章列懸停時以一道由左向右展開的赤色淡光帶（`zhu` 10% → 4% → 透明）表示狀態，不加陰影。

### Shadow Vocabulary
- **作品卡抬升**（`box-shadow: 0 16px 40px -20px oklch(0 0 0 / 0.45)`）：只在作品集卡片懸停時，搭配上移 4px；向下偏移、負擴散，是落在下方的影子，不是外光暈。

### Named Rules
**The No Halo Rule.** 不用零偏移的光暈、霓虹或 `drop-shadow` 讓東西發光；星星的亮度來自星點大小與透明度，不是模糊外光。

**The Edge Sky Rule.** 星官、星點只在視窗左右邊緣；閱讀欄永遠是素面的底色。

## Shapes

- **圓角**：基準 `--radius` 10px；衍生 6px（sm）、8px（md，按鈕、分頁、圖片）、10px（lg，程式碼區塊、Mermaid 圖版）、14px（xl，文章列）。
- **全圓**：標籤（pill）、曜日符號外圈（44px 圓）、軌道環。
- **方印**：12×12 的方框（圓角 1、線寬 1.5）中央一個 5×5 實心方塊；空心版只有外框，表示「不是目前所在」。這是系統裡唯一的方形符號，與其他圓形天體形成對比。
- **朱絲欄**：48px 寬、5px 高的上下雙細線（`border-y`，60% 不透明，赤色），兩條夾一枚方印；靠左對齊的標題只留右側一段。
- **線條**：分隔線一律 1px 髮絲線，導覽列底線與頁尾上緣以兩端淡出的漸層髮絲線呈現。

## Components

### Navigation
- **Style:** 固定頂端、64px 高。首頁頂端完全透明讓星系透出，捲動後變成毛玻璃底加兩端淡出的髮絲線；往下捲隱藏、往上捲出現（位移門檻 8px）。
- **Typography:** Geist 14px、500、`tracking-wide`；品牌是黃色天體標加宋體「水土曜來了」。
- **States:** 未選中為次要文字色，懸停轉主色並由中央展開一條赤 70% 底線；目前項（含子頁面，例如 `/tech-page/某篇文章` 也點亮「技術文章」）轉主色，下方 14px 處出現一枚 8px 的赤色實心方印。
- **Mobile:** 漢堡選單展開垂直清單，宋體 16px，每項前方一枚方印（目前項實心赤、其他項空心 50% 灰），逐項以 40ms 間隔滑入。

### Article Row（文章列）
- **Corner Style:** 14px。
- **Background:** 卡片色 70%，邊框 `border` 70%。
- **Structure:** 左側 44px 圓形曜日符號（黃框 30%，依發文當天星期取天體），中間標題（600，`md:text-lg`）與 Geist Mono 日期，右側懸停時滑入的黃色箭頭。
- **Hover:** 邊框轉赤 60%、曜日圈轉赤、標題轉赤並右移 4px、赤色淡光帶由左展開（700ms）。

### Tags（標籤）
- **Style:** 全圓 pill、黃 30% 外框、透明底、Geist Mono 12px 次要文字色，`px-3 py-1`；標籤總覽頁用 `bg-card/60`、`px-4 py-2` 並附篇數。
- **Hover:** 外框與字轉赤（總覽頁加赤 10% 底）。

### Pagination
- **Style:** Geist Mono；目前頁是赤 60% 框、赤 10% 底、赤字；懸停的頁碼轉赤。

### Buttons
- **Shape:** 8px 圓角（shadcn New York）。
- **Primary:** 淺色是玄墨底青瓷字，深色是夜白底玄字。
- **Outline（作品集）:** 黃 40% 外框、透明底；懸停填滿赤並換成 `primary-foreground` 字。
- **Focus:** 3px 赤色焦點環（`--ring` 50%），全站 `outline-ring/50`。

### Reading Progress
- 頁面頂端 2px 的赤色進度條（`z-[60]`，蓋在導覽列上），以 `scale-x` 由左增長。

### Code Block
- **Background:** 兩種模式都是 `code-xuan`，以 `!important` 蓋過 Shiki 行內的 one-dark-pro 底色；語法顏色完全不動。
- **Shape:** 10px 圓角、1px 邊框；每行左側 2px 透明邊與行號（次要文字色），標示行以 `border-l-primary` 加 `primary` 10% 底。
- **Inline code:** `bg-muted`、4px 圓角、`px-1.5 py-0.5`、14px。

### Prose Links
- 字色同內文前景，赤色底線、`text-underline-offset: 4px`；懸停字轉赤（0.3s ease-out）；讀過的連結底線褪成 `zhu-faded`。引言左線黃 60%，條列符號黃 70%。

### Mermaid Panel
- 兩種模式都是固定的青瓷圖版（`mermaid-celadon`）、10px 圓角、1px 邊框、16px 內距，置中；不跟著深淺模式翻轉，避免圖表顏色在深色底上失準。

### Comments（Giscus）
- 深色模式用 `transparent_dark`，讓玄底與星空透出；淺色模式用 `light`。

### Page Header（頁首）
- 黃色天體符號以筆劃描繪（`draw`，1.2s）出現，外圍一道虛線軌道環（40s 一圈）、一道傾斜橢圓環、一顆繞行的黃色小星（14s 一圈）；下接宋體標題、黃色拉丁學名、朱絲欄方印與說明。

### SealMark / SealDivider（簽名元件）
- 方印預設吃 `currentColor`，由外層給 `text-zhu`。用途只有三種：導覽目前位置、標題下的朱絲欄落款、頁尾上緣中央的落款。星官裡每組有一顆赤星，與方印同色呼應。

### Cosmic Backdrop（星空背景）
- 240 顆固定亂數種子的星點（約 1/8 閃爍，3.2s），淺色 30–35% 不透明、深色 70–80%；四組點線星官以赤、黃、空心、素色四種星點區分（呼應敦煌星圖以三色分三家星官），連線 0.8px、45% 不透明。純 SVG 與 CSS，伺服器元件即可渲染。

### Home Hero（首頁主視覺）
- 底色是 `--ground`（與整站底色一致）。WebGL 星系：深色核心 `#fff1d0`、內圈 `#ffc27a`、外緣 `#6fc4bf`、塵帶 `#b8343c`；淺色核心 `#9a6a1c`、內圈 `#1c2540`、外緣 `#2f6a66`、塵帶 `#a3213a`。星雲深色是暖橘／青綠／黃三團，淺色是灰青兩團。沒有硬體 WebGL 時改用 SVG 星點星系，核心固定用黃。後方一張以黃色細線畫的古星圖（赤緯圈、赤經線、刻度、黃道）以放射遮罩淡出並緩慢旋轉（240s）。

## Do's and Don'ts

### Do:
- **Do** 用赤（`zhu`）表達所有互動與狀態：連結底線、目前位置、焦點、進度、目前頁、懸停框。
- **Do** 讓黃（`huang`）只畫天體符號、軌道環、拉丁學名、日期曜日符號與標籤外框，懸停時讓位給赤。
- **Do** 把拉丁學名放在中文標題下方，接著放朱絲欄方印（SealDivider）。
- **Do** 讓程式碼區塊在兩種模式都用 `code-xuan` 底與 one-dark-pro 語法色。
- **Do** 讓星官與星點只出現在視窗左右邊緣，閱讀欄（768px）保持素面。
- **Do** 新增顏色時同時定義淺色（青瓷）與深色（玄）兩個值，並維持小字對比。
- **Do** 為每個動畫加上 `motion-reduce:animate-none` 或對應的 reduced-motion 分支。

### Don't:
- **Don't** 用米色、奶油色或羊皮紙當淺色底；淺色底是青瓷淡綠。
- **Don't** 用珊瑚、陶土橘當強調色，也不要用紫藍漸層或霓虹當深色氛圍。
- **Don't** 用黃、青或任何第二種顏色表達互動狀態。
- **Don't** 加零偏移的光暈、霓虹外光或 `drop-shadow` 發光效果。
- **Don't** 使用漸層文字（`bg-clip-text`）。
- **Don't** 在內容區鋪方格紙或格線框線背景；古星圖格線只屬於首頁主視覺，且以放射遮罩淡出。
- **Don't** 把星官或星點放進閱讀欄。
- **Don't** 在標題上方放拉丁文或任何小標（eyebrow／kicker）。
- **Don't** 用廉價中國風裝飾；東方意象只透過五行配色、朱絲欄、方印與敦煌式星官表達。
