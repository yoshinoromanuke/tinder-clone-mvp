# 📱 Supabase SMS/OTP認証設定ガイド

このガイドでは、TinderクローンプロジェクトでSupabase Auth OTP（SMS認証）を有効化する手順を説明します。

## 📋 前提条件
- Supabaseプロジェクトが作成済み
- Supabase Dashboardにアクセス可能

---

## 🏗 Step 1: Supabase Dashboard SMS設定

### 1.1 Authentication設定画面へアクセス
1. [Supabase Dashboard](https://app.supabase.com)にログイン
2. 対象プロジェクトを選択
3. 左サイドバーから**Authentication**をクリック
4. **Settings**タブを選択

### 1.2 Phone Auth有効化
1. **Auth Providers**セクションまでスクロール
2. **Phone**を見つけて「Enable」を有効にする
3. 設定オプション：
   - **Enable phone signup**: ONにする
   - **Enable phone confirmations**: ONにする
   - **Phone OTP length**: 6 (デフォルト)
   - **Phone OTP validity**: 60 seconds (デフォルト)

---

## 📞 Step 2: SMS Provider設定

### 開発環境用: Built-in SMS Provider（推奨）

Supabaseの無料プランでは、**開発・テスト用のBuilt-in SMS Provider**が利用可能です：

1. **SMS Provider**セクションで「Built-in」を選択
2. 設定内容：
   - **Provider**: Built-in (Supabase managed)
   - **Daily SMS limit**: 30/day (Free tier)
   - **Rate limit**: 3 SMS/minute per phone number

**重要な制約:**
- ✅ 開発・テスト目的に最適
- ✅ 設定が簡単（API Key不要）
- ❌ 本番利用には不向き
- ❌ 送信元番号のカスタマイズ不可

### 本番環境用: Twilio SMS Provider（オプション）

本番運用時はTwilio連携が推奨されます：

1. **SMS Provider**で「Twilio」を選択
2. Twilio設定：
   - **Account SID**: Twilioアカウントから取得
   - **Auth Token**: Twilioアカウントから取得
   - **Messaging Service SID**: Twilioで作成したサービスID

---

## 🧪 Step 3: 動作確認

### 3.1 開発サーバーで確認
```bash
npm run dev
```

### 3.2 SMS認証フローテスト
1. http://localhost:3000 にアクセス
2. 「Login」ボタンをクリック
3. 電話番号入力フィールドに日本の携帯番号を入力
   - 例: `090-1234-5678`
4. 「認証コードを送信」をクリック
5. SMS受信を確認（Built-in Providerの場合は実際のSMS送信）

### 3.3 AuthDebugPanelでの確認
1. 右下の🔐アイコンをクリック
2. Phone認証の状態を確認
3. エラーがある場合はエラーメッセージを確認

---

## 🚨 トラブルシューティング

### よくあるエラーと解決策

#### 1. "SMS provider not configured"
- Supabase DashboardでPhone Auth設定が有効化されていない
- **解決**: Authentication > Settings > Phone Auth を有効化

#### 2. "Phone number not allowed"
- 国際電話番号フォーマットの問題
- **解決**: `+81` プレフィックスが自動追加されているか確認

#### 3. "Rate limit exceeded"
- SMS送信頻度制限に達している
- **解決**: 1分間に3回まで、1日30回までの制限を確認

#### 4. "Invalid phone number format"
- 電話番号バリデーションエラー
- **解決**: 日本の携帯番号形式（090/080/070）を確認

#### 5. 実際のSMSが届かない
- Built-in Providerは実SMS送信を行います
- キャリアのSMSブロック設定を確認
- 国際SMS受信設定を確認

---

## 📊 Step 4: Supabase Database確認

### 4.1 認証データの確認
SMS認証成功後、以下のテーブルにデータが記録されます：

1. **auth.users**テーブル:
   - ユーザーID、電話番号、認証状態
   - 作成日時、最終ログイン日時

2. **public.profiles**テーブル:
   - ユーザープロファイル情報
   - 電話番号検証ステータス

3. **public.user_events**テーブル（独自実装）:
   - 認証イベントログ
   - phone_verification_attempt, phone_verification_success等

### 4.2 Database確認手順
1. Supabase Dashboard > **Database** > **Tables**
2. 各テーブルでレコード作成を確認
3. SQL Editorでクエリ実行も可能

---

## 🎯 設定完了チェックリスト

- [ ] Supabase Authentication > Phone Auth有効化
- [ ] SMS Provider設定完了（Built-in推奨）
- [ ] 開発サーバーでSMS送信テスト完了
- [ ] 6桁OTPコード検証テスト完了
- [ ] AuthDebugPanelで認証状態確認完了
- [ ] Supabase DatabaseでUTF→データ作成確認完了
- [ ] エラーハンドリング動作確認完了

---

## 🔄 Built-in SMS Provider の制約と対策

### 開発時の制約
- **送信制限**: 1日30回、1分間に3回
- **実SMS送信**: テスト用の電話番号でも実際にSMSが送信される
- **送信元**: Supabaseの共用番号から送信

### 開発効率化のための対策
1. **テスト用電話番号の用意**: 開発専用の携帯番号推奨
2. **コード検証の効率化**: 6桁入力で自動検証
3. **デバッグ情報活用**: AuthDebugPanelでリアルタイム状態確認

---

## 📚 参考リンク

- [Supabase Auth - Phone Login](https://supabase.com/docs/guides/auth/phone-login)
- [Supabase Auth - SMS OTP](https://supabase.com/docs/guides/auth/auth-sms)
- [Twilio SMS Provider Setup](https://supabase.com/docs/guides/auth/auth-sms#provider-configuration)

**設定完了後は、電話番号認証フローが完全に動作します！** 📱✨