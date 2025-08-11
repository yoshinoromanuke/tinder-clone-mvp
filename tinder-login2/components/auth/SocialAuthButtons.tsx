'use client'

import SocialAuthButton, { SocialProvider } from './SocialAuthButton'

// SocialAuthButtonsのprops定義（NextAuth.js対応）
interface SocialAuthButtonsProps {
  onSuccess?: () => void // ログイン成功時のコールバック
  onError?: (error: string) => void // ログイン失敗時のコールバック
  showDivider?: boolean // OR区切り線を表示するか
  className?: string // 追加のCSSクラス
}

// NextAuth.js統合済みソーシャルログインボタン群コンポーネント
const SocialAuthButtons: React.FC<SocialAuthButtonsProps> = ({
  onSuccess,
  onError,
  showDivider = true,
  className
}) => {
  return (
    <div className={className}>
      {/* OR区切り線（オプション） */}
      {showDivider && (
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">OR</span>
          </div>
        </div>
      )}

      {/* ソーシャルログインボタン群（NextAuth.js対応） */}
      <div className="space-y-3">
        {/* Google ログインボタン（現在サポートしている唯一のプロバイダー） */}
        <SocialAuthButton
          provider="google"
          onSuccess={onSuccess}
          onError={onError}
        />
      </div>
    </div>
  )
}

export default SocialAuthButtons