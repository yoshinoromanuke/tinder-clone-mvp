import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import LoginModal from '@/components/sections/LoginModal'

// LoginModal用のモック props
const mockProps = {
  isOpen: true,
  onClose: jest.fn(),
  onPhoneSubmit: jest.fn(),
  onSocialLogin: jest.fn(),
}

describe('LoginModalコンポーネント', () => {
  beforeEach(() => {
    // 各テスト前にモック関数をリセット
    jest.clearAllMocks()
  })

  describe('基本表示', () => {
    it('モーダルタイトル"Get Started"が表示される', () => {
      render(<LoginModal {...mockProps} />)
      
      expect(screen.getByText('Get Started')).toBeInTheDocument()
    })

    it('電話番号入力フィールドが表示される', () => {
      render(<LoginModal {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      expect(phoneInput).toBeInTheDocument()
      expect(phoneInput).toHaveAttribute('type', 'tel')
      expect(phoneInput).toHaveAttribute('placeholder', '090-1234-5678')
    })

    it('国際番号表示（+81）が表示される', () => {
      render(<LoginModal {...mockProps} />)
      
      expect(screen.getByText('+81')).toBeInTheDocument()
    })

    it('Continueボタンが表示される', () => {
      render(<LoginModal {...mockProps} />)
      
      const continueButton = screen.getByRole('button', { name: 'Continue' })
      expect(continueButton).toBeInTheDocument()
    })

    it('OR区切り線が表示される', () => {
      render(<LoginModal {...mockProps} />)
      
      expect(screen.getByText('OR')).toBeInTheDocument()
    })

    it('3つのソーシャルログインボタンが表示される', () => {
      render(<LoginModal {...mockProps} />)
      
      expect(screen.getByText('CONTINUE WITH FACEBOOK')).toBeInTheDocument()
      expect(screen.getByText('CONTINUE WITH GOOGLE')).toBeInTheDocument()
      expect(screen.getByText('CONTINUE WITH APPLE')).toBeInTheDocument()
    })

    it('利用規約テキストとリンクが表示される', () => {
      render(<LoginModal {...mockProps} />)
      
      expect(screen.getByText(/By tapping Create Account or Sign In/)).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /terms/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /privacy policy/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /cookies policy/i })).toBeInTheDocument()
    })

    it('モーダルが閉じている時は表示されない', () => {
      render(<LoginModal {...mockProps} isOpen={false} />)
      
      expect(screen.queryByText('Get Started')).not.toBeInTheDocument()
    })
  })

  describe('電話番号フォーム機能', () => {
    it('電話番号を入力できる', () => {
      render(<LoginModal {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      
      expect(phoneInput).toHaveValue('090-1234-5678')
    })

    it('有効な電話番号でフォーム送信できる', async () => {
      const mockOnPhoneSubmit = jest.fn()
      render(<LoginModal {...mockProps} onPhoneSubmit={mockOnPhoneSubmit} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(mockOnPhoneSubmit).toHaveBeenCalledWith('+819012345678')
      })
    })

    it('空の電話番号でエラー表示される', async () => {
      render(<LoginModal {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
      // 空の値を明示的に設定（スペースで一時的に有効化してから空にする）
      fireEvent.change(phoneInput, { target: { value: ' ' } })
      fireEvent.change(phoneInput, { target: { value: '' } })
      
      // ボタンをクリック（form submitイベントを直接発火）
      const form = submitButton.closest('form')
      fireEvent.submit(form!)
      
      await waitFor(() => {
        expect(screen.getByText('電話番号を入力してください')).toBeInTheDocument()
      })
    })

    it('無効な電話番号でエラー表示される', async () => {
      render(<LoginModal {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
      fireEvent.change(phoneInput, { target: { value: '123-456-789' } })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('正しい電話番号を入力してください')).toBeInTheDocument()
      })
    })

    it('入力中にエラーがクリアされる', async () => {
      render(<LoginModal {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
      // まずエラーを発生させる（無効な電話番号を入力）
      fireEvent.change(phoneInput, { target: { value: '123' } })
      fireEvent.click(submitButton)
      await waitFor(() => {
        expect(screen.getByText('正しい電話番号を入力してください')).toBeInTheDocument()
      })
      
      // 入力するとエラーがクリアされる
      fireEvent.change(phoneInput, { target: { value: '090' } })
      expect(screen.queryByText('正しい電話番号を入力してください')).not.toBeInTheDocument()
    })

    it('電話番号が空の場合Continueボタンが無効になる', () => {
      render(<LoginModal {...mockProps} />)
      
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      expect(submitButton).toBeDisabled()
    })

    it('電話番号入力後Continueボタンが有効になる', () => {
      render(<LoginModal {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      expect(submitButton).not.toBeDisabled()
    })
  })

  describe('電話番号バリデーション', () => {
    it('有効な日本の携帯電話番号が受け入れられる', async () => {
      const mockOnPhoneSubmit = jest.fn()
      render(<LoginModal {...mockProps} onPhoneSubmit={mockOnPhoneSubmit} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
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
        
        // PhoneAuthFormに切り替わることを確認
        await waitFor(() => {
          expect(screen.getByText('電話番号を入力してください')).toBeInTheDocument()
          expect(mockOnPhoneSubmit).toHaveBeenCalled()
        })
      }
    })

    it('無効な電話番号が正しく拒否される', async () => {
      render(<LoginModal {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
      const invalidNumbers = [
        '123-456-789',     // 短すぎ
        '090-123-45678',   // 途中の桁数が間違い
        '050-1234-5678',   // 050は固定電話
        'abcd-efgh-ijkl',  // 数字以外
      ]
      
      for (const number of invalidNumbers) {
        fireEvent.change(phoneInput, { target: { value: '' } })
        fireEvent.change(phoneInput, { target: { value: number } })
        fireEvent.click(submitButton)
        
        await waitFor(() => {
          expect(screen.getByText('正しい電話番号を入力してください')).toBeInTheDocument()
        })
      }
    })
  })

  describe('ソーシャルログイン機能', () => {
    it('Facebookログインボタンクリックが処理される', async () => {
      const mockOnSocialLogin = jest.fn()
      render(<LoginModal {...mockProps} onSocialLogin={mockOnSocialLogin} />)
      
      const facebookButton = screen.getByText('CONTINUE WITH FACEBOOK')
      fireEvent.click(facebookButton)
      
      await waitFor(() => {
        expect(mockOnSocialLogin).toHaveBeenCalledWith('facebook')
      })
    })

    it('Googleログインボタンクリックが処理される', async () => {
      const mockOnSocialLogin = jest.fn()
      render(<LoginModal {...mockProps} onSocialLogin={mockOnSocialLogin} />)
      
      const googleButton = screen.getByText('CONTINUE WITH GOOGLE')
      fireEvent.click(googleButton)
      
      await waitFor(() => {
        expect(mockOnSocialLogin).toHaveBeenCalledWith('google')
      })
    })

    it('Appleログインボタンクリックが処理される', async () => {
      const mockOnSocialLogin = jest.fn()
      render(<LoginModal {...mockProps} onSocialLogin={mockOnSocialLogin} />)
      
      const appleButton = screen.getByText('CONTINUE WITH APPLE')
      fireEvent.click(appleButton)
      
      await waitFor(() => {
        expect(mockOnSocialLogin).toHaveBeenCalledWith('apple')
      })
    })
  })

  describe('ローディング状態', () => {
    it('PhoneAuthFormが表示されることを確認', async () => {
      const mockOnPhoneSubmit = jest.fn()
      render(<LoginModal {...mockProps} onPhoneSubmit={mockOnPhoneSubmit} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'Continue' })
      
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      fireEvent.click(submitButton)
      
      // PhoneAuthFormに切り替わることを確認
      await waitFor(() => {
        expect(screen.getByText('電話番号を入力してください')).toBeInTheDocument()
      })
    })
  })

  describe('モーダル制御', () => {
    it('閉じるボタンクリックで onClose が呼ばれる', () => {
      const mockOnClose = jest.fn()
      render(<LoginModal {...mockProps} onClose={mockOnClose} />)
      
      const closeButton = screen.getByRole('button', { name: /閉じる/i })
      fireEvent.click(closeButton)
      
      expect(mockOnClose).toHaveBeenCalled()
    })

    it('オーバーレイクリックで onClose が呼ばれる', () => {
      const mockOnClose = jest.fn()
      render(<LoginModal {...mockProps} onClose={mockOnClose} />)
      
      const overlay = screen.getByTestId('modal-overlay')
      fireEvent.click(overlay)
      
      expect(mockOnClose).toHaveBeenCalled()
    })
  })

  describe('アクセシビリティ', () => {
    it('適切なARIA属性が設定されている', () => {
      render(<LoginModal {...mockProps} />)
      
      const modal = screen.getByRole('dialog')
      expect(modal).toHaveAttribute('aria-modal', 'true')
      
      const phoneInput = screen.getByRole('textbox')
      expect(phoneInput).toHaveAttribute('aria-label', '電話番号を入力')
    })

    it('利用規約リンクが新しいタブで開く', () => {
      render(<LoginModal {...mockProps} />)
      
      const termsLink = screen.getByRole('link', { name: /terms/i })
      const privacyLink = screen.getByRole('link', { name: /privacy policy/i })
      const cookiesLink = screen.getByRole('link', { name: /cookies policy/i })
      
      expect(termsLink).toHaveAttribute('target', '_blank')
      expect(termsLink).toHaveAttribute('rel', 'noopener noreferrer')
      expect(privacyLink).toHaveAttribute('target', '_blank')
      expect(privacyLink).toHaveAttribute('rel', 'noopener noreferrer')
      expect(cookiesLink).toHaveAttribute('target', '_blank')
      expect(cookiesLink).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  describe('UIスタイル', () => {
    it('Tinder公式のボタンカラーが適用されている', () => {
      render(<LoginModal {...mockProps} />)
      
      const facebookButton = screen.getByText('CONTINUE WITH FACEBOOK')
      const appleButton = screen.getByText('CONTINUE WITH APPLE')
      
      expect(facebookButton.closest('button')).toHaveClass('bg-[#1877F2]')
      expect(appleButton.closest('button')).toHaveClass('bg-black')
    })

    it('プライマリカラーが利用規約リンクに適用されている', () => {
      render(<LoginModal {...mockProps} />)
      
      const termsLink = screen.getByRole('link', { name: /terms/i })
      expect(termsLink).toHaveClass('text-primary')
    })
  })
})