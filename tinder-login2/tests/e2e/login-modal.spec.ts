import { test, expect } from '@playwright/test'

test.describe('LoginModal E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('ヘッダーからログインモーダルが開ける', async ({ page }) => {
    // ヘッダーのログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // ログインモーダルが表示される
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    await expect(page.locator('text=Get Started')).toBeVisible()
  })

  test('電話番号入力フォームが動作する', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // 電話番号を入力
    const phoneInput = page.locator('input[type="tel"]')
    await phoneInput.fill('090-1234-5678')
    
    // Continueボタンが有効になることを確認
    const continueButton = page.locator('button:has-text("Continue")')
    await expect(continueButton).not.toBeDisabled()
    
    // Continueボタンをクリック
    await continueButton.click()
    
    // モーダルが閉じることを確認（ハンドラーが呼ばれるため）
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('ソーシャルログインボタンが動作する', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // Facebook ログインボタンをクリック
    await page.click('button:has-text("CONTINUE WITH FACEBOOK")')
    
    // モーダルが閉じることを確認
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('Google ログインボタンが動作する', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // Google ログインボタンをクリック
    await page.click('button:has-text("CONTINUE WITH GOOGLE")')
    
    // モーダルが閉じることを確認
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('Apple ログインボタンが動作する', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // Apple ログインボタンをクリック
    await page.click('button:has-text("CONTINUE WITH APPLE")')
    
    // モーダルが閉じることを確認
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('電話番号バリデーションが動作する', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // 無効な電話番号を入力
    const phoneInput = page.locator('input[type="tel"]')
    await phoneInput.fill('123')
    
    // Continueボタンをクリック
    const continueButton = page.locator('button:has-text("Continue")')
    await continueButton.click()
    
    // エラーメッセージが表示される
    await expect(page.locator('text=正しい電話番号を入力してください')).toBeVisible()
    
    // モーダルは開いたままであることを確認
    await expect(page.locator('[role="dialog"]')).toBeVisible()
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
    
    // オーバーレイをクリック（モーダル外をクリック）
    await page.click('[data-testid="modal-overlay"]')
    
    // モーダルが閉じることを確認
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
  })

  test('利用規約リンクが表示される', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // 利用規約リンクが表示されることを確認
    await expect(page.locator('text=By tapping Create Account or Sign In')).toBeVisible()
    await expect(page.locator('a:has-text("Terms")')).toBeVisible()
    await expect(page.locator('a:has-text("Privacy Policy")')).toBeVisible()
    await expect(page.locator('a:has-text("Cookies Policy")')).toBeVisible()
  })

  test('レスポンシブデザインが機能する', async ({ page }) => {
    // モバイルビューでテスト
    await page.setViewportSize({ width: 375, height: 812 })
    
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // モーダルがモバイルサイズでも正しく表示される
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    await expect(page.locator('text=Get Started')).toBeVisible()
    await expect(page.locator('input[type="tel"]')).toBeVisible()
    await expect(page.locator('button:has-text("CONTINUE WITH FACEBOOK")')).toBeVisible()
    
    // タブレットビューでテスト
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.locator('[role="dialog"]')).toBeVisible()
    
    // デスクトップビューでテスト  
    await page.setViewportSize({ width: 1920, height: 1080 })
    await expect(page.locator('[role="dialog"]')).toBeVisible()
  })

  test('キーボードナビゲーションが機能する', async ({ page }) => {
    // モーダルを開く
    await page.click('button:has-text("ログイン")')
    
    // Escキーでモーダルを閉じることができる
    await page.keyboard.press('Escape')
    await expect(page.locator('[role="dialog"]')).not.toBeVisible()
    
    // モーダルを再度開く
    await page.click('button:has-text("ログイン")')
    
    // Tabキーでフォーカス移動
    await page.keyboard.press('Tab') // 電話番号入力フィールド
    await expect(page.locator('input[type="tel"]')).toBeFocused()
    
    // Enterキーでフォーム送信（空の場合はエラー）
    await page.keyboard.press('Enter')
    // 空なのでエラーは表示されず、ボタンが無効状態
    await expect(page.locator('[role="dialog"]')).toBeVisible()
  })
})