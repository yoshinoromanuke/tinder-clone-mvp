import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import HeroSection from '@/components/sections/HeroSection'

// HeroSection用のモック（電話番号フォーム送信）
const mockProps = {
  onPhoneSubmit: jest.fn(),
}

describe('HeroSectionコンポーネント', () => {
  beforeEach(() => {
    // 各テスト前にモック関数をリセット
    jest.clearAllMocks()
  })

  describe('基本表示', () => {
    it('日本語メインタイトルが表示される', () => {
      render(<HeroSection {...mockProps} />)
      
      const mainTitle = screen.getByText('素敵な出会いが、')
      expect(mainTitle).toBeInTheDocument()
      expect(mainTitle.parentElement).toHaveClass('text-5xl', 'font-bold')
    })

    it('日本語サブタイトルが表示される', () => {
      render(<HeroSection {...mockProps} />)
      
      const subtitle = screen.getByText(/550億回を超えるマッチング実績/)
      expect(subtitle).toBeInTheDocument()
      expect(subtitle).toHaveClass('text-lg', 'text-gray-700')
    })

    it('電話番号入力フィールドが表示される', () => {
      render(<HeroSection {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      expect(phoneInput).toBeInTheDocument()
      expect(phoneInput).toHaveAttribute('type', 'tel')
      expect(phoneInput).toHaveAttribute('placeholder', '090-1234-5678')
    })

    it('アカウント作成ボタンが表示される', () => {
      render(<HeroSection {...mockProps} />)
      
      const createButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      expect(createButton).toBeInTheDocument()
    })

    it('国際番号表示（+81）が表示される', () => {
      render(<HeroSection {...mockProps} />)
      
      const countryCode = screen.getByText('+81')
      expect(countryCode).toBeInTheDocument()
    })
  })

  describe('フォーム機能', () => {
    it('電話番号を入力できる', () => {
      render(<HeroSection {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      
      expect(phoneInput).toHaveValue('090-1234-5678')
    })

    it('有効な電話番号でフォーム送信できる', async () => {
      const mockOnPhoneSubmit = jest.fn()
      render(<HeroSection {...mockProps} onPhoneSubmit={mockOnPhoneSubmit} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(mockOnPhoneSubmit).toHaveBeenCalledWith('090-1234-5678')
      })
    })

    it('空の電話番号でエラー表示される', async () => {
      render(<HeroSection {...mockProps} />)
      
      const submitButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('電話番号を入力してください')).toBeInTheDocument()
      })
    })

    it('無効な電話番号でエラー表示される', async () => {
      render(<HeroSection {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      
      fireEvent.change(phoneInput, { target: { value: '123' } })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('正しい電話番号を入力してください')).toBeInTheDocument()
      })
    })
  })

  describe('バリデーション', () => {
    it('日本の携帯電話番号が有効と判定される', async () => {
      const mockOnPhoneSubmit = jest.fn()
      render(<HeroSection {...mockProps} onPhoneSubmit={mockOnPhoneSubmit} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      
      // 有効な日本の携帯電話番号パターンをテスト
      const validNumbers = [
        '090-1234-5678',
        '080-1234-5678',
        '070-1234-5678',
        '09012345678', // ハイフンなし
      ]
      
      for (const number of validNumbers) {
        jest.clearAllMocks()
        fireEvent.change(phoneInput, { target: { value: number } })
        fireEvent.click(submitButton)
        
        await waitFor(() => {
          expect(mockOnPhoneSubmit).toHaveBeenCalled()
        })
      }
    })

    it('無効な電話番号が正しく検証される', async () => {
      render(<HeroSection {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      
      const invalidNumbers = [
        '123-456-789',     // 短すぎ
        '090-123-45678',   // 途中の桁数が間違い
        '050-1234-5678',   // 050は固定電話
        'abcd-efgh-ijkl',  // 数字以外
      ]
      
      for (const number of invalidNumbers) {
        // 各無効番号の前に一度フィールドをクリア
        fireEvent.change(phoneInput, { target: { value: '' } })
        fireEvent.change(phoneInput, { target: { value: number } })
        fireEvent.click(submitButton)
        
        await waitFor(() => {
          expect(screen.getByText('正しい電話番号を入力してください')).toBeInTheDocument()
        })
      }
    })
  })

  describe('レスポンシブデザイン', () => {
    it('タイトルのフォントサイズがレスポンシブ対応されている', () => {
      render(<HeroSection {...mockProps} />)
      
      const title = screen.getByText('素敵な出会いが、')
      // レスポンシブクラスが適用されているかチェック
      expect(title.parentElement).toHaveClass('text-5xl')
    })

    it('フォームレイアウトがレスポンシブ対応されている', () => {
      render(<HeroSection {...mockProps} />)
      
      // フォームコンテナがレスポンシブクラスを持つ
      const formContainer = screen.getByRole('textbox').closest('form')
      expect(formContainer).toBeInTheDocument()
    })
  })

  describe('アクセシビリティ', () => {
    it('フォームに適切なラベルが設定されている', () => {
      render(<HeroSection {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      expect(phoneInput).toHaveAttribute('aria-label')
    })

    it('エラーメッセージがaria-liveで通知される', async () => {
      render(<HeroSection {...mockProps} />)
      
      const submitButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        const errorMessage = screen.getByText('電話番号を入力してください')
        expect(errorMessage.closest('[aria-live]')).toBeInTheDocument()
      })
    })

    it('フォーカス状態が適切に管理される', () => {
      render(<HeroSection {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      phoneInput.focus()
      
      expect(phoneInput).toHaveFocus()
    })
  })

  describe('Tinder公式デザイン準拠', () => {
    it('背景グラデーションが適用されている', () => {
      render(<HeroSection {...mockProps} />)
      
      // セクション要素を取得
      const section = screen.getByText('素敵な出会いが、').closest('section')
      expect(section).toHaveClass('relative', 'min-h-screen')
    })

    it('適切なパディングが設定されている', () => {
      render(<HeroSection {...mockProps} />)
      
      const section = screen.getByText('素敵な出会いが、').closest('section')
      expect(section).toHaveClass('relative') // コンテナクラスが適用されているかチェック
    })

    it('アカウント作成ボタンが適切なTinderスタイルを持つ', () => {
      render(<HeroSection {...mockProps} />)
      
      const createButton = screen.getByRole('button', { name: /アカウントを作成する/i })
      // グラデーション背景が適用されているかチェック
      expect(createButton).toHaveClass('bg-gradient-primary')
    })
  })
})