'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui'
import { CheckCircle, ArrowLeft } from 'lucide-react'
import { usePhoneAuth } from '@/lib/auth/hooks'

// PhoneAuthFormコンポーネントのprops定義（Supabase Auth対応）
interface PhoneAuthFormNewProps {
  onSuccess?: () => void // 認証成功時のコールバック
  onCancel?: () => void // キャンセル時のコールバック
  className?: string
}

// 国際電話番号バリデーション関数（改善版）
const validatePhoneNumber = (phone: string): { isValid: boolean; errorMessage?: string; countryCode?: string } => {
  const cleaned = phone.replace(/[-\s()]/g, '')
  
  // 国際形式（+から始まる）の場合
  if (cleaned.startsWith('+')) {
    // 最小11桁、最大15桁の国際番号
    if (!/^\+[1-9]\d{9,14}$/.test(cleaned)) {
      return { isValid: false, errorMessage: '正しい国際電話番号を入力してください（例：+81 90-1234-5678）' }
    }
    
    // 日本の番号の場合は詳細検証
    if (cleaned.startsWith('+81')) {
      const japaneseNumber = cleaned.substring(3)
      if (!/^(90|80|70)\d{8}$/.test(japaneseNumber)) {
        return { isValid: false, errorMessage: '正しい日本の携帯電話番号を入力してください' }
      }
    }
    
    return { isValid: true, countryCode: cleaned.match(/^\+(\d{1,3})/)?.[1] }
  }
  
  // 日本の国内形式の場合
  if (/^[\d-]+$/.test(phone)) {
    if (phone.includes('-')) {
      const hyphenPattern = /^(090|080|070)-\d{4}-\d{4}$/
      if (!hyphenPattern.test(phone)) {
        return { isValid: false, errorMessage: '正しい電話番号を入力してください（例：090-1234-5678）' }
      }
    } else {
      const mobilePattern = /^(090|080|070)\d{8}$/
      if (!mobilePattern.test(cleaned)) {
        return { isValid: false, errorMessage: '正しい電話番号を入力してください（例：09012345678）' }
      }
    }
    return { isValid: true, countryCode: '81' }
  }
  
  return { isValid: false, errorMessage: '正しい電話番号を入力してください' }
}

// 電話番号を国際形式に変換（改善版）
const formatToInternational = (phone: string): string => {
  const cleaned = phone.replace(/[-\s()]/g, '')
  
  // 既に国際形式の場合はそのまま返す
  if (cleaned.startsWith('+')) {
    return cleaned
  }
  
  // 日本の国内番号の場合
  if (cleaned.startsWith('0')) {
    return `+81${cleaned.substring(1)}`
  }
  
  // その他の場合は日本番号として処理
  return `+81${cleaned}`
}

// 電話番号をマスク表示する関数
const maskPhoneNumber = (phone: string): string => {
  if (!phone) return ''
  
  const cleaned = phone.replace(/^\+81/, '').replace(/-/g, '')
  if (cleaned.length >= 4) {
    const lastFour = cleaned.slice(-4)
    return `****${lastFour}`
  }
  return phone
}

