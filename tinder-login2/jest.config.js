const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Next.jsアプリのディレクトリパスを提供
  dir: './',
})

// Jestのカスタム設定
const customJestConfig = {
  // セットアップファイル
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  
  // モジュール名のマッピング
  moduleNameMapper: {
    // CSSモジュールとスタイルのモック
    '^.+\\.module\\.(css|sass|scss)$': 'identity-obj-proxy',
    '^.+\\.(css|sass|scss)$': '<rootDir>/__mocks__/styleMock.js',
    
    // 画像ファイルのモック
    '^.+\\.(jpg|jpeg|png|gif|webp|avif|svg)$': '<rootDir>/__mocks__/fileMock.js',
    
    // エイリアスの設定
    '^@/(.*)$': '<rootDir>/$1',
  },
  
  // テスト環境
  testEnvironment: 'jest-environment-jsdom',
  
  // カバレッジ設定
  collectCoverageFrom: [
    'app/**/*.{js,jsx,ts,tsx}',
    'components/**/*.{js,jsx,ts,tsx}',
    'lib/**/*.{js,jsx,ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/.next/**',
    '!**/coverage/**',
  ],
  
  // テストパス
  testPathIgnorePatterns: [
    '<rootDir>/.next/', 
    '<rootDir>/node_modules/', 
    '<rootDir>/tests/e2e/'  // PlaywrightテストをJestから除外
  ],
  
  // 変換するファイル
  transformIgnorePatterns: [
    'node_modules/(?!(.*\\.mjs$))',
  ],
}

// createJestConfigは、Next.jsがJest設定を完全に動作させるために非同期である
module.exports = createJestConfig(customJestConfig)