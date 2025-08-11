import { render, screen, fireEvent } from '@testing-library/react'
import Input from '@/components/ui/Input'

describe('Inputコンポーネント', () => {
  describe('基本機能', () => {
    it('基本的な入力フィールドが表示される', () => {
      render(<Input placeholder="テスト入力" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('placeholder', 'テスト入力')
    })

    it('値の変更が正しく動作する', () => {
      const handleChange = jest.fn()
      render(<Input onChange={handleChange} />)
      
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: 'テスト値' } })
      
      expect(handleChange).toHaveBeenCalledTimes(1)
    })

    it('disabled状態が正しく動作する', () => {
      render(<Input disabled />)
      
      const input = screen.getByRole('textbox')
      expect(input).toBeDisabled()
    })
  })

  describe('ラベル', () => {
    it('ラベル付きの入力フィールドが表示される', () => {
      render(<Input label="氏名" />)
      
      const label = screen.getByText('氏名')
      const input = screen.getByRole('textbox')
      
      expect(label).toBeInTheDocument()
      expect(input).toBeInTheDocument()
      
      // ラベルとinputが正しく関連付けられているかチェック
      const labelFor = label.getAttribute('for')
      const inputId = input.getAttribute('id')
      expect(labelFor).toBe(inputId)
    })

    it('必須マークが表示される', () => {
      render(<Input label="メールアドレス" required />)
      
      expect(screen.getByText('メールアドレス')).toBeInTheDocument()
      expect(screen.getByText('*')).toBeInTheDocument()
    })
  })

  describe('入力タイプ', () => {
    it('email タイプが正しく設定される', () => {
      render(<Input type="email" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('type', 'email')
    })

    it('password タイプが正しく設定される', () => {
      render(<Input type="password" data-testid="password-input" />)
      
      const input = screen.getByTestId('password-input')
      expect(input).toHaveAttribute('type', 'password')
    })

    it('tel タイプが正しく設定される', () => {
      render(<Input type="tel" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('type', 'tel')
    })
  })

  describe('エラー状態', () => {
    it('エラーメッセージが表示される', () => {
      render(<Input error="このフィールドは必須です" />)
      
      const input = screen.getByRole('textbox')
      const errorMessage = screen.getByText('このフィールドは必須です')
      
      expect(input).toHaveClass('border-red-500')
      expect(errorMessage).toBeInTheDocument()
      expect(errorMessage).toHaveClass('text-red-500')
    })

    it('エラー時のaria-invalid属性が設定される', () => {
      render(<Input error="エラーです" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('aria-invalid', 'true')
    })
  })

  describe('サイズ', () => {
    it('defaultサイズが正しく表示される', () => {
      render(<Input size="default" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toHaveClass('h-input') // h-input = 48px
    })

    it('largeサイズが正しく表示される', () => {
      render(<Input size="large" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toHaveClass('h-12') // 48px
    })

    it('smallサイズが正しく表示される', () => {
      render(<Input size="small" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toHaveClass('h-10') // 40px
    })
  })

  describe('アクセシビリティ', () => {
    it('適切なaria属性が設定される', () => {
      render(<Input label="検索" placeholder="検索キーワードを入力" />)
      
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('aria-label')
    })

    it('フォーカス状態が適切に設定される', () => {
      render(<Input />)
      
      const input = screen.getByRole('textbox')
      input.focus()
      expect(input).toHaveFocus()
      expect(input).toHaveClass('focus:ring-primary')
    })
  })

  describe('電話番号入力（Tinder仕様）', () => {
    it('国際電話番号フォーマットが動作する', () => {
      const handleChange = jest.fn()
      render(<Input type="tel" countryCode="+81" onChange={handleChange} />)
      
      const input = screen.getByRole('textbox')
      const countryDisplay = screen.getByText('+81')
      
      expect(countryDisplay).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'tel')
      
      fireEvent.change(input, { target: { value: '90-1234-5678' } })
      expect(handleChange).toHaveBeenCalled()
    })
  })
})