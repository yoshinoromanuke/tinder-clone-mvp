# Tinder Clone - ランディングページとログインシステム

Tinder公式サイトのピクセルパーフェクトなクローン実装です。

## 技術スタック

- **フレームワーク:** Next.js 14 (App Router)
- **言語:** TypeScript
- **スタイリング:** Tailwind CSS
- **認証:** NextAuth.js v4 + Supabase
- **テスト:** Jest + React Testing Library + Playwright
- **CI/CD:** GitHub Actions
- **デプロイ:** Vercel

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.example`を`.env.local`にコピーして、必要な値を設定してください：

```bash
cp .env.example .env.local
```

### 3. 開発サーバーの起動

```bash
npm run dev
```

http://localhost:3000 でアプリケーションが起動します。

## 開発コマンド

```bash
# 開発サーバー
npm run dev

# ビルド
npm run build

# 本番サーバー
npm start

# リント
npm run lint

# 型チェック
npm run typecheck

# フォーマット
npm run format

# ユニットテスト
npm test

# E2Eテスト
npm run test:e2e
```

## プロジェクト構造

```
tinder-login2/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # ルートレイアウト
│   ├── page.tsx        # ホームページ
│   └── globals.css     # グローバルスタイル
├── components/          # 再利用可能コンポーネント
├── lib/                # ユーティリティ関数
├── public/             # 静的ファイル
├── tests/              # テストファイル
│   ├── unit/          # ユニットテスト
│   └── e2e/           # E2Eテスト
└── .github/            # GitHub Actions設定
```

## デザイン仕様

Tinder公式のデザインを完全再現：

- **カラー:** #FD5068（メインピンク）
- **フォント:** Proxima Nova（代替: Inter）
- **ボタン:** 角丸28px、高さ56px
- **レスポンシブ:** モバイルファースト設計

## 開発進捗

詳細な進捗状況は[CLAUDE.md](./CLAUDE.md)を参照してください。

## ライセンス

このプロジェクトは学習目的で作成されています。