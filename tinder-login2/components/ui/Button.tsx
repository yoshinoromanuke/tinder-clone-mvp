import { forwardRef, ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

// Buttonコンポーネントのprops定義
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'small' | 'default' | 'large'
  loading?: boolean
  children: React.ReactNode
}

// Tinder公式デザインに準拠したButtonコンポーネント
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'default', 
    loading = false, 
    disabled, 
    children, 
    ...props 
  }, ref) => {
    
    // バリアントごとのスタイル定義（Tinder公式準拠）
    const variantStyles = {
      primary: `
        bg-gradient-primary text-white font-semibold
        hover:shadow-2xl hover:shadow-primary/30 hover:scale-105 
        transition-all duration-300 ease-out
        shadow-lg
        focus:ring-2 focus:ring-primary focus:ring-offset-2
        relative overflow-hidden
        before:absolute before:inset-0 before:bg-gradient-to-r before:from-primary-hover before:to-pink-500 
        before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300
      `,
      secondary: `
        bg-white text-primary border-2 border-primary font-semibold
        hover:bg-primary hover:text-white
        transition-all duration-300 ease-out
        focus:ring-2 focus:ring-primary focus:ring-offset-2
      `,
      outline: `
        bg-transparent text-primary border border-primary font-medium
        hover:bg-primary hover:text-white
        transition-all duration-200 ease-out
        focus:ring-2 focus:ring-primary focus:ring-offset-2
      `,
      ghost: `
        bg-transparent text-gray-600 font-medium
        hover:bg-gray-100 hover:text-gray-900
        transition-all duration-200 ease-out
        focus:ring-2 focus:ring-gray-300 focus:ring-offset-2
      `
    }

    // サイズごとのスタイル定義（Tinder公式準拠）
    const sizeStyles = {
      small: 'h-10 px-6 text-sm rounded-full',
      default: 'h-button px-8 py-4 text-base rounded-full', // h-button = 56px
      large: 'h-14 px-10 py-5 text-lg rounded-full'
    }

    // 無効・ローディング状態のスタイル
    const disabledStyles = (disabled || loading) ? 
      'opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-lg' : ''

    // 全スタイルを結合
    const buttonStyles = cn(
      'inline-flex items-center justify-center',
      'font-medium text-center',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'transition-all duration-300 ease-out',
      variantStyles[variant],
      sizeStyles[size],
      disabledStyles,
      className
    )

    return (
      <button
        className={buttonStyles}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        <span className="relative z-10">
          {loading ? (
            <div className="flex items-center space-x-2">
              {/* ローディングスピナー */}
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              <span>読み込み中...</span>
            </div>
          ) : (
            children
          )}
        </span>
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button