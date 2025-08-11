import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils'

// Modalコンポーネントのprops定義
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: 'small' | 'default' | 'large'
  variant?: 'default' | 'tinder'
  children: React.ReactNode
  disableOverlayClick?: boolean
  disableEscapeKey?: boolean
}

// Tinder公式デザインに準拠したModalコンポーネント
const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  size = 'default',
  variant = 'default',
  children,
  disableOverlayClick = false,
  disableEscapeKey = false,
}) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const titleId = `modal-title-${Math.random().toString(36).substr(2, 9)}`

  // Escキーでモーダルを閉じる
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !disableEscapeKey) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey)
      // ボディのスクロールを無効化
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose, disableEscapeKey])

  // モーダルが開いた時にフォーカスを設定
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus()
    }
  }, [isOpen])

  // オーバーレイクリックでモーダルを閉じる
  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !disableOverlayClick) {
      onClose()
    }
  }

  // サイズごとのスタイル定義
  const sizeStyles = {
    small: 'max-w-sm',
    default: 'max-w-md',
    large: 'max-w-2xl'
  }

  // バリアントごとのスタイル定義（Tinder仕様）
  const variantStyles = {
    default: 'rounded-lg',
    tinder: 'rounded-card' // Tinder公式の角丸（16px）
  }

  // モーダルの基本スタイル
  const modalStyles = cn(
    'relative bg-white shadow-2xl mx-4 w-full',
    'transform transition-all duration-300',
    'max-h-[90vh] overflow-hidden',
    sizeStyles[size],
    variantStyles[variant]
  )

  // タイトルスタイル（Tinder仕様対応）
  const titleStyles = cn(
    'text-xl font-semibold mb-4',
    variant === 'tinder' ? 'text-center text-2xl' : 'text-left'
  )

  if (!isOpen) return null

  const modalContent = (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-testid="modal-overlay"
      onClick={handleOverlayClick}
    >
      {/* オーバーレイ背景 */}
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300" />
      
      {/* モーダル本体 */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={modalStyles}
        tabIndex={-1}
      >
        {/* ヘッダー */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          {title && (
            <h2 id={titleId} className={titleStyles}>
              {title}
            </h2>
          )}
          
          {/* 閉じるボタン */}
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            aria-label="閉じる"
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          </button>
        </div>

        {/* コンテンツ */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {children}
        </div>
      </div>
    </div>
  )

  // React Portal を使ってbody直下にレンダリング
  return createPortal(modalContent, document.body)
}

export default Modal