// Supabase Auth統合PhoneAuthFormコンポーネント
const PhoneAuthFormNew: React.FC<PhoneAuthFormNewProps> = ({
  onSuccess,
  onCancel,
  className = ''
}) => {
  // フロー管理
  const {
    step,
    phoneNumber,
    isLoading,
    error,
    sendOtp,
    confirmOtp,
    resetFlow,
    setError
  } = usePhoneAuth()

  // ローカル状態
  const [localPhoneNumber, setLocalPhoneNumber] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [otpValues, setOtpValues] = useState(Array(6).fill(''))
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([])

  // 電話番号送信ハンドラー（改善版）
  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!localPhoneNumber.trim()) {
      setPhoneError('電話番号を入力してください')
      return
    }
    
    // 新しいバリデーション関数を使用
    const validation = validatePhoneNumber(localPhoneNumber)
    if (!validation.isValid) {
      setPhoneError(validation.errorMessage || '正しい電話番号を入力してください')
      return
    }
    
    setPhoneError('')
    
    // 国際形式に変換してOTP送信
    const internationalPhone = formatToInternational(localPhoneNumber)
    const result = await sendOtp(internationalPhone)
    
    if (!result.success) {
      // より詳細なエラーメッセージ
      let errorMessage = result.error || 'SMS送信に失敗しました'
      
      // Supabase固有のエラーの場合は分かりやすいメッセージに変換
      if (result.error?.includes('Phone provider not enabled')) {
        errorMessage = 'SMS認証が設定されていません。管理者にお問い合わせください。'
      } else if (result.error?.includes('Invalid phone number')) {
        errorMessage = '電話番号の形式が正しくありません。国際形式（+81）で入力してください。'
      } else if (result.error?.includes('Rate limit exceeded')) {
        errorMessage = 'SMS送信回数の上限に達しました。しばらく待ってからお試しください。'
      }
      
      setPhoneError(errorMessage)
    }
  }

  // OTP入力ハンドラー
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return // 数字以外は無視
    
    const newOtpValues = [...otpValues]
    newOtpValues[index] = value.slice(-1) // 最後の1文字のみ保持
    setOtpValues(newOtpValues)
    
    // 自動フォーカス移動
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus()
    }
    
    // 6桁すべて入力された場合、自動検証
    if (newOtpValues.every(v => v !== '') && newOtpValues.join('').length === 6) {
      handleOtpSubmit(newOtpValues.join(''))
    }
  }

  // OTP検証ハンドラー
  const handleOtpSubmit = async (otpCode?: string) => {
    const code = otpCode || otpValues.join('')
    
    if (code.length !== 6) {
      setError('6桁の認証コードを入力してください')
      return
    }
    
    const result = await confirmOtp(code)
    
    if (result.success) {
      onSuccess?.()
    }
  }

  // バックスペースハンドラー
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus()
    }
  }

  // リセット処理
  const handleReset = () => {
    resetFlow()
    setLocalPhoneNumber('')
    setPhoneError('')
    setOtpValues(Array(6).fill(''))
  }

  // 電話番号入力変更ハンドラー
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalPhoneNumber(e.target.value)
    if (phoneError) {
      setPhoneError('')
    }
  }

  // ステップ別レンダリング
  return (
    <div className={`w-full max-w-sm mx-auto ${className}`}>
      {/* ステップ1: 電話番号入力 */}
      {step === 'phone' && (
        <form onSubmit={handlePhoneSubmit} className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              電話番号
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                +81
              </div>
              <input
                id="phone"
                type="tel"
                value={localPhoneNumber}
                onChange={handlePhoneChange}
                placeholder="90-1234-5678 または +81 90-1234-5678"
                className={`
                  w-full pl-12 pr-4 py-3 border rounded-full text-base
                  focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                  ${phoneError ? 'border-red-500' : 'border-gray-300'}
                `}
                disabled={isLoading}
              />
            </div>
            {phoneError && (
              <p className="text-red-500 text-sm mt-1">{phoneError}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="default"
            loading={isLoading}
            className="w-full"
            disabled={!localPhoneNumber.trim()}
          >
            認証コードを送信
          </Button>

          {onCancel && (
            <Button
              type="button"
              variant="secondary"
              size="default"
              onClick={onCancel}
              className="w-full"
            >
              キャンセル
            </Button>
          )}
        </form>
      )}

      {/* ステップ2: OTP検証 */}
      {step === 'verification' && (
        <div className="space-y-6">
          {/* 戻るボタン */}
          <button
            onClick={handleReset}
            className="flex items-center text-primary hover:text-primary/80 transition-colors"
            disabled={isLoading}
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            戻る
          </button>

          {/* 説明文 */}
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">認証コードを入力</h3>
            <p className="text-gray-600 text-sm">
              {maskPhoneNumber(phoneNumber)}に送信された6桁のコードを入力してください
            </p>
          </div>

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
                className={`
                  w-12 h-12 text-center text-lg font-bold border-2 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
                  ${value ? 'border-primary' : 'border-gray-300'}
                  disabled:bg-gray-100 disabled:cursor-not-allowed
                `}
                disabled={isLoading}
              />
            ))}
          </div>

          {/* エラー表示 */}
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* 再送信ボタン */}
          <div className="text-center">
            <button
              onClick={() => sendOtp(phoneNumber)}
              className="text-primary hover:text-primary/80 text-sm underline"
              disabled={isLoading}
            >
              認証コードを再送信
            </button>
          </div>
        </div>
      )}

      {/* ステップ3: 認証成功 */}
      {step === 'success' && (
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-green-800">認証完了！</h3>
          <p className="text-green-600">電話番号の認証が完了しました</p>
        </div>
      )}
    </div>
  )
}

export default PhoneAuthFormNew