# デプロイ手順ガイド

## 1. GitHubリポジトリ作成とプッシュ

### A. GitHubリポジトリ作成

```bash
# GitHub CLIでリポジトリ作成（推奨）
gh repo create tinder-clone-mvp --public --description "🔥 Tinder Clone MVP - Next.js 14 + Supabase Auth + TypeScript"

# または、GitHub WebUIで手動作成
# https://github.com/new でリポジトリ作成
```

### B. リモートリポジトリ設定とプッシュ

```bash
# リモートorigin設定
git remote add origin https://github.com/YOUR_USERNAME/tinder-clone-mvp.git

# 初回プッシュ
git push -u origin main
```

**✅ コミット完了**: プロジェクトは既にコミット済み（122ファイル、25,549行追加）

## 2. Vercel本番環境設定

### A. Vercel CLIのインストールと設定

```bash
# Vercel CLIのインストール
npm i -g vercel

# Vercelにログイン
vercel login

# GitHubリポジトリをVercelにインポート（推奨）
# Vercel Dashboard > New Project > Import Git Repository

# または、CLIでプロジェクトリンク
vercel --prod
```

### B. 環境変数の設定

Vercel Dashboard > Settings > Environment Variables に以下を設定：

```bash
# Supabase設定
NEXT_PUBLIC_SUPABASE_URL=https://[your-project].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 本番環境用の値を必ず設定
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

## 2. Supabase本番環境設定

### A. ドメイン設定

Supabase Dashboard > Authentication > URL Configuration:

```
Site URL: https://your-app.vercel.app
Redirect URLs: 
- https://your-app.vercel.app
- https://your-app.vercel.app/auth/callback
- https://your-app.vercel.app/**
```

### B. Google OAuth設定

Supabase Dashboard > Authentication > Providers > Google:

1. Google Cloud Console で OAuth 2.0 クライアントIDを作成
2. 承認済みのリダイレクト URI に追加:
   ```
   https://[your-supabase-project].supabase.co/auth/v1/callback
   ```
3. Client ID と Client Secret をSupabase Dashboardに設定

### C. SMS設定（本番環境推奨）

開発環境では Built-in SMS Provider を使用しましたが、本番環境では外部プロバイダーの使用を推奨します。

**Twilio設定手順:**

1. Supabase Dashboard > Authentication > Settings > Phone Auth
2. SMS Provider を "Twilio" に変更
3. Twilio設定:
   ```
   Account SID: ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   Auth Token: your_twilio_auth_token  
   Messaging Service SID: MGxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

## 3. パフォーマンス最適化

### A. Next.js最適化設定

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', '@supabase/supabase-js']
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },
  poweredByHeader: false,
}

module.exports = nextConfig
```

### B. 画像最適化

```bash
# WebP形式の画像を使用（既に設定済み）
public/
├── tinder-logo.webp
├── tinder-hero-bg.webp
└── icons/
    ├── google.webp
    ├── facebook.webp
    └── apple.webp
```

### C. Bundle Analyzer

```bash
# パッケージサイズを分析
npm install --save-dev @next/bundle-analyzer

# 分析実行
ANALYZE=true npm run build
```

## 4. セキュリティ設定

### A. Content Security Policy

Vercelに以下のヘッダー設定を追加（vercel.jsonで設定済み）：

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://*.supabase.co;"
        }
      ]
    }
  ]
}
```

### B. RLS（Row Level Security）確認

Supabaseで以下のRLSポリシーが有効であることを確認：

```sql
-- ユーザーは自分のデータのみアクセス可能
CREATE POLICY "Users can only access their own data" 
ON users FOR ALL 
USING (auth.uid() = id);
```

## 5. 監視・モニタリング

### A. Vercel Analytics

```bash
# Vercel Analytics を有効化
npm install @vercel/analytics

# app/layout.tsx に追加
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### B. パフォーマンス監視

- Vercel Dashboard > Analytics でCore Web Vitalsを監視
- Lighthouse CI（既に設定済み）で継続的なパフォーマンス測定

## 6. デプロイチェックリスト

### 本番デプロイ前確認項目

- [ ] `.env.example` の全環境変数がVercelに設定済み
- [ ] Supabase本番プロジェクトの設定完了
- [ ] Google OAuth本番認証情報の設定
- [ ] SMS Provider（本番用）の設定
- [ ] Domain設定とRedirect URLsの確認
- [ ] セキュリティヘッダーの確認
- [ ] Lighthouse Score 90点以上の確認
- [ ] 認証フローの本番環境テスト

### デプロイ後確認項目

- [ ] ホームページの正常表示
- [ ] ログインモーダルの動作確認
- [ ] Google OAuth認証の動作確認
- [ ] 電話番号認証の動作確認
- [ ] レスポンシブデザインの確認
- [ ] パフォーマンススコアの確認

## 7. トラブルシューティング

### よくある問題と解決方法

**1. 認証リダイレクトエラー**
```
Error: Invalid redirect URL
```
**解決方法:** Supabase Dashboard の Redirect URLs に本番URLが含まれているか確認

**2. 環境変数エラー**
```
Error: Supabase URL is required
```
**解決方法:** Vercel環境変数が正しく設定されているか確認

**3. SMS送信エラー**
```
Error: SMS sending failed
```
**解決方法:** SMS Providerの設定確認、または Built-in から外部プロバイダーへの切り替え

---

このガイドに従って本番環境デプロイを実行してください。問題が発生した場合は、各セクションのトラブルシューティングを参照してください。