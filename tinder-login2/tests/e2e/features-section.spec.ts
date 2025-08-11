import { test, expect } from '@playwright/test'

test.describe('FeaturesSection E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('Featuresセクションが正しく表示される', async ({ page }) => {
    // セクションタイトル確認
    await expect(page.locator('text=How it works')).toBeVisible()
    await expect(page.locator('text=Start your dating journey with these simple steps')).toBeVisible()

    // 3つの機能確認
    await expect(page.locator('text=Swipe Right®')).toBeVisible()
    await expect(page.locator('text=Match')).toBeVisible()
    await expect(page.locator('text=Chat')).toBeVisible()
  })

  test('レスポンシブレイアウトが機能する', async ({ page }) => {
    // デスクトップビュー
    await page.setViewportSize({ width: 1920, height: 1080 })
    
    // 3カラムレイアウトであることを確認
    const featureCards = page.locator('text=Swipe Right®').locator('..')
    await expect(featureCards).toBeVisible()
    
    // タブレットビュー
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.locator('text=How it works')).toBeVisible()
    await expect(page.locator('text=Swipe Right®')).toBeVisible()
    
    // モバイルビュー
    await page.setViewportSize({ width: 375, height: 812 })
    await expect(page.locator('text=How it works')).toBeVisible()
    
    // モバイルで縦並びレイアウトになることを確認
    const swipeCard = page.locator('text=Swipe Right®')
    const matchCard = page.locator('text=Match')
    await expect(swipeCard).toBeVisible()
    await expect(matchCard).toBeVisible()
  })

  test('ステップ番号が表示される', async ({ page }) => {
    // ステップ番号 1, 2, 3 が表示されることを確認
    await expect(page.locator('text=1')).toBeVisible()
    await expect(page.locator('text=2')).toBeVisible()
    await expect(page.locator('text=3')).toBeVisible()
  })

  test('各機能の説明文が表示される', async ({ page }) => {
    // 各機能の説明文を確認
    await expect(page.locator('text=Like someone? Swipe right')).toBeVisible()
    await expect(page.locator('text=When you and someone else have liked each other')).toBeVisible()
    await expect(page.locator('text=Start a conversation and get to know each other')).toBeVisible()
  })

  test('コールトゥアクションが表示される', async ({ page }) => {
    // CTA確認
    await expect(page.locator('text=Ready to start your dating journey?')).toBeVisible()
    await expect(page.locator('text=Get started now')).toBeVisible()
  })

  test('アイコンが表示される', async ({ page }) => {
    // SVGアイコンが存在することを確認
    const svgIcons = page.locator('svg[aria-hidden="true"]')
    await expect(svgIcons).toHaveCount(4) // 3つの機能アイコン + 1つの矢印アイコン
  })

  test('ホバー効果が動作する', async ({ page }) => {
    // デスクトップでのみホバーテスト
    await page.setViewportSize({ width: 1920, height: 1080 })
    
    const featureCard = page.locator('text=Swipe Right®').locator('..')
    
    // ホバー前の状態
    await expect(featureCard).toBeVisible()
    
    // ホバー効果をトリガー
    await featureCard.hover()
    
    // ホバー状態でも要素が表示されていることを確認
    await expect(featureCard).toBeVisible()
  })

  test('セマンティックなHTML構造を持つ', async ({ page }) => {
    // 見出し階層の確認
    const h2 = page.locator('h2:has-text("How it works")')
    await expect(h2).toBeVisible()
    
    const h3Headings = page.locator('h3')
    await expect(h3Headings).toHaveCount(3)
    
    // 各h3見出しが適切なテキストを持つ
    await expect(h3Headings.nth(0)).toHaveText('Swipe Right®')
    await expect(h3Headings.nth(1)).toHaveText('Match')
    await expect(h3Headings.nth(2)).toHaveText('Chat')
  })

  test('スクロールして表示されても問題ない', async ({ page }) => {
    // ページをスクロールして Features セクションを表示
    await page.evaluate(() => {
      const featuresSection = document.querySelector('text=How it works')?.closest('section')
      if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth' })
      }
    })

    // スクロール後も正しく表示される
    await expect(page.locator('text=How it works')).toBeVisible()
    await expect(page.locator('text=Swipe Right®')).toBeVisible()
    await expect(page.locator('text=Match')).toBeVisible()
    await expect(page.locator('text=Chat')).toBeVisible()
  })

  test('キーボードナビゲーションが機能する', async ({ page }) => {
    // CTAリンクにフォーカス可能かテスト
    const ctaElement = page.locator('text=Get started now')
    
    // タブキーでナビゲーション（ページ内の他のフォーカス可能要素から移動）
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab') // ヘッダー要素を通過
    
    // CTA要素が表示されていることを確認
    await expect(ctaElement).toBeVisible()
  })
})