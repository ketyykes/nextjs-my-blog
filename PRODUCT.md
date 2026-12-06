# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

主要讀者是**同行工程師**與**學習中的初學者**：他們多半帶著具體問題，從搜尋引擎或標籤頁進入單篇技術文章，找解法、理解概念與思路（React、JavaScript、TypeScript、D3.js 等）。次要讀者是**潛在雇主與合作方**：他們透過首頁、作品集、攝影集與關於頁，評估作者（DannyChen）的專業能力與個人特色。

## Product Purpose

「水土曜來了」是 DannyChen 的個人技術部落格與作品展示站，由 Gatsby 5 遷移至 Next.js 16。它同時做兩件事：

- 以 123 篇技術文章（JavaScript、React、D3.js、TypeScript、AI/LLM 等）沉澱並分享學習與解題過程。
- 以作品集、攝影集與關於頁，呈現作者的個人品牌與專業。

成功的樣子：同行與初學者能快速找到並讀懂文章；潛在雇主或合作方看完後，對作者的專業與品味留下可信的印象。

## Positioning

別的技術部落格多半只給答案；這裡記錄的是**解 BUG 的思考過程**，並與**個人品牌與作品展示**結合在同一個站。站名本身就是定位：水曜日（水星）象徵心智活動與邏輯思維，土曜日（土星）象徵困難、壓力與磨練，對應寫程式時的思考，以及一路上遇到的每個 BUG。這個典故是其他部落格無法如實複製的。

## Operating Context

- 內容以 Markdown 撰寫，存放於 `content/articles/*.md`，由 Content Collections 在建置時編譯；slug 由檔名產生，支援中文。
- 文章含程式碼區塊（Shiki 語法高亮）與 Mermaid 圖表（客戶端渲染）。
- 讀者可用 Cmd+K 命令面板搜尋、依標籤瀏覽、分頁（每頁 10 篇）、切換深色與淺色模式。
- 文章底部以 Giscus（GitHub Discussions）提供留言。
- 圖片經由 Cloudinary；網站部署於 Netlify，網域 wedsatcoming.com。

## Capabilities and Constraints

路由：`/` 首頁、`/portfolio` 作品集、`/tech-page` 文章列表與 `/tech-page/[slug]` 單篇、`/tags` 與 `/tags/[tag]`、`/photo` 攝影集、`/about` 關於頁。

技術與工程限制：Next.js 16（App Router）、React 19、Tailwind CSS v4、shadcn/ui（New York）、TypeScript 嚴格模式；單元測試（Vitest）覆蓋率門檻 98%；E2E 以 Playwright 執行。

## Brand Commitments

- 站名「水土曜來了」與水星／土星的典故必須保留，文案與意象不得被取代。
- 內容語言為繁體中文（台灣用語）。123 篇既有文章的內容與 slug 不因改版而更動。

## Evidence on Hand

- 123 篇文章：`content/articles/`。
- 作者頭像：`public/images/avatar-about.jpg`；站台圖示：`public/images/myBlogIcon.png`。
- 作品集頁（`/portfolio`）與攝影集頁（`/photo`）。
- 未確認有客戶見證、案例研究、媒體報導或流量數據；後續工作不得捏造這類內容。

## Product Principles

1. 文章是產品的核心：讓人快速找到、讀懂，勝過任何展示效果。
2. 展示專業要有證據：以真實文章與作品說話，不虛構成就。
3. 思考過程比答案重要：呈現「怎麼想」，而不只是「怎麼做」。
4. 品牌典故（水星與土星）要一以貫之，而不是裝飾。
5. 改版不得犧牲效能、無障礙與既有內容。

## Accessibility & Inclusion

- 目標標準：WCAG AA；深色與淺色模式都要有足夠的對比，並可用鍵盤操作。
- 效能門檻：Core Web Vitals（LCP < 2.5s、CLS < 0.1）。
