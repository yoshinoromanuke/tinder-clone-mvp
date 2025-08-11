'use client'

import { useState, useRef, useEffect } from 'react'
import { Button, Input } from '@/components/ui'
import { CheckCircle, ArrowLeft } from 'lucide-react'

// PhoneAuthFormコンポーネントのprops定義（design.mdの仕様に準拠）
interface PhoneAuthFormProps {
  step: 'phone-input' | 'verification-code' | 'success'
  onPhoneSubmit: (phone: string) => void
  onCodeSubmit: (code: string) => void
  onBack?: () => void
  phoneNumber?: string
  isLoading?: boolean
  error?: string
}

// 日本の携帯電話番号バリデーション関数（LoginModalと同じロジック）
const validateJapaneseMobile = (phone: string): boolean => {
  if (!/^[\d-]+$/.test(phone)) {
    return false
  }
  
  if (phone.includes('-')) {
    const hyphenPattern = /^(090|080|070)-\d{4}-\d{4}$/
    if (!hyphenPattern.test(phone)) {
      return false
    }
  }
  
  const cleaned = phone.replace(/-/g, '')
  const mobilePattern = /^(090|080|070)\d{8}$/
  
  return mobilePattern.test(cleaned)
}

// 電話番号をマスク表示する関数
const maskPhoneNumber = (phone: string): string => {
  if (!phone) return ''
  
  // +819012345678 → ****5678
  const cleaned = phone.replace(/^\+81/, '').replace(/-/g, '')
  if (cleaned.length >= 4) {
    const lastFour = cleaned.slice(-4)
    return `****${lastFour}`
  }
  return phone
}

// Tinder公式デザインに準拠したPhoneAuthFormコンポーネント
const PhoneAuthForm: React.FC<PhoneAuthFormProps> = ({
  step,
  onPhoneSubmit,
  onCodeSubmit,
  onBack,
  phoneNumber = '',
  isLoading = false,
  error = ''
}) => {
  // 電話番号入力用の状態
  const [inputPhone, setInputPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  
  // 認証コード入力用の状態
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', ''])
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([])

  // 電話番号フォーム送信処理
  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!inputPhone.trim()) {
      setPhoneError('電話番号を入力してください')
      return
    }
    
    if (!validateJapaneseMobile(inputPhone)) {
      setPhoneError('正しい電話番号を入力してください')
      return
    }
    
    setPhoneError('')
    const internationalPhone = `+81${inputPhone.replace(/^0/, '').replace(/-/g, '')}`
    onPhoneSubmit(internationalPhone)
  }

  // 電話番号入力変更処理
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputPhone(e.target.value)
    if (phoneError) {
      setPhoneError('')
    }
  }

  // OTP入力変更処理
  const handleOtpChange = (index: number, value: string) => {
    // 数字のみ許可
    if (value && !/^\d$/.test(value)) return
    
    const newValues = [...otpValues]
    newValues[index] = value
    setOtpValues(newValues)
    
    // 次のフィールドに自動フォーカス
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus()
    }
  }

  // OTPキーダウン処理（Backspace対応）
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus()
    }
  }

  // OTP認証コード送信処理
  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const code = otpValues.join('')
    onCodeSubmit(code)
  }

  // 再送信処理
  const handleResend = () => {
    if (phoneNumber) {
      onPhoneSubmit(phoneNumber)
    }
  }

  // OTPフィールドの値をチェック
  const isOtpComplete = otpValues.every(value => value.length === 1)

  // ステップ別のレンダリング
  switch (step) {
    case 'phone-input':
      return (
        <div className="w-full max-w-sm mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              電話番号を入力してください
            </h2>
            <p className="text-gray-600">
              SMS認証コードを送信します
            </p>
          </div>

          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <Input
              type="tel"
              value={inputPhone}
              onChange={handlePhoneChange}
              placeholder="090-1234-5678"
              countryCode="+81"
              error={phoneError || error}
              aria-label="電話番号を入力"
              disabled={isLoading}
            />

            <Button
              type="submit"
              variant="primary"
              size="default"
              loading={isLoading}
              className="w-full"
              disabled={!inputPhone.trim() || isLoading}
            >
              SMS認証コードを送信
            </Button>
          </form>
        </div>
      )

    case 'verification-code':
      return (
        <div className="w-full max-w-sm mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              認証コードを入力
            </h2>
            <p className="text-gray-600 mb-1">
              {maskPhoneNumber(phoneNumber)}に認証コードを送信しました
            </p>
            <p className="text-sm text-gray-500">
              6桁の認証コードを入力してください
            </p>
          </div>

          <form onSubmit={handleCodeSubmit} className="space-y-6">
            {/* OTP入力フィールド */}
            <div className="flex justify-center gap-3">
              {otpValues.map((value, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    otpInputRefs.current[index] = el
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={value}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="w-12 h-12 text-center text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white disabled:bg-gray-50"
                  aria-label={`認証コード ${index + 1}桁目`}
                  disabled={isLoading}
                />
              ))}
            </div>

            {/* エラーメッセージ */}
            {error && (
              <div aria-live="polite" className="text-center">
                <p className="text-sm text-red-500">{error}</p>
              </div>
            )}

            {/* 認証ボタン */}
            <Button
              type="submit"
              variant="primary"
              size="default"
              loading={isLoading}
              className="w-full"
              disabled={!isOtpComplete || isLoading}
            >
              認証する
            </Button>

            {/* 戻るボタンと再送信 */}
            <div className="space-y-3">
              <Button
                type="button"
                variant="outline"
                size="default"
                onClick={onBack}
                className="w-full flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                <ArrowLeft className="w-4 h-4" />
                戻る
              </Button>

              <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">
                  認証コードが届かない場合
                </p>
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-sm text-primary hover:text-primary-hover underline"
                  disabled={isLoading}
                >
                  再送信
                </button>
              </div>
            </div>
          </form>
        </div>
      )

    case 'success':
      return (
        <div className="w-full max-w-sm mx-auto text-center">
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              認証が完了しました！
            </h2>
            <p className="text-gray-600">
              アカウントが正常に作成されました。<br />
              Tinderへようこそ！
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-green-700">
              認証済みの電話番号: {maskPhoneNumber(phoneNumber)}
            </p>
          </div>
        </div>
      )

    default:
      return null
  }
}

export default PhoneAuthForm