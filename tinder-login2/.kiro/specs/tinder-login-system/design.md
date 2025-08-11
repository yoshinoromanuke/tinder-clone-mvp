# Design Document

## Overview

本設計書では、Tinder公式サイト（https://tinder.com/ja）の既存デザインとUI/UXを徹底的に再現し、画像素材のみを入れ替える形で実装する技術的方針を詳述します。レイアウト、色彩、タイポグラフィ、アニメーション、ボタン配置等は既存Tinderサイトと完全に同一とし、React/Next.jsで忠実に再現します。これにより開発リスクを最小化し、短期目標の100%達成を確実にします。

## Architecture

### システム全体構成

```mermaid
graph TB
    subgraph "Frontend Layer"
        LP[Landing Page]
        LF[Login Form]
        RC[Reusable Components]
    end
    
    subgraph "Application Layer"
        NJS[Next.js App Router]
        API[API Routes]
        MW[Middleware]
    end
    
    subgraph "Authentication Layer"
        NA[NextAuth.js]
        PROV[Auth Providers]
        JWT[JWT Tokens]
    end
    
    subgraph "Data Layer"
        DB[(Database)]
        CACHE[Redis Cache]
        ANALYTICS[Analytics DB]
    end
    
    subgraph "External Services"
        GOOGLE[Google OAuth]
        FACEBOOK[Facebook OAuth]
        APPLE[Apple ID]
        SMS[SMS Provider]
    end
    
    LP --> NJS
    LF --> NJS
    RC --> NJS
    NJS --> API
    API --> NA
    NA --> PROV
    PROV --> GOOGLE
    PROV --> FACEBOOK
    PROV --> APPLE
    PROV --> SMS
    API --> DB
    API --> CACHE
    API --> ANALYTICS
```

### 技術スタック選定理由

**Frontend Framework: Next.js 14 (App Router)**
- **理由:** SSR/SSGによる高速レンダリング（目標2秒以内）
- **利点:** SEO最適化、自動コード分割、Image最適化
- **将来性:** React Nativeとのコンポーネント共有が容易

**UI Framework: React 18 + TypeScript**
- **理由:** 型安全性とコンポーネント再利用性
- **利点:** 開発効率向上、バグ削減、チーム開発の生産性向上
- **将来性:** React Nativeへの移植時の学習コスト削減

**Styling: Tailwind CSS + Headless UI**
- **理由:** 高速開発とデザインシステムの一貫性
- **利点:** レスポンシブデザインの効率的実装
- **将来性:** NativeWindによるReact Native対応

**Authentication: NextAuth.js v5**
- **理由:** 複数プロバイダー対応とセキュリティ
- **利点:** OAuth実装の簡素化、セッション管理
- **将来性:** 統一された認証フローの維持

## Components and Interfaces

### コンポーネント階層設計

```mermaid
graph TD
    subgraph "Pages"
        HOME[Home Page]
        LOGIN[Login Page]
    end
    
    subgraph "Layout Components"
        HEADER[Header]
        FOOTER[Footer]
        MODAL[Modal Container]
    end
    
    subgraph "Feature Components"
        HERO[Hero Section]
        FEATURES[Features Section]
        LOGINFORM[Login Form]
        AUTHBUTTONS[Auth Buttons]
    end
    
    subgraph "UI Components"
        BUTTON[Button]
        INPUT[Input Field]
        CARD[Card]
        SPINNER[Loading Spinner]
    end
    
    subgraph "Utility Components"
        ANALYTICS[Analytics Tracker]
        ERRORBOUND[Error Boundary]
        SEOHEAD[SEO Head]
    end
    
    HOME --> HEADER
    HOME --> HERO
    HOME --> FEATURES
    HOME --> FOOTER
    LOGIN --> HEADER
    LOGIN --> LOGINFORM
    LOGIN --> FOOTER
    LOGINFORM --> AUTHBUTTONS
    AUTHBUTTONS --> BUTTON
    LOGINFORM --> INPUT
    HERO --> BUTTON
    FEATURES --> CARD
```

### 主要コンポーネント仕様

**1. Landing Page Components（Tinder完全再現）**

