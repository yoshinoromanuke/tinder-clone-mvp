'use client'

import { useState } from 'react'
import { Button, Input, Modal } from '@/components/ui'
import { PhoneAuthForm, SocialAuthButtons, type SocialProvider } from '@/components/auth'

// ログインモーダルのprops定義
interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onPhoneSubmit: (phone: string) => void
  onSocialLogin: (provider: SocialProvider) => void
}

// 日本の携帯電話番号バリデーション関数
const validateJapaneseMobile = (phone: string): boolean => {
  // 数字以外（ハイフン以外）が含まれている場合は無効
  if (!/^[\d-]+$/.test(phone)) {
    return false
  }
  
  // ハイフン区切りの場合は正しい形式かチェック
  if (phone.includes('-')) {
    // 090-1234-5678 または 080-1234-5678 または 070-1234-5678 の形式
    const hyphenPattern = /^(090|080|070)-\d{4}-\d{4}$/
    if (!hyphenPattern.test(phone)) {
      return false
    }
  }
  
  // ハイフンを削除して数字のみに
  const cleaned = phone.replace(/-/g, '')
  
  // 日本の携帯電話番号パターン（090, 080, 070で始まる11桁）
  const mobilePattern = /^(090|080|070)\d{8}$/
  
  return mobilePattern.test(cleaned)
}

// Tinder公式デザインに準拠したLoginModalコンポーネント
const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onPhoneSubmit,
  onSocialLogin
}) => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [authStep, setAuthStep] = useState<'selection' | 'phone-auth'>('selection')
  const [phoneAuthStep, setPhoneAuthStep] = useState<'phone-input' | 'verification-code' | 'success'>('phone-input')

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // バリデーション
    if (!phoneNumber.trim()) {
      setPhoneError('電話番号を入力してください')
      return
    }
    
    if (!validateJapaneseMobile(phoneNumber)) {
      setPhoneError('正しい電話番号を入力してください')
      return
    }
    
    // エラーをクリア
    setPhoneError('')
    setIsLoading(true)
    
    try {
      // 国際番号形式で送信
      const internationalPhone = `+81${phoneNumber.replace(/^0/, '').replace(/-/g, '')}`
      setAuthStep('phone-auth')
      setPhoneAuthStep('phone-input')
      await onPhoneSubmit(internationalPhone)
    } catch (error) {
      setPhoneError('認証コードの送信に失敗しました')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value)
    // 入力中はエラーをクリア
    if (phoneError) {
      setPhoneError('')
    }
  }

  const handleSocialLogin = async (provider: SocialProvider) => {
    setIsLoading(true)
    try {
      await onSocialLogin(provider)
    } catch (error) {
      console.error(`${provider} login failed:`, error)
    } finally {
      setIsLoading(false)
    }
  }

  // PhoneAuthFormのハンドラー
  const handlePhoneAuthSubmit = (phone: string) => {
    setPhoneNumber(phone.replace(/^\+81/, '0').replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3'))
    setPhoneAuthStep('verification-code')
    onPhoneSubmit(phone)
  }

  const handleCodeAuthSubmit = (code: string) => {
    // 実際のコード検証ロジックをここに実装
    // 今は成功として扱う
    setPhoneAuthStep('success')
  }

  const handleAuthBack = () => {
    if (phoneAuthStep === 'verification-code') {
      setPhoneAuthStep('phone-input')
    } else {
      setAuthStep('selection')
      setPhoneAuthStep('phone-input')
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Get Started"
      variant="tinder"
      size="default"
    >
      <div className="w-full max-w-sm mx-auto">
        {authStep === 'selection' ? (
          <>
            {/* 電話番号入力フォーム */}
            <form onSubmit={handlePhoneSubmit} className="mb-6">
              <div className="mb-4">
                <Input
                  type="tel"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  placeholder="090-1234-5678"
                  countryCode="+81"
                  error={phoneError}
                  aria-label="電話番号を入力"
                  disabled={isLoading}
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="default"
                loading={isLoading}
                className="w-full mb-6"
                disabled={!phoneNumber.trim()}
              >
                電話番号でログイン
              </Button>
            </form>

            {/* ソーシャルログインボタン */}
            <SocialAuthButtons
              onSuccess={() => {
                // ログイン成功時の処理
                onClose()
              }}
              onError={(error) => {
                // エラー時の処理
                console.error('ソーシャルログインエラー:', error)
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
          <PhoneAuthForm
            step={phoneAuthStep}
            onPhoneSubmit={handlePhoneAuthSubmit}
            onCodeSubmit={handleCodeAuthSubmit}
            onBack={handleAuthBack}
            phoneNumber={phoneNumber.startsWith('+81') ? phoneNumber : `+81${phoneNumber.replace(/^0/, '').replace(/-/g, '')}`}
            isLoading={isLoading}
            error={phoneError}
          />
        )}
      </div>
    </Modal>
  )
}

export default LoginModal