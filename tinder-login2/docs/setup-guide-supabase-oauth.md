# 🚀 Supabase Google OAuth設定ガイド

このガイドでは、Tinderクローンプロジェクト用にSupabaseプロジェクトを作成し、Google OAuth認証を設定する手順を説明します。

## 📋 前提条件
- Googleアカウント（Google Cloud Console用）
- Supabaseアカウント（無料）

---

## 🏗 Step 1: Supabaseプロジェクト作成

### 1.1 Supabaseアカウント作成・ログイン
1. [Supabase](https://supabase.com)にアクセス
2. 「Start your project」をクリック
3. GitHubまたはGoogleでサインアップ/ログイン

### 1.2 新プロジェクト作成
1. 「New project」をクリック
2. プロジェクト設定を入力：
   - **Name**: `tinder-clone-mvp`
   - **Database Password**: 強力なパスワードを生成（保存必須）
   - **Region**: `Northeast Asia (Tokyo)` または最寄りのリージョン
   - **Pricing Plan**: `Free` (開発・学習用)
3. 「Create new project」をクリック
4. プロジェクト作成完了を待つ（約2分）

### 1.3 プロジェクト情報の取得
プロジェクト作成後、以下の情報を取得：

1. **Settings** → **API** に移動
2. 以下の値をコピー：
   - **URL**: `https://your-project.supabase.co`
   - **anon public**: `eyJ...` （Anon Key）
   - **service_role**: `eyJ...` （Service Role Key）

---

## 🔐 Step 2: Google OAuth設定

### 2.1 Google Cloud Console設定

1. [Google Cloud Console](https://console.cloud.google.com)にアクセス
2. 新しいプロジェクトを作成：
   - **Project name**: `Tinder Clone MVP`
   - **Location**: 組織なしでOK

3. **APIs & Services** → **Credentials**に移動
4. 「+ CREATE CREDENTIALS」→「OAuth client ID」を選択
5. Application typeで「Web application」を選択
6. OAuth client ID設定：
   - **Name**: `Tinder Clone OAuth`
   - **Authorized JavaScript origins**:
     ```
     http://localhost:3000
     http://localhost:3001
     https://your-project.supabase.co
     ```
   - **Authorized redirect URIs**:
     ```
     http://localhost:3000/auth/callback
     http://localhost:3001/auth/callback
     https://your-project.supabase.co/auth/v1/callback
     ```

7. 「CREATE」をクリック
8. **Client ID**と**Client Secret**をコピー（重要！）

### 2.2 OAuth同意画面設定
1. **APIs & Services** → **OAuth consent screen**に移動
2. **External**を選択（個人開発の場合）
3. アプリ情報を入力：
   - **App name**: `Tinder Clone MVP`
   - **User support email**: あなたのメールアドレス
   - **Developer contact information**: あなたのメールアドレス
4. 「SAVE AND CONTINUE」で各ステップを完了

### 2.3 Google+ API有効化
1. **APIs & Services** → **Library**に移動
2. 「Google+ API」を検索
3. 有効化をクリック

---

## ⚙️ Step 3: Supabase側のGoogle OAuth設定

### 3.1 Authentication Provider設定
1. Supabaseダッシュボードの**Authentication**に移動
2. **Providers**タブを選択
3. **Google**を見つけて「Edit」をクリック
4. 設定を入力：
   - **Enable Google provider**: ONにする
   - **Client ID**: Google Cloud ConsoleでコピーしたClient ID
   - **Client Secret**: Google Cloud ConsoleでコピーしたClient Secret
5. 「Save」をクリック

### 3.2 Authentication Settings確認
1. **Authentication** → **Settings**に移動
2. 以下を確認：
   - **Site URL**: `http://localhost:3000` (開発用)
   - **Redirect URLs**: 
     ```
     http://localhost:3000/**
     http://localhost:3001/**
     ```

---

## 📝 Step 4: 環境変数設定

### 4.1 .env.localファイル更新
取得したSupabase情報を`.env.local`に設定：

```bash
# Supabase Auth設定（実際の値に置き換え）
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4.2 データベースマイグレーション実行

1. Supabase CLIをインストール：
```bash
npm install -g supabase
```

2. プロジェクトにログイン：
```bash
supabase login
```

3. マイグレーション実行（必要に応じて）：
```bash
supabase db push --db-url "your-postgres-connection-string"
```

---

## 🧪 Step 5: 動作確認

### 5.1 開発サーバー起動
```bash
npm run dev
```

### 5.2 Google OAuth テスト
1. http://localhost:3000 にアクセス
2. 「Login」ボタンをクリック
3. 「Googleで続ける」ボタンをクリック
4. Google認証画面で認証
5. 認証成功後、コールバックページ経由でホームに戻ることを確認

### 5.3 Supabaseダッシュボード確認
1. **Authentication** → **Users**でユーザー作成確認
2. **Database** → **profiles**テーブルでプロファイル同期確認

---

## 🚨 トラブルシューティング

### よくあるエラーと解決策

#### 1. 「Invalid redirect URI」エラー
- Google Cloud ConsoleのRedirect URIsに正確なURLが設定されているか確認
- localhost:3001も追加されているか確認

#### 2. 「OAuth provider not configured」エラー
- Supabase DashboardでGoogle Providerが有効化されているか確認
- Client IDとClient Secretが正しく設定されているか確認

#### 3. 「Database connection failed」エラー
- `.env.local`の環境変数が正しく設定されているか確認
- Supabaseプロジェクトが正常に動作しているか確認

#### 4. ユーザー情報が同期されない
- `profiles`テーブルが存在するか確認
- RLSポリシーが適切に設定されているか確認

---

## 🎯 設定完了チェックリスト

- [ ] Supabaseプロジェクト作成完了
- [ ] Google Cloud Console OAuth設定完了
- [ ] Supabase Google Provider設定完了
- [ ] `.env.local`環境変数設定完了
- [ ] 開発サーバーでGoogle OAuth動作確認完了
- [ ] Supabaseダッシュボードでユーザー作成確認完了
- [ ] プロファイルテーブル同期確認完了

**全てのチェックが完了したら、タスク12は完了です！** 🎉

---

## 📚 参考リンク

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)