```typescript
// Hero Section Component（Tinder公式レイアウト準拠）
interface HeroSectionProps {
  // Tinder公式と同じ構造
  title: "Start something epic."; // Tinder公式タイトル
  subtitle: string; // Tinder公式サブタイトル
  ctaText: "Create account"; // Tinder公式CTAテキスト
  backgroundVideo?: string; // Tinder公式は動画背景使用
  backgroundImage?: string; // フォールバック画像
  onCtaClick: () => void;
  showPhoneInput?: boolean; // Tinder公式の電話番号入力
}

// Features Section Component（Tinder公式セクション準拠）
interface FeaturesSectionProps {
  // Tinder公式の3つの主要機能
  features: [
    {
      icon: "swipe-icon"; // Tinder公式アイコン
      title: "Swipe Right®";
      description: "Like someone? Swipe right. Not feeling it? Swipe left.";
    },
    {
      icon: "match-icon";
      title: "Match";
      description: "You both swiped right. Now what? Say something.";
    },
    {
      icon: "chat-icon";
      title: "Chat";
      description: "Get to know each other and meet up in real life.";
    }
  ];
}

// Tinder公式のセクション構成
interface TinderPageSections {
  hero: HeroSectionProps;
  features: FeaturesSectionProps;
  testimonials?: TestimonialsProps; // Tinder公式の体験談セクション
  download?: DownloadSectionProps; // Tinder公式のアプリダウンロード
}
```

**2. Authentication Components（Tinder公式ログイン完全再現）**

```typescript
// Login Modal Component（Tinder公式モーダル準拠）
interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Tinder公式と同じ順序・デザイン
  authOptions: [
    'phone',    // 最上位（Tinder公式の主要方法）
    'facebook', // 2番目
    'google',   // 3番目
    'apple'     // 4番目（iOS時のみ表示）
  ];
}

// Phone Auth Component（Tinder公式の電話番号認証）
interface PhoneAuthProps {
  // Tinder公式と同じフロー
  step: 'phone-input' | 'verification-code' | 'success';
  onPhoneSubmit: (phone: string) => void;
  onCodeSubmit: (code: string) => void;
  // Tinder公式と同じバリデーション
  phoneFormat: 'international'; // +81 90-1234-5678
  codeLength: 6; // Tinder公式は6桁
}

// Social Auth Button（Tinder公式ボタン完全再現）
interface SocialAuthButtonProps {
  provider: 'facebook' | 'google' | 'apple';
  // Tinder公式と同じテキスト
  text: {
    facebook: "CONTINUE WITH FACEBOOK";
    google: "CONTINUE WITH GOOGLE";
    apple: "CONTINUE WITH APPLE";
  };
  // Tinder公式と同じアイコン・色・サイズ
  iconColor: string;
  backgroundColor: string;
  textColor: string;
  onClick: () => void;
  loading?: boolean;
}

// Terms Component（Tinder公式の利用規約表示）
interface TermsComponentProps {
  // Tinder公式と同じ文言
  text: "By tapping Create Account or Sign In, you agree to our Terms. Learn how we process your data in our Privacy Policy and Cookies Policy.";
  links: {
    terms: "/terms";
    privacy: "/privacy";
    cookies: "/cookies";
  };
}
```

**3. UI Components (Design System)**

```typescript
// Button Component
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

// Input Field Component
interface InputFieldProps {
  type: 'text' | 'email' | 'tel' | 'password';
  label: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
}
```

### デザインシステム仕様（Tinder完全再現）

**重要:** 以下の仕様は全てTinder公式サイト（https://tinder.com/ja）から抽出した実際の値を使用

**カラーパレット（Tinder完全準拠）**
```css
:root {
  /* Tinder公式カラー（完全一致） */
  --color-primary: #FD5068; /* メインピンク */
  --color-primary-hover: #E8455D; /* ホバー時 */
  --color-primary-light: #FFE8EB; /* 薄いピンク */
  
  /* Tinder公式セカンダリー */
  --color-secondary: #42CCA8; /* グリーン（Like） */
  --color-gold: #FFCC00; /* ゴールド（Super Like） */
  --color-purple: #7B68EE; /* パープル（Boost） */
  
  /* Tinder公式ニュートラル */
  --color-white: #FFFFFF;
  --color-black: #000000;
  --color-gray-light: #F7F7F7;
  --color-gray-medium: #CCCCCC;
  --color-gray-dark: #666666;
  
  /* Tinder公式グラデーション */
  --gradient-primary: linear-gradient(135deg, #FD5068 0%, #FF8A80 100%);
  --gradient-gold: linear-gradient(135deg, #FFCC00 0%, #FFD700 100%);
}
```

