import { test, expect } from '@playwright/test'

test.describe('首頁', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('應該正確顯示頁面標題', async ({ page }) => {
    await expect(page).toHaveTitle(/水土曜來了/)
  })

  test('應該顯示導覽列', async ({ page }) => {
    // 檢查 Logo
    const logo = page.locator('nav a').filter({ hasText: '水土曜來了' }).first()
    await expect(logo).toBeVisible()

    // 檢查導覽連結（桌面版）
    const navLinks = ['首頁', '關於我', '技術文章', '攝影集', '標籤']
    for (const linkText of navLinks) {
      const link = page.locator('nav').locator('a', { hasText: linkText }).first()
      await expect(link).toBeVisible()
    }
  })

  test('應該顯示 Hero 標題', async ({ page }) => {
    // Hero 區塊的主標題（h1）
    const heroTitle = page.getByRole('heading', { name: '水土曜來了' })
    await expect(heroTitle).toBeVisible()
  })

  test('應該顯示四張導覽卡片連結', async ({ page }) => {
    // 導覽卡片在首屏下方，framer-motion 進場動畫前先確認連結存在
    const navCardLinks = ['/tech-page', '/portfolio', '/photo', '/about']
    for (const href of navCardLinks) {
      const link = page.locator(`main a[href="${href}"]`).first()
      await expect(link).toBeAttached()
    }
  })

  test('應該顯示精選文章連結', async ({ page }) => {
    // 精選文章區塊應該有文章連結
    const articleLinks = page.locator('main a[href^="/tech-page/"]')
    const count = await articleLinks.count()
    expect(count).toBeGreaterThan(0)
  })

  test('應該能從 Logo 導航回首頁', async ({ page }) => {
    // 先導航到其他頁面
    await page.goto('/about')
    await expect(page).toHaveURL('/about')

    // 點擊 Logo 回首頁
    await page.locator('nav a').filter({ hasText: '水土曜來了' }).first().click()
    await expect(page).toHaveURL('/')
  })

  test('應該顯示頁尾', async ({ page }) => {
    const footer = page.locator('footer')
    await expect(footer).toBeVisible()
  })

  test('主題切換應該正常運作', async ({ page }) => {
    // 找到主題切換按鈕（使用 sr-only 文字來定位）
    const themeButton = page.getByRole('button', { name: '切換主題' })
    await expect(themeButton).toBeVisible()

    // 點擊打開下拉選單
    await themeButton.click()

    // 應該顯示主題選項（中文）
    await expect(page.getByRole('menuitem', { name: '淺色' })).toBeVisible()
    await expect(page.getByRole('menuitem', { name: '深色' })).toBeVisible()
    await expect(page.getByRole('menuitem', { name: '跟隨系統' })).toBeVisible()
  })
})

test.describe('作品集頁面', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio')
  })

  test('應該顯示作品集分頁標籤', async ({ page }) => {
    // 檢查分頁標籤
    await expect(page.getByRole('tab', { name: 'Front-end' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Backend' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Other' })).toBeVisible()
  })

  test('應該能切換作品集分頁', async ({ page }) => {
    // 預設為 Frontend
    const frontendTab = page.getByRole('tab', { name: 'Front-end' })
    await expect(frontendTab).toHaveAttribute('data-state', 'active')

    // 點擊 Backend 標籤
    await page.getByRole('tab', { name: 'Backend' }).click()
    await expect(page.getByRole('tab', { name: 'Backend' })).toHaveAttribute(
      'data-state',
      'active'
    )

    // 點擊 Other 標籤
    await page.getByRole('tab', { name: 'Other' }).click()
    await expect(page.getByRole('tab', { name: 'Other' })).toHaveAttribute(
      'data-state',
      'active'
    )
  })

  test('作品集應該顯示作品卡片', async ({ page }) => {
    const cards = page.locator('[data-slot="card"]')
    const cardCount = await cards.count()
    expect(cardCount).toBeGreaterThan(0)
  })
})
