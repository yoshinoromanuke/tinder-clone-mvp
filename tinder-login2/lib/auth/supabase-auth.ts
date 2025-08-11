'use client'

import { createClient } from '@/lib/supabase/client'
import type { User, Session, AuthError } from '@supabase/supabase-js'

/**
 * Supabase Auth統合クライアント
 * 認証状態管理、ログイン、ログアウト等の機能を提供
 */
export class SupabaseAuthManager {
  private supabase = createClient()

  /**
   * Googleログイン
   * Supabase AuthのOAuth機能を使用
   */
  async signInWithGoogle() {
    try {
      // 環境変数チェック
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        throw new Error('Supabase環境変数が設定されていません。setup-guide-supabase-oauth.mdを参照してください。')
      }

      const { data, error } = await this.supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
            // ユーザー情報の取得範囲を指定
            scope: 'openid email profile'
          },
        },
      })
      
      if (error) {
        console.error('Google認証エラー:', error)
        
        // エラータイプ別の詳細メッセージ
        let userMessage = 'Google認証に失敗しました'
        
        if (error.message.includes('OAuth provider not configured')) {
          userMessage = 'Google認証が設定されていません。管理者にお問い合わせください。'
        } else if (error.message.includes('Invalid redirect URI')) {
          userMessage = '認証設定に問題があります。管理者にお問い合わせください。'
        } else if (error.message.includes('access_denied')) {
          userMessage = '認証がキャンセルされました。'
        }
        
        const enhancedError = new Error(userMessage)
        ;(enhancedError as any).originalError = error
        throw enhancedError
      }
      
      // イベントログ記録
      await this.logUserEvent('google_oauth_initiated')
      
      return data
    } catch (error) {
      // 予期しないエラーの処理
      if (!(error instanceof Error)) {
        const unknownError = new Error('予期しないエラーが発生しました')
        ;(unknownError as any).originalError = error
        throw unknownError
      }
      throw error
    }
  }

  /**
   * 電話番号でOTP送信
   * Supabase内蔵のSMS機能使用（Twilioプラグイン不要）
   */
  async signInWithPhone(phone: string) {
    const { data, error } = await this.supabase.auth.signInWithOtp({
      phone,
      options: {
        // OTPの有効期限（デフォルト: 60秒）
        shouldCreateUser: true,
        data: {
          // ユーザーメタデータとしてプロファイル情報を設定
          phone_verified: false,
        },
      },
    })
    
    if (error) {
      console.error('電話番号認証エラー:', error)
      throw error
    }
    
    return data
  }

  /**
   * OTPコードを検証
   */
  async verifyOtp(phone: string, token: string) {
    const { data, error } = await this.supabase.auth.verifyOtp({
      phone,
      token,
      type: 'sms',
    })
    
    if (error) {
      console.error('OTP検証エラー:', error)
      throw error
    }
    
    // 認証成功時にプロファイル更新
    if (data.user) {
      await this.updateUserProfile(data.user, {
        phone_verified: true,
        last_login: new Date().toISOString(),
      })
    }
    
    return data
  }

  /**
   * メールアドレスでOTP送信
   * 将来的な拡張用（電話番号の代替手段）
   */
  async signInWithEmail(email: string) {
    const { data, error } = await this.supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    
    if (error) {
      console.error('メール認証エラー:', error)
      throw error
    }
    
    return data
  }

  /**
   * ログアウト
   */
  async signOut() {
    const { error } = await this.supabase.auth.signOut()
    
    if (error) {
      console.error('ログアウトエラー:', error)
      throw error
    }
  }

  /**
   * 現在のセッション取得
   */
  async getSession(): Promise<{ session: Session | null; user: User | null }> {
    const { data: { session }, error } = await this.supabase.auth.getSession()
    
    if (error) {
      console.error('セッション取得エラー:', error)
      return { session: null, user: null }
    }
    
    return {
      session,
      user: session?.user || null,
    }
  }

  /**
   * 認証状態の変更を監視
   */
  onAuthStateChange(callback: (event: string, session: Session | null) => void) {
    return this.supabase.auth.onAuthStateChange(callback)
  }

  /**
   * ユーザープロファイルの更新
   * profiles テーブルに情報を同期
   */
  private async updateUserProfile(user: User, metadata: Record<string, any>) {
    try {
      const { error } = await this.supabase
        .from('profiles')
        .upsert({
          id: user.id,
          email: user.email,
          phone: user.phone,
          full_name: user.user_metadata?.full_name || user.user_metadata?.name,
          avatar_url: user.user_metadata?.avatar_url,
          auth_provider: this.getAuthProvider(user),
          updated_at: new Date().toISOString(),
          ...metadata,
        }, {
          onConflict: 'id'
        })

      if (error) {
        console.error('プロファイル更新エラー:', error)
      }
    } catch (error) {
      console.error('プロファイル処理エラー:', error)
    }
  }

  /**
   * ユーザーの認証プロバイダーを特定
   */
  private getAuthProvider(user: User): 'google' | 'phone' | 'email' {
    if (user.app_metadata?.provider === 'google') {
      return 'google'
    } else if (user.phone) {
      return 'phone'
    } else {
      return 'email'
    }
  }

  /**
   * ユーザーイベントログを記録
   */
  async logUserEvent(eventType: string, eventData: Record<string, any> = {}) {
    try {
      const { session } = await this.getSession()
      
      await this.supabase
        .from('user_events')
        .insert({
          user_id: session?.user?.id || null,
          event_type: eventType,
          event_data: eventData,
          page_url: typeof window !== 'undefined' ? window.location.href : null,
          referrer: typeof document !== 'undefined' ? document.referrer : null,
          created_at: new Date().toISOString(),
        })
    } catch (error) {
      console.error('イベントログエラー:', error)
    }
  }
}

// シングルトンインスタンス
export const supabaseAuth = new SupabaseAuthManager()