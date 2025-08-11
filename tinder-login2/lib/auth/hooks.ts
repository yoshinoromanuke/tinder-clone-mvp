'use client'

import { useState, useEffect } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabaseAuth } from './supabase-auth'

/**
 * Supabase認証状態を管理するカスタムHook
 * セッション管理、ローディング状態、認証メソッドを提供
 */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 初期セッション取得
    const getInitialSession = async () => {
      try {
        const { session: initialSession, user: initialUser } = await supabaseAuth.getSession()
        setSession(initialSession)
        setUser(initialUser)
      } catch (error) {
        console.error('初期セッション取得エラー:', error)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // 認証状態の変更を監視
    const { data: { subscription } } = supabaseAuth.onAuthStateChange(
      async (event, session) => {
        console.log('認証状態変更:', event, session?.user?.id)
        
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)

        // ログイン・ログアウトイベントを記録
        if (event === 'SIGNED_IN' || event === 'SIGNED_UP') {
          await supabaseAuth.logUserEvent('login', {
            provider: session?.user?.app_metadata?.provider,
            is_new_user: event === 'SIGNED_UP',
          })
        } else if (event === 'SIGNED_OUT') {
          await supabaseAuth.logUserEvent('logout')
        }
      }
    )

    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  /**
   * Googleログイン
   */
  const signInWithGoogle = async () => {
    try {
      setLoading(true)
      await supabaseAuth.logUserEvent('login_attempt', { provider: 'google' })
      const data = await supabaseAuth.signInWithGoogle()
      return { success: true, data }
    } catch (error) {
      await supabaseAuth.logUserEvent('login_error', { 
        provider: 'google',
        error: error instanceof Error ? error.message : 'Unknown error'
      })
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Googleログインに失敗しました'
      }
    } finally {
      setLoading(false)
    }
  }

  /**
   * 電話番号でOTP送信
   */
  const signInWithPhone = async (phone: string) => {
    try {
      setLoading(true)
      await supabaseAuth.logUserEvent('phone_verification_attempt', { phone })
      const data = await supabaseAuth.signInWithPhone(phone)
      await supabaseAuth.logUserEvent('phone_verification_sent', { phone })
      return { success: true, data }
    } catch (error) {
      await supabaseAuth.logUserEvent('phone_verification_error', {
        phone,
        error: error instanceof Error ? error.message : 'Unknown error'
      })
      return {
        success: false,
        error: error instanceof Error ? error.message : 'SMS送信に失敗しました'
      }
    } finally {
      setLoading(false)
    }
  }

  /**
   * OTPコード検証
   */
  const verifyOtp = async (phone: string, token: string) => {
    try {
      setLoading(true)
      const data = await supabaseAuth.verifyOtp(phone, token)
      await supabaseAuth.logUserEvent('phone_verification_success', { phone })
      return { success: true, data }
    } catch (error) {
      await supabaseAuth.logUserEvent('phone_verification_failure', {
        phone,
        error: error instanceof Error ? error.message : 'Unknown error'
      })
      return {
        success: false,
        error: error instanceof Error ? error.message : '認証コードが正しくありません'
      }
    } finally {
      setLoading(false)
    }
  }

  /**
   * メールアドレスでOTP送信
   */
  const signInWithEmail = async (email: string) => {
    try {
      setLoading(true)
      await supabaseAuth.logUserEvent('email_verification_attempt', { email })
      const data = await supabaseAuth.signInWithEmail(email)
      await supabaseAuth.logUserEvent('email_verification_sent', { email })
      return { success: true, data }
    } catch (error) {
      await supabaseAuth.logUserEvent('email_verification_error', {
        email,
        error: error instanceof Error ? error.message : 'Unknown error'
      })
      return {
        success: false,
        error: error instanceof Error ? error.message : 'メール送信に失敗しました'
      }
    } finally {
      setLoading(false)
    }
  }

  /**
   * ログアウト
   */
  const signOut = async () => {
    try {
      setLoading(true)
      await supabaseAuth.signOut()
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'ログアウトに失敗しました'
      }
    } finally {
      setLoading(false)
    }
  }

  return {
    // 認証状態
    user,
    session,
    isAuthenticated: !!user,
    isLoading: loading,
    
    // 認証メソッド
    signInWithGoogle,
    signInWithPhone,
    signInWithEmail,
    verifyOtp,
    signOut,
  }
}

/**
 * 認証が必要なページ用のHook
 * 未認証時の自動リダイレクト処理等に使用
 */
export function useRequireAuth() {
  const auth = useAuth()

  return {
    ...auth,
    requireAuth: !auth.isLoading && !auth.isAuthenticated,
  }
}

/**
 * 電話番号認証フロー専用Hook
 * OTP送信からコード検証までの状態管理
 */
export function usePhoneAuth() {
  const [step, setStep] = useState<'phone' | 'verification' | 'success'>('phone')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const { signInWithPhone, verifyOtp } = useAuth()

  /**
   * 電話番号でOTP送信
   */
  const sendOtp = async (phone: string) => {
    setIsLoading(true)
    setError('')
    
    const result = await signInWithPhone(phone)
    
    if (result.success) {
      setPhoneNumber(phone)
      setStep('verification')
    } else {
      setError(result.error || 'SMS送信に失敗しました')
    }
    
    setIsLoading(false)
    return result
  }

  /**
   * 認証コードを検証
   */
  const confirmOtp = async (token: string) => {
    setIsLoading(true)
    setError('')
    
    const result = await verifyOtp(phoneNumber, token)
    
    if (result.success) {
      setStep('success')
    } else {
      setError(result.error || '認証に失敗しました')
    }
    
    setIsLoading(false)
    return result
  }

  /**
   * フローをリセット
   */
  const resetFlow = () => {
    setStep('phone')
    setPhoneNumber('')
    setError('')
    setIsLoading(false)
  }

  return {
    // フロー状態
    step,
    phoneNumber,
    isLoading,
    error,
    
    // アクション
    sendOtp,
    confirmOtp,
    resetFlow,
    setError,
  }
}