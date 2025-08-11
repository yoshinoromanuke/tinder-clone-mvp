import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import PhoneAuthForm from '@/components/auth/PhoneAuthForm'

const mockProps = {
  step: 'phone-input' as const,
  onPhoneSubmit: jest.fn(),
  onCodeSubmit: jest.fn(),
  onBack: jest.fn(),
  phoneNumber: '',
  isLoading: false,
  error: '',
}

describe('PhoneAuthFormコンポーネント', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('電話番号入力ステップ', () => {
    it('電話番号入力フォームが表示される', () => {
      render(<PhoneAuthForm {...mockProps} />)
      
      expect(screen.getByText('電話番号を入力してください')).toBeInTheDocument()
      expect(screen.getByRole('textbox')).toBeInTheDocument()
      expect(screen.getByText('+81')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'SMS認証コードを送信' })).toBeInTheDocument()
    })

    it('電話番号を入力できる', () => {
      render(<PhoneAuthForm {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      
      expect(phoneInput).toHaveValue('090-1234-5678')
    })

    it('有効な電話番号でフォーム送信できる', async () => {
      const mockOnPhoneSubmit = jest.fn()
      render(<PhoneAuthForm {...mockProps} onPhoneSubmit={mockOnPhoneSubmit} />)
      
      const phoneInput = screen.getByRole('textbox')
      const submitButton = screen.getByRole('button', { name: 'SMS認証コードを送信' })
      
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(mockOnPhoneSubmit).toHaveBeenCalledWith('+819012345678')
      })
    })
  })

  describe('認証コード入力ステップ', () => {
    const codeInputProps = {
      ...mockProps,
      step: 'verification-code' as const,
      phoneNumber: '+819012345678'
    }

    it('認証コード入力フォームが表示される', () => {
      render(<PhoneAuthForm {...codeInputProps} />)
      
      expect(screen.getByText(/に認証コードを送信しました/)).toBeInTheDocument()
      expect(screen.getByText('6桁の認証コードを入力してください')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '認証する' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '戻る' })).toBeInTheDocument()
    })

    it('認証コードを入力できる', () => {
      render(<PhoneAuthForm {...codeInputProps} />)
      
      const otpInputs = screen.getAllByRole('textbox')
      expect(otpInputs).toHaveLength(6)
      
      fireEvent.change(otpInputs[0], { target: { value: '1' } })
      expect(otpInputs[0]).toHaveValue('1')
    })
  })

  describe('成功ステップ', () => {
    const successProps = {
      ...mockProps,
      step: 'success' as const,
      phoneNumber: '+819012345678'
    }

    it('成功メッセージが表示される', () => {
      render(<PhoneAuthForm {...successProps} />)
      
      expect(screen.getByText('認証が完了しました！')).toBeInTheDocument()
      expect(screen.getByText(/アカウントが正常に作成されました/)).toBeInTheDocument()
    })
  })
})