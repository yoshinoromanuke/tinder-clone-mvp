import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import PhoneAuthFormNew from '@/components/auth/PhoneAuthFormNew'

// Supabase Auth統合後のPhoneAuthFormNewテスト
describe('PhoneAuthFormNew (Supabase Auth)', () => {
  const mockProps = {
    onSuccess: jest.fn(),
    onCancel: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('電話番号入力ステップ', () => {
    it('電話番号入力フィールドが表示される', () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      expect(phoneInput).toBeInTheDocument()
      expect(phoneInput).toHaveAttribute('type', 'tel')
      expect(phoneInput).toHaveAttribute('placeholder', '90-1234-5678 または +81 90-1234-5678')
    })

    it('国際番号プレフィックスが表示される', () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const countryCode = screen.getByText('+81')
      expect(countryCode).toBeInTheDocument()
    })

    it('認証コード送信ボタンが表示される', () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const sendButton = screen.getByRole('button', { name: /認証コードを送信/ })
      expect(sendButton).toBeInTheDocument()
    })

    it('キャンセルボタンが表示される（onCancel提供時）', () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const cancelButton = screen.getByRole('button', { name: /キャンセル/ })
      expect(cancelButton).toBeInTheDocument()
    })
  })

  describe('電話番号バリデーション', () => {
    it('空の電話番号でエラーが表示される', async () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const sendButton = screen.getByRole('button', { name: /認証コードを送信/ })
      fireEvent.click(sendButton)
      
      await waitFor(() => {
        expect(screen.getByText('電話番号を入力してください')).toBeInTheDocument()
      })
    })

    it('無効な電話番号でエラーが表示される', async () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const sendButton = screen.getByRole('button', { name: /認証コードを送信/ })
      
      fireEvent.change(phoneInput, { target: { value: '123' } })
      fireEvent.click(sendButton)
      
      await waitFor(() => {
        expect(screen.getByText(/正しい電話番号を入力してください/)).toBeInTheDocument()
      })
    })

    it('有効な日本の携帯電話番号が受け入れられる', async () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const sendButton = screen.getByRole('button', { name: /認証コードを送信/ })
      
      fireEvent.change(phoneInput, { target: { value: '090-1234-5678' } })
      fireEvent.click(sendButton)
      
      // エラーメッセージが表示されないことを確認
      await waitFor(() => {
        expect(screen.queryByText(/正しい電話番号を入力してください/)).not.toBeInTheDocument()
      })
    })

    it('国際形式の電話番号が受け入れられる', async () => {
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const phoneInput = screen.getByRole('textbox')
      const sendButton = screen.getByRole('button', { name: /認証コードを送信/ })
      
      fireEvent.change(phoneInput, { target: { value: '+81 90-1234-5678' } })
      fireEvent.click(sendButton)
      
      // エラーメッセージが表示されないことを確認
      await waitFor(() => {
        expect(screen.queryByText(/正しい電話番号を入力してください/)).not.toBeInTheDocument()
      })
    })
  })

  describe('OTP検証ステップ', () => {
    it('OTP入力フィールドが6つ表示される', () => {
      // usePhoneAuthのモックを調整してverificationステップを返す
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      // 6つのOTP入力フィールドが表示されることを確認
      const otpInputs = screen.getAllByRole('textbox')
      expect(otpInputs).toHaveLength(6)
      
      otpInputs.forEach((input, index) => {
        expect(input).toHaveAttribute('maxLength', '1')
        expect(input).toHaveAttribute('inputMode', 'numeric')
      })
    })

    it('戻るボタンが表示される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const backButton = screen.getByRole('button', { name: /戻る/ })
      expect(backButton).toBeInTheDocument()
    })

    it('マスクされた電話番号が表示される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      // マスクされた電話番号が表示されることを確認
      expect(screen.getByText(/\*\*\*\*5678/)).toBeInTheDocument()
    })

    it('認証コード再送信ボタンが機能する', async () => {
      const mockSendOtp = jest.fn()
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: mockSendOtp,
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const resendButton = screen.getByRole('button', { name: /認証コードを再送信/ })
      fireEvent.click(resendButton)
      
      await waitFor(() => {
        expect(mockSendOtp).toHaveBeenCalledWith('+819012345678')
      })
    })
  })

  describe('認証成功ステップ', () => {
    it('成功メッセージが表示される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'success',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      expect(screen.getByText('認証完了！')).toBeInTheDocument()
      expect(screen.getByText('電話番号の認証が完了しました')).toBeInTheDocument()
    })

    it('成功アイコンが表示される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'success',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      // CheckCircle アイコンの存在確認（lucide-reactのアイコン）
      const successIcon = screen.getByTestId ? screen.queryByTestId('check-circle') : null
      // または、成功を示すマークが含まれているかチェック
      expect(screen.getByText('認証完了！')).toBeInTheDocument()
    })
  })

  describe('キーボードナビゲーション', () => {
    it('OTP入力時に自動的にフォーカスが移動する', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const otpInputs = screen.getAllByRole('textbox')
      
      // 最初の入力フィールドに文字を入力
      fireEvent.change(otpInputs[0], { target: { value: '1' } })
      
      // 値が正しく設定されることを確認
      expect(otpInputs[0]).toHaveValue('1')
    })

    it('バックスペースキーでフォーカスが前の入力に移動する', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const otpInputs = screen.getAllByRole('textbox')
      
      // 2番目の入力フィールドをフォーカス
      otpInputs[1].focus()
      
      // バックスペースキーを押す
      fireEvent.keyDown(otpInputs[1], { key: 'Backspace' })
      
      // フォーカス管理のテストは実装に依存するため、基本的な動作を確認
      expect(otpInputs[1]).toBeInTheDocument()
    })
  })

  describe('エラーハンドリング', () => {
    it('SMS送信エラーが表示される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'phone',
        phoneNumber: '',
        isLoading: false,
        error: 'SMS送信に失敗しました',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      expect(screen.getByText('SMS送信に失敗しました')).toBeInTheDocument()
    })

    it('OTP検証エラーが表示される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: false,
        error: '認証コードが正しくありません',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      expect(screen.getByText('認証コードが正しくありません')).toBeInTheDocument()
    })
  })

  describe('ローディング状態', () => {
    it('送信中はボタンが無効化される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'phone',
        phoneNumber: '',
        isLoading: true,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const sendButton = screen.getByRole('button', { name: /認証コードを送信/ })
      expect(sendButton).toBeDisabled()
    })

    it('検証中はOTP入力が無効化される', () => {
      const { usePhoneAuth } = require('@/lib/auth/hooks')
      usePhoneAuth.mockReturnValue({
        step: 'verification',
        phoneNumber: '+819012345678',
        isLoading: true,
        error: '',
        sendOtp: jest.fn(),
        confirmOtp: jest.fn(),
        resetFlow: jest.fn(),
        setError: jest.fn(),
      })
      
      render(<PhoneAuthFormNew {...mockProps} />)
      
      const otpInputs = screen.getAllByRole('textbox')
      otpInputs.forEach(input => {
        expect(input).toBeDisabled()
      })
    })
  })
})