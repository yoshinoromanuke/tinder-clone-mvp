import { forwardRef, InputHTMLAttributes, useId } from 'react'
import { cn } from '@/lib/utils'

// Inputコンポーネントのprops定義
interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  size?: 'small' | 'default' | 'large'
  countryCode?: string // 電話番号入力用の国番号
}

// Tinder公式デザインに準拠したInputコンポーネント
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    type = 'text', 
    label, 
    error, 
    size = 'default', 
    required, 
    countryCode,
    ...props 
  }, ref) => {
    
    // ユニークなIDを生成（ラベルとの関連付け用）
    const id = useId()
    const inputId = props.id || id

    // サイズごとのスタイル定義（Tinder公式準拠）
    const sizeStyles = {
      small: 'h-10 px-3 text-sm',
      default: 'h-input px-4 py-3 text-base', // h-input = 48px
      large: 'h-12 px-5 text-lg'
    }

    // 基本スタイル（Tinder公式準拠）
    const baseStyles = `
      w-full border rounded-input
      focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
      transition-all duration-200
      placeholder:text-gray-400
    `

    // エラー状態のスタイル
    const errorStyles = error ? 
      'border-red-500 focus:ring-red-500' : 
      'border-gray-300 focus:ring-primary'

    // 無効状態のスタイル
    const disabledStyles = props.disabled ? 
      'bg-gray-50 text-gray-500 cursor-not-allowed' : 
      'bg-white text-gray-900'

    // 全スタイルを結合
    const inputStyles = cn(
      baseStyles,
      sizeStyles[size],
      errorStyles,
      disabledStyles,
      className
    )

    return (
      <div className="w-full">
        {/* ラベル */}
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        {/* 入力フィールド（国番号付きまたは通常） */}
        {countryCode && type === 'tel' ? (
          <div className="relative flex">
            {/* 国番号表示 */}
            <div className="flex items-center px-3 text-gray-500 bg-gray-50 border border-r-0 border-gray-300 rounded-l-input">
              {countryCode}
            </div>
            <input
              id={inputId}
              type={type}
              className={cn(
                inputStyles,
                'rounded-l-none border-l-0'
              )}
              aria-invalid={error ? 'true' : 'false'}
              aria-label={label}
              ref={ref}
              {...props}
            />
          </div>
        ) : (
          <input
            id={inputId}
            type={type}
            className={inputStyles}
            aria-invalid={error ? 'true' : 'false'}
            aria-label={label}
            ref={ref}
            {...props}
          />
        )}

        {/* エラーメッセージ（アクセシビリティ対応） */}
        {error && (
          <p 
            aria-live="polite"
            className="mt-2 text-sm text-red-500"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input