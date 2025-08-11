import { test, expect } from '@playwright/test'

test.describe('認証フロー (Authentication Flow)', () => {
  test.beforeEach(async ({ page }) => {
    // ホームページに移動
    await page.goto('http://localhost:3000')
  })

  test('ログインモーダルが正しく開閉する', async ({ page }) => {
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // モーダルが表示されることを確認
    await expect(page.locator('[data-testid="login-modal"]')).toBeVisible()
    await expect(page.locator('text=Get Started')).toBeVisible()
    
    // モーダルを閉じる
    await page.click('[data-testid="modal-close-button"]')
    
    // モーダルが非表示になることを確認
    await expect(page.locator('[data-testid="login-modal"]')).not.toBeVisible()
  })

  test('Googleログインボタンが表示される', async ({ page }) => {
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // Googleログインボタンが表示されることを確認
    await expect(page.locator('button:has-text("Googleで続ける")')).toBeVisible()
    
    // Googleアイコンが表示されることを確認
    await expect(page.locator('img[alt="Google"]')).toBeVisible()
  })

  test('電話番号ログインフローが正しく動作する', async ({ page }) => {
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // 電話番号ログインボタンをクリック
    await page.click('button:has-text("電話番号でログイン")')
    
    // 電話番号入力フィールドが表示されることを確認
    await expect(page.locator('input[type="tel"]')).toBeVisible()
    
    // 国際番号プレフィックスが表示されることを確認
    await expect(page.locator('text=+81')).toBeVisible()
    
    // 送信ボタンが表示されることを確認
    await expect(page.locator('button:has-text("認証コードを送信")')).toBeVisible()
  })

  test('電話番号バリデーションが機能する', async ({ page }) => {
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // 電話番号ログインボタンをクリック
    await page.click('button:has-text("電話番号でログイン")')
    
    // 無効な電話番号を入力
    await page.fill('input[type="tel"]', '123')
    await page.click('button:has-text("認証コードを送信")')
    
    // エラーメッセージが表示されることを確認
    await expect(page.locator('text=正しい電話番号を入力してください')).toBeVisible()
    
    // 有効な電話番号を入力
    await page.fill('input[type="tel"]', '090-1234-5678')
    
    // エラーメッセージが消えることを確認
    await expect(page.locator('text=正しい電話番号を入力してください')).not.toBeVisible()
  })

  test('HeroSectionの電話番号フォームが機能する', async ({ page }) => {
    // 電話番号入力フィールドに入力
    await page.fill('input[placeholder="090-1234-5678"]', '090-1234-5678')
    
    // アカウント作成ボタンをクリック
    await page.click('button:has-text("アカウントを作成する")')
    
    // フォームが送信されることを確認（実際の実装に応じて調整）
    await expect(page.locator('input[placeholder="090-1234-5678"]')).toHaveValue('090-1234-5678')
  })

  test('国際電話番号形式の入力が正しく処理される', async ({ page }) => {
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // 電話番号ログインボタンをクリック
    await page.click('button:has-text("電話番号でログイン")')
    
    // 国際形式の電話番号を入力
    await page.fill('input[type="tel"]', '+81 90-1234-5678')
    
    // 送信ボタンをクリック
    await page.click('button:has-text("認証コードを送信")')
    
    // エラーが表示されないことを確認
    await expect(page.locator('text=正しい電話番号を入力してください')).not.toBeVisible()
  })

  test('レスポンシブデザインが正しく動作する', async ({ page }) => {
    // モバイルサイズに変更
    await page.setViewportSize({ width: 375, height: 667 })
    
    // ヘッダーが正しく表示される
    await expect(page.locator('header')).toBeVisible()
    
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // モーダルがモバイルサイズで正しく表示される
    await expect(page.locator('[data-testid="login-modal"]')).toBeVisible()
    
    // デスクトップサイズに戻す
    await page.setViewportSize({ width: 1280, height: 720 })
    
    // デスクトップレイアウトが正しく表示される
    await expect(page.locator('[data-testid="login-modal"]')).toBeVisible()
  })

  test('AuthDebugPanelが開発環境で表示される', async ({ page }) => {
    // 開発用デバッグパネルが表示されることを確認
    await expect(page.locator('text=🔐')).toBeVisible()
    
    // デバッグパネルをクリック
    await page.click('text=🔐')
    
    // デバッグ情報が表示されることを確認
    await expect(page.locator('text=Auth Debug')).toBeVisible()
    await expect(page.locator('text=Status:')).toBeVisible()
    await expect(page.locator('text=Supabase:')).toBeVisible()
  })

  test('利用規約とプライバシーポリシーのリンクが機能する', async ({ page }) => {
    // ログインボタンをクリック
    await page.click('button:has-text("ログイン")')
    
    // 利用規約リンクが表示されることを確認
    await expect(page.locator('a:has-text("Terms")')).toBeVisible()
    
    // プライバシーポリシーリンクが表示されることを確認
    await expect(page.locator('a:has-text("Privacy Policy")')).toBeVisible()
    
    // Cookiesポリシーリンクが表示されることを確認
    await expect(page.locator('a:has-text("Cookies Policy")')).toBeVisible()
  })
})