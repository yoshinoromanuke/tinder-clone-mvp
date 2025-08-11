'use client'

import { Modal } from '@/components/ui'
import { SocialAuthButtons } from '@/components/auth'
import PhoneAuthFormNew from '@/components/auth/PhoneAuthFormNew'
import { useState } from 'react'

// Supabase Auth統合LoginModalのprops定義
interface LoginModalNewProps {
  isOpen: boolean
  onClose: () => void
}

// Supabase Auth統合ログインモーダルコンポーネント
const LoginModalNew: React.FC<LoginModalNewProps> = ({
  isOpen,
  onClose
}) => {
  const [authStep, setAuthStep] = useState<'selection' | 'phone-auth'>('selection')

  // 電話番号認証開始
  const handlePhoneAuthStart = () => {
    setAuthStep('phone-auth')
  }

  // 認証成功時の処理
  const handleAuthSuccess = () => {
    // 認証成功時はモーダルを閉じる
    onClose()
  }

  // 電話番号認証キャンセル
  const handlePhoneAuthCancel = () => {
    setAuthStep('selection')
  }

  // モーダルクローズ時のリセット
  const handleModalClose = () => {
    setAuthStep('selection')
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleModalClose}
      title="Get Started"
      variant="tinder"
      size="default"
    >
      <div className="w-full max-w-sm mx-auto">
        {authStep === 'selection' ? (
          <>
            {/* 電話番号認証ボタン */}
            <button
              onClick={handlePhoneAuthStart}
              className="
                w-full h-14 mb-4 rounded-full bg-primary text-white font-semibold text-base
                hover:bg-primary/90 transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary
              "
            >
              電話番号でログイン
            </button>

            {/* ソーシャルログインボタン */}
            <SocialAuthButtons
              onSuccess={handleAuthSuccess}
              onError={(error) => {
                console.error('ソーシャルログインエラー:', error)
                // エラー表示はSocialAuthButtonsコンポーネント内で処理される
              }}
              showDivider={true}
              className="mb-6"
            />

            {/* 利用規約 */}
            <div className="text-xs text-gray-500 text-center leading-relaxed">
              By tapping Create Account or Sign In, you agree to our{' '}
              <a 
                href="/terms" 
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms
              </a>
              . Learn how we process your data in our{' '}
              <a 
                href="/privacy" 
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>
              {' '}and{' '}
              <a 
                href="/cookies" 
                className="text-primary hover:underline"
                target="_blank" 
                rel="noopener noreferrer"
              >
                Cookies Policy
              </a>
              .
            </div>
          </>
        ) : (
          <>
            {/* 電話番号認証フロー */}
            <PhoneAuthFormNew
              onSuccess={handleAuthSuccess}
              onCancel={handlePhoneAuthCancel}
            />
          </>
        )}
      </div>
    </Modal>
  )
}

export default LoginModalNew