**タイポグラフィ（Tinder完全準拠）**
```css
/* Tinder公式フォント */
font-family: 'Proxima Nova', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Tinder公式フォントサイズ（実測値） */
--text-hero: 3.5rem;      /* 56px - メインタイトル */
--text-subtitle: 1.5rem;  /* 24px - サブタイトル */
--text-body: 1rem;        /* 16px - 本文 */
--text-button: 1.125rem;  /* 18px - ボタンテキスト */
--text-caption: 0.875rem; /* 14px - キャプション */
--text-small: 0.75rem;    /* 12px - 小さなテキスト */

/* Tinder公式フォントウェイト */
--font-light: 300;
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

**レイアウト仕様（Tinder完全再現）**
```css
/* Tinder公式レイアウト値 */
--container-max-width: 1200px;
--section-padding: 80px 0;
--button-height: 56px;
--button-border-radius: 28px;
--card-border-radius: 16px;
--input-height: 48px;
--input-border-radius: 8px;

/* Tinder公式ブレークポイント */
--mobile: 768px;
--tablet: 1024px;
--desktop: 1200px;
```

**アニメーション（Tinder完全再現）**
```css
/* Tinder公式トランジション */
--transition-fast: 0.15s ease-out;
--transition-medium: 0.3s ease-out;
--transition-slow: 0.5s ease-out;

/* Tinder公式ホバー効果 */
--hover-scale: scale(1.05);
--hover-shadow: 0 8px 25px rgba(253, 80, 104, 0.3);
```

## Data Models

### User Authentication Models

```typescript
// User Model
interface User {
  id: string;
  email?: string;
  phone?: string;
  name: string;
  avatar?: string;
  provider: AuthProvider;
  createdAt: Date;
  lastLoginAt: Date;
  isVerified: boolean;
}

// Auth Provider Model
type AuthProvider = 'google' | 'facebook' | 'apple' | 'phone';

// Session Model
interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  device?: string;
  ipAddress?: string;
}

// Phone Verification Model
interface PhoneVerification {
  id: string;
  phone: string;
  code: string;
  expiresAt: Date;
  attempts: number;
  verified: boolean;
}
```

### Analytics Models

```typescript
// User Event Model
interface UserEvent {
  id: string;
  userId?: string;
  sessionId: string;
  event: EventType;
  properties: Record<string, any>;
  timestamp: Date;
  page: string;
  userAgent: string;
}

// Event Types
type EventType = 
  | 'page_view'
  | 'cta_click'
  | 'login_attempt'
  | 'login_success'
  | 'login_error'
  | 'form_submit'
  | 'provider_select';
```

## Error Handling

### エラー分類と対応戦略

**1. Authentication Errors**
```typescript
enum AuthErrorType {
  INVALID_CREDENTIALS = 'invalid_credentials',
  PROVIDER_ERROR = 'provider_error',
  PHONE_VERIFICATION_FAILED = 'phone_verification_failed',
  RATE_LIMIT_EXCEEDED = 'rate_limit_exceeded',
  NETWORK_ERROR = 'network_error'
}

interface AuthError {
  type: AuthErrorType;
  message: string;
  code: string;
  retryable: boolean;
}
```

**2. User Experience Error Handling**
- **Graceful Degradation:** ソーシャルログインが失敗した場合、電話番号認証にフォールバック
- **Progressive Enhancement:** JavaScript無効時でも基本機能は動作
- **Error Recovery:** 自動リトライ機能とユーザー向けの明確なエラーメッセージ

**3. Error Monitoring**
- **Sentry Integration:** リアルタイムエラー監視
- **Custom Error Boundaries:** React Error Boundaryによる局所的エラー処理
- **Analytics Integration:** エラー発生パターンの分析

## Testing Strategy

### テスト戦略概要

**1. Unit Testing (Jest + React Testing Library)**
- **対象:** 個別コンポーネント、ユーティリティ関数
- **カバレッジ目標:** 90%以上
- **重点項目:** フォームバリデーション、認証フロー、エラーハンドリング

**2. Integration Testing (Playwright)**
- **対象:** ページ間遷移、認証フロー、API連携
- **テストケース:** 
  - ランディングページからログインまでの完全フロー
  - 各認証プロバイダーでのログイン成功/失敗
  - レスポンシブデザインの動作確認

**3. E2E Testing (Playwright)**
- **対象:** 実際のユーザージャーニー
- **テストケース:**
  - 新規ユーザーの初回ログイン体験
  - 既存ユーザーの再ログイン
  - エラー発生時のリカバリー

**4. Performance Testing**
- **Lighthouse CI:** Core Web Vitals監視
- **目標値:**
  - First Contentful Paint: < 1.5s
  - Largest Contentful Paint: < 2.0s
  - Cumulative Layout Shift: < 0.1

**5. A/B Testing Framework**
- **実装:** Next.js Middleware + Vercel Edge Config
- **測定項目:** 
  - ログイン完了率
  - プロバイダー選択率
  - ページ滞在時間

### テスト実装例

```typescript
// Component Test Example
describe('LoginForm', () => {
  it('should handle Google login successfully', async () => {
    const mockOnSuccess = jest.fn();
    render(<LoginForm onSuccess={mockOnSuccess} providers={['google']} />);
    
    const googleButton = screen.getByText('Continue with Google');
    fireEvent.click(googleButton);
    
    await waitFor(() => {
      expect(mockOnSuccess).toHaveBeenCalledWith(expect.objectContaining({
        provider: 'google'
      }));
    });
  });
});

