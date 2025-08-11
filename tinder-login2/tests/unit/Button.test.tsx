import { render, screen, fireEvent } from '@testing-library/react'
import Button from '@/components/ui/Button'

describe('Buttonコンポーネント', () => {
  describe('基本機能', () => {
    it('デフォルトのプライマリボタンが表示される', () => {
      render(<Button>テストボタン</Button>)
      
      const button = screen.getByRole('button', { name: 'テストボタン' })
      expect(button).toBeInTheDocument()
      expect(button).toHaveClass('bg-gradient-primary', 'text-white')
    })

    it('クリックイベントが正しく発火する', () => {
      const handleClick = jest.fn()
      render(<Button onClick={handleClick}>クリック</Button>)
      
      const button = screen.getByRole('button', { name: 'クリック' })
      fireEvent.click(button)
      
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('disabled状態が正しく動作する', () => {
      const handleClick = jest.fn()
      render(<Button onClick={handleClick} disabled>無効ボタン</Button>)
      
      const button = screen.getByRole('button', { name: '無効ボタン' })
      expect(button).toBeDisabled()
      
      fireEvent.click(button)
      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  describe('バリアント（variant）', () => {
    it('primaryバリアントが正しく表示される', () => {
      render(<Button variant="primary">プライマリ</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-gradient-primary', 'text-white')
    })

    it('secondaryバリアントが正しく表示される', () => {
      render(<Button variant="secondary">セカンダリ</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-white', 'text-primary', 'border-primary')
    })

    it('outlineバリアントが正しく表示される', () => {
      render(<Button variant="outline">アウトライン</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveClass('bg-transparent', 'text-primary', 'border-primary')
    })
  })

  describe('サイズ（size）', () => {
    it('defaultサイズが正しく表示される', () => {
      render(<Button size="default">デフォルト</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveClass('h-button') // Tailwind設定の56px
    })

    it('largeサイズが正しく表示される', () => {
      render(<Button size="large">ラージ</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveClass('h-14') // 56px
    })

    it('smallサイズが正しく表示される', () => {
      render(<Button size="small">スモール</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveClass('h-10') // 40px
    })
  })

  describe('ローディング状態', () => {
    it('ローディング状態が正しく表示される', () => {
      render(<Button loading>ローディング</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
      expect(screen.getByText('読み込み中...')).toBeInTheDocument()
    })

    it('ローディング時はクリックできない', () => {
      const handleClick = jest.fn()
      render(<Button onClick={handleClick} loading>ローディング</Button>)
      
      const button = screen.getByRole('button')
      fireEvent.click(button)
      
      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  describe('アクセシビリティ', () => {
    it('適切なARIA属性が設定される', () => {
      render(<Button aria-label="送信ボタン">送信</Button>)
      
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-label', '送信ボタン')
    })

    it('フォーカス状態が適切に設定される', () => {
      render(<Button>フォーカステスト</Button>)
      
      const button = screen.getByRole('button')
      button.focus()
      expect(button).toHaveFocus()
    })
  })
})