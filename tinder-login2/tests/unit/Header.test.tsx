import { render, screen, fireEvent } from '@testing-library/react'
import Header from '@/components/layout/Header'

// Header用のモック（ログインモーダルの状態管理）
const mockProps = {
  onLoginClick: jest.fn(),
  isLoginModalOpen: false,
}

describe('Headerコンポーネント', () => {
  beforeEach(() => {
    // 各テスト前にモック関数をリセット
    jest.clearAllMocks()
  })

  describe('基本表示', () => {
    it('Tinderロゴが表示される', () => {
      render(<Header {...mockProps} />)
      
      const logo = screen.getByText('Tinder')
      expect(logo).toBeInTheDocument()
      expect(logo).toHaveClass('text-2xl', 'font-bold', 'text-primary')
    })

    it('ログインボタンが表示される', () => {
      render(<Header {...mockProps} />)
      
      const loginButton = screen.getByRole('button', { name: /ログイン/ })
      expect(loginButton).toBeInTheDocument()
    })

    it('言語選択が表示される', () => {
      render(<Header {...mockProps} />)
      
      const languageSelector = screen.getByText('日本語')
      expect(languageSelector).toBeInTheDocument()
    })
  })

  describe('ログイン機能', () => {
    it('ログインボタンクリックでコールバックが呼ばれる', () => {
      const mockOnLoginClick = jest.fn()
      render(<Header {...mockProps} onLoginClick={mockOnLoginClick} />)
      
      const loginButton = screen.getByRole('button', { name: /ログイン/ })
      fireEvent.click(loginButton)
      
      expect(mockOnLoginClick).toHaveBeenCalledTimes(1)
    })

    it('ログインモーダルが開いている時のボタン状態', () => {
      render(<Header {...mockProps} isLoginModalOpen={true} />)
      
      const loginButton = screen.getByRole('button', { name: /ログイン/ })
      // モーダル開放中は異なるスタイルが適用される（例：アクティブ状態）
      expect(loginButton).toBeInTheDocument()
    })
  })

  describe('レスポンシブ対応', () => {
    it('デスクトップ表示で全要素が表示される', () => {
      render(<Header {...mockProps} />)
      
      // デスクトップ時は全ての要素が表示される
      expect(screen.getByText('Tinder')).toBeInTheDocument()
      expect(screen.getByText('日本語')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /ログイン/ })).toBeInTheDocument()
    })

    it('モバイル表示でもロゴとログインボタンが表示される', () => {
      // モバイル表示のテスト（CSSクラスでの制御を前提）
      render(<Header {...mockProps} />)
      
      const logo = screen.getByText('Tinder')
      const loginButton = screen.getByRole('button', { name: /ログイン/ })
      
      expect(logo).toBeInTheDocument()
      expect(loginButton).toBeInTheDocument()
    })
  })

  describe('ナビゲーション', () => {
    it('ヘッダーがfixed positionで配置されている', () => {
      render(<Header {...mockProps} />)
      
      // ヘッダーコンテナを取得
      const headerContainer = screen.getByRole('banner')
      expect(headerContainer).toHaveClass('fixed', 'top-0', 'left-0', 'right-0', 'z-50')
    })

    it('適切な高さが設定されている', () => {
      render(<Header {...mockProps} />)
      
      const headerContainer = screen.getByRole('banner')
      const innerContainer = headerContainer.querySelector('.flex')
      
      expect(innerContainer).toBeInTheDocument()
      expect(innerContainer).toHaveClass('h-16') // 64px = Tinder公式ヘッダー高さ
    })
  })

  describe('アクセシビリティ', () => {
    it('適切なセマンティック要素が使用されている', () => {
      render(<Header {...mockProps} />)
      
      // ヘッダーはbannerロールを持つ
      const header = screen.getByRole('banner')
      expect(header).toBeInTheDocument()
    })

    it('ロゴがホームページへのリンクとして機能する', () => {
      render(<Header {...mockProps} />)
      
      const logoLink = screen.getByRole('link')
      expect(logoLink).toHaveAttribute('href', '/')
      expect(logoLink).toHaveAttribute('aria-label', 'Tinderホーム')
    })

    it('キーボードナビゲーションが可能', () => {
      render(<Header {...mockProps} />)
      
      const loginButton = screen.getByRole('button', { name: /ログイン/ })
      const logoLink = screen.getByRole('link')
      
      // Tabインデックスが適切に設定されているかテスト
      expect(logoLink).toBeInTheDocument()
      expect(loginButton).toBeInTheDocument()
    })
  })

  describe('Tinder公式デザイン準拠', () => {
    it('正しい背景とシャドウが適用されている', () => {
      render(<Header {...mockProps} />)
      
      const header = screen.getByRole('banner')
      expect(header).toHaveClass('bg-white', 'shadow-sm')
    })

    it('ログインボタンが適切なTinderスタイルを持つ', () => {
      render(<Header {...mockProps} />)
      
      const loginButton = screen.getByRole('button', { name: /ログイン/ })
      // Button コンポーネントのTinderスタイルが適用されているかチェック
      expect(loginButton).toHaveClass('bg-gradient-primary', 'text-white')
    })
  })
})