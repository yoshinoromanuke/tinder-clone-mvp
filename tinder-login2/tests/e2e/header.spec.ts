import { test, expect } from '@playwright/test'

test.describe('ヘッダーコンポーネント E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('ヘッダーが正しく表示される', async ({ page }) => {
    // ヘッダーの要素確認
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('text=Tinder')).toBeVisible()
    await expect(page.locator('button:has-text("ログイン")')).toBeVisible()
  })

  test('ログインボタンクリックでモーダルが開く', async ({ page }) => {
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // モーダルが表示されることを確認
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    await expect(page.locator('text=Get Started')).toBeVisible()
    await expect(page.locator('text=ログイン方法を選択してください')).toBeVisible()
  })

  test('モーダルを閉じることができる', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    
    // 閉じるボタンをクリック
    await page.click('button[aria-label="閉じる"]')
    
    // モーダルが閉じることを確認
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('オーバーレイクリックでモーダルが閉じる', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    
    // オーバーレイ（背景）をクリック
    await page.click('[data-testid="modal-overlay"]')
    
    // モーダルが閉じることを確認
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('レスポンシブデザインが機能する', async ({ page }) => {
    // デスクトップビュー
    await page.setViewportSize({ width: 1920, height: 1080 })
    await expect(page.locator('text=Tinder')).toBeVisible()
    await expect(page.locator('text=日本語')).toBeVisible()
    
    // タブレットビュー
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.locator('text=Tinder')).toBeVisible()
    
    // モバイルビュー
    await page.setViewportSize({ width: 375, height: 812 })
    await expect(page.locator('text=Tinder')).toBeVisible()
    await expect(page.locator('button:has-text("ログイン")')).toBeVisible()
  })

  test('キーボードナビゲーションが機能する', async ({ page }) => {
    // Tabキーでナビゲーション
    await page.keyboard.press('Tab')
    await expect(page.locator('a[href="/"]')).toBeFocused() // ロゴリンク
    
    await page.keyboard.press('Tab')
    await expect(page.locator('button:has-text("ログイン")')).toBeFocused() // ログインボタン
    
    // Enterキーでボタンクリック
    await page.keyboard.press('Enter')
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    
    // Escキーでモーダルを閉じる
    await page.keyboard.press('Escape')
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('ヘッダーが固定位置にある', async ({ page }) => {
    // ページをスクロール
    await page.evaluate(() => window.scrollTo(0, 1000))
    
    // ヘッダーが固定位置にあることを確認
    const headerPosition = await page.locator('header').evaluate((el) => {
      const style = window.getComputedStyle(el)
      return style.position
    })
    
    expect(headerPosition).toBe('fixed')
    await expect(page.locator('header')).toBeVisible()
  })
})