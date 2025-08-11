import { test, expect } from '@playwright/test'

test.describe('ランディングページ', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('ページタイトルが正しい', async ({ page }) => {
    await expect(page).toHaveTitle(/Tinder/)
  })

  test('ヒーローセクションが表示される', async ({ page }) => {
    // メインタイトルの確認
    const heroTitle = page.locator('h1:has-text("Start something epic.")')
    await expect(heroTitle).toBeVisible()

    // サブタイトルの確認
    const subtitle = page.locator('text=55 billion matches')
    await expect(subtitle).toBeVisible()

    // CTAボタンの確認
    const ctaButton = page.locator('button:has-text("Create Account")')
    await expect(ctaButton).toBeVisible()
  })

  test('ログインボタンが機能する', async ({ page }) => {
    const loginButton = page.locator('button:has-text("ログイン")')
    await expect(loginButton).toBeVisible()
    
    // 将来的にモーダルが開くことをテスト
    // await loginButton.click()
    // await expect(page.locator('[role="dialog"]')).toBeVisible()
  })

  test('3つの主要機能セクションが表示される', async ({ page }) => {
    await expect(page.locator('text=Swipe Right®')).toBeVisible()
    await expect(page.locator('text=Match')).toBeVisible()
    await expect(page.locator('text=Chat')).toBeVisible()
  })

  test('レスポンシブデザインが機能する', async ({ page }) => {
    // デスクトップビュー
    await page.setViewportSize({ width: 1920, height: 1080 })
    await expect(page.locator('.container-custom')).toBeVisible()

    // タブレットビュー
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.locator('.container-custom')).toBeVisible()

    // モバイルビュー
    await page.setViewportSize({ width: 375, height: 812 })
    await expect(page.locator('.container-custom')).toBeVisible()
  })
})