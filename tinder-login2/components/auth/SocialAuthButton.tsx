'use client'

import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth/hooks'
import { useState } from 'react'

// ソーシャルログインプロバイダーの型定義（NextAuth.js対応）
export type SocialProvider = 'google' // 現在はGoogleのみサポート

// SocialAuthButtonのprops定義
interface SocialAuthButtonProps {
  provider: SocialProvider // ソーシャルログインプロバイダー
  onSuccess?: () => void // ログイン成功時のコールバック
  onError?: (error: string) => void // ログイン失敗時のコールバック
  className?: string // 追加のCSSクラス
}

// プロバイダーごとの設定（NextAuth.js対応）
const providerConfig = {
  google: {
    text: 'Googleで続ける',
    bgColor: 'bg-white',
    hoverColor: 'hover:border-gray-400 hover:shadow-md',
    textColor: 'text-gray-700',
    borderColor: 'border-2 border-gray-300',
    // Google SVGアイコン（マルチカラー）
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
    )
  }
}

// Supabase Auth統合ソーシャルログインボタンコンポーネント
const SocialAuthButton: React.FC<SocialAuthButtonProps> = ({
  provider,
  onSuccess,
  onError,
  className
}) => {
  const [isLoading, setIsLoading] = useState(false)
  const { signInWithGoogle } = useAuth()
  const config = providerConfig[provider]

  // ログインボタンクリックハンドラー
  const handleClick = async () => {
    if (isLoading) return
    
    setIsLoading(true)
    
    try {
      let result
      
      // プロバイダーごとの認証処理
      switch (provider) {
        case 'google':
          result = await signInWithGoogle()
          break
        default:
          throw new Error(`サポートされていないプロバイダー: ${provider}`)
      }
      
      if (result.success) {
        onSuccess?.()
      } else {
        onError?.(result.error || 'ログインに失敗しました')
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'ログインに失敗しました'
      onError?.(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      className={cn(
        // 基本レイアウト
        'w-full h-14 rounded-full',
        'flex items-center justify-center gap-3',
        'font-semibold text-base',
        'transition-all duration-300 ease-out',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
        // プロバイダー固有のスタイル
        config.bgColor,
        config.textColor,
        config.borderColor,
        config.hoverColor,
        // ホバー効果
        'hover:scale-105 hover:shadow-lg',
        // ローディング状態の視覚的フィードバック
        isLoading && 'animate-pulse',
        className
      )}
      onClick={handleClick}
      disabled={isLoading}
      aria-label={`${config.text.toLowerCase()}${isLoading ? ' - 処理中' : ''}`}
    >
      {/* ローディングスピナーまたはプロバイダーアイコン */}
      <span className="flex-shrink-0">
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          config.icon
        )}
      </span>
      {/* ボタンテキスト */}
      <span className="whitespace-nowrap">
        {isLoading ? '処理中...' : config.text}
      </span>
    </button>
  )
}

export default SocialAuthButton