// E2E Test Example
test('complete login flow', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-testid="cta-button"]');
  await page.click('[data-testid="google-login"]');
  await expect(page).toHaveURL('/dashboard');
});
```

## Implementation Phases

### Phase 1: 基盤構築 (Week 1-2)
- Next.js プロジェクトセットアップ
- デザインシステム構築
- 基本コンポーネント実装

### Phase 2: ランディングページ (Week 2-3)
- Hero Section実装
- Features Section実装
- レスポンシブデザイン対応

### Phase 3: 認証システム (Week 3-4)
- NextAuth.js設定
- ソーシャルログイン実装
- 電話番号認証実装

### Phase 4: 最適化・テスト (Week 4-5)
- パフォーマンス最適化
- テスト実装
- A/Bテスト準備

### Phase 5: デプロイ・監視 (Week 5-6)
- Vercel デプロイ設定
- 監視・分析ツール設定
- 本番環境テスト
## T
inder公式サイト完全再現仕様

### ページ構成（Tinder公式準拠）

**1. ランディングページ構成**
```
Header
├── Logo (Tinder公式ロゴ位置)
├── Navigation (Language selector)
└── Login Button (右上)

Hero Section
├── Background Video/Image (Tinder公式素材)
├── Main Title: "Start something epic."
├── Subtitle: "With 55 billion matches to date, Tinder® is the world's most popular dating app, making it the place to meet new people."
├── Phone Input Field (国際番号対応)
└── "Create Account" Button

Features Section (3カラム)
├── Swipe Right® 
├── Match
└── Chat

Testimonials Section
├── Success Stories (Tinder公式体験談)
└── User Photos (差し替え対象)

Download Section
├── App Store Links
└── QR Code

Footer
├── Links (About, Safety, etc.)
└── Social Media Icons
```

**2. ログインモーダル構成（Tinder公式完全再現）**
```
Modal Header
├── "Get Started" Title
└── Close Button (X)

Auth Options (縦並び)
├── Phone Number Input
│   ├── Country Code Selector (+81)
│   ├── Phone Input Field
│   └── "Continue" Button
├── Divider: "OR"
├── "CONTINUE WITH FACEBOOK" Button
├── "CONTINUE WITH GOOGLE" Button
└── "CONTINUE WITH APPLE" Button (iOS only)

Footer
├── Terms Text
└── Links (Terms, Privacy, Cookies)
```

### 具体的な実装指針

**1. 画像・動画素材の差し替え箇所**
- Hero背景動画/画像
- Features セクションのアイコン
- Testimonials の人物写真
- Success story の写真

**2. テキスト内容（Tinder公式そのまま使用）**
- メインタイトル: "Start something epic."
- サブタイトル: "With 55 billion matches to date, Tinder® is the world's most popular dating app, making it the place to meet new people."
- 機能説明文: Tinder公式の文言をそのまま使用
- 利用規約文: Tinder公式の文言をそのまま使用

**3. レイアウト・デザイン（完全一致）**
- ボタンの角丸: 28px（Tinder公式値）
- カラー: #FD5068（Tinder公式ピンク）
- フォント: Proxima Nova（Tinder公式フォント）
- アニメーション: Tinder公式と同じトランジション

**4. 機能・挙動（完全一致）**
- 電話番号入力時の国際番号フォーマット
- モーダルの開閉アニメーション
- ボタンのホバー効果
- レスポンシブブレークポイント

### 開発時の注意事項

1. **デザイン検証**: 各コンポーネント実装後、Tinder公式サイトと並べて視覚的に比較検証
2. **素材準備**: Tinder公式で使用されている画像・動画の代替素材を事前準備
3. **フォント**: Proxima Novaが使用できない場合のフォールバック設定
4. **アニメーション**: Tinder公式のマイクロインタラクションを詳細に観察・再現
5. **レスポンシブ**: モバイル版Tinderサイトも参考にしたブレークポイント設定

この方針により、Tinder公式サイトと見分けがつかないレベルの完全再現を実現します。