import Link from 'next/link'
import { Button } from '@/components/ui'

// Headerコンポーネントのprops定義
interface HeaderProps {
  onLoginClick: () => void
  isLoginModalOpen: boolean
}

// Tinder公式デザインに準拠したHeaderコンポーネント
const Header: React.FC<HeaderProps> = ({ 
  onLoginClick, 
  isLoginModalOpen 
}) => {
  return (
    <header 
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* ロゴ */}
          <Link 
            href="/"
            aria-label="Tinderホーム"
            className="flex items-center"
          >
            <div className="text-2xl font-bold text-primary">
              Tinder
            </div>
          </Link>

          {/* ナビゲーション要素 */}
          <div className="flex items-center space-x-4">
            {/* 言語選択 */}
            <div className="text-sm text-gray-600 hidden sm:block">
              日本語
            </div>

            {/* ログインボタン */}
            <Button
              variant="primary"
              size="small"
              onClick={onLoginClick}
              className="px-6 py-2 text-base"
            >
              ログイン
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header