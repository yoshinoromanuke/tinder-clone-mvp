import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright E2Eテスト設定
 */
export default defineConfig({
  testDir: './tests/e2e',
  
  // テスト実行時の全体タイムアウト
  timeout: 30 * 1000,
  
  // 期待値のタイムアウト
  expect: {
    timeout: 5000,
  },
  
  // 並列実行の設定
  fullyParallel: true,
  
  // CI環境でのリトライ設定
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  // レポーター設定
  reporter: 'html',
  
  // グローバル設定
  use: {
    // ベースURL
    baseURL: 'http://localhost:3000',
    
    // トレース設定（失敗時のみ）
    trace: 'on-first-retry',
    
    // スクリーンショット設定
    screenshot: 'only-on-failure',
  },

  // テストするブラウザの設定
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    // モバイルテスト
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  // 開発サーバーの設定
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
})