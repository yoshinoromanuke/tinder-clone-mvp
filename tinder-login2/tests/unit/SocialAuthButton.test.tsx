// SocialAuthButtonコンポーネントのテスト
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import SocialAuthButton from '@/components/auth/SocialAuthButton'

describe('SocialAuthButton', () => {
  const mockOnClick = jest.fn()

  beforeEach(() => {
    mockOnClick.mockClear()
  })

  // Facebook ボタンのテスト
  describe('Facebook Button', () => {
    it('Facebook ボタンが正しく表示される', () => {
      render(
        <SocialAuthButton
          provider="facebook"
          onClick={mockOnClick}
        />
      )

      const button = screen.getByRole('button', { name: /continue with facebook/i })
      expect(button).toBeInTheDocument()
      expect(button).toHaveClass('bg-[#1877F2]')
      expect(button).toHaveTextContent('CONTINUE WITH FACEBOOK')
    })

    it('Facebook ボタンをクリックすると onClick が呼ばれる', () => {
      render(
        <SocialAuthButton
          provider="facebook"
          onClick={mockOnClick}
        />
      )

      const button = screen.getByRole('button', { name: /continue with facebook/i })
      fireEvent.click(button)
      expect(mockOnClick).toHaveBeenCalledWith('facebook')
    })

    it('loading 中は Facebook ボタンが無効になる', () => {
      render(
        <SocialAuthButton
          provider="facebook"
          onClick={mockOnClick}
          loading={true}
        />
      )

      const button = screen.getByRole('button', { name: /continue with facebook/i })
      expect(button).toBeDisabled()
    })
  })

  // Google ボタンのテスト
  describe('Google Button', () => {
    it('Google ボタンが正しく表示される', () => {
      render(
        <SocialAuthButton
          provider="google"
          onClick={mockOnClick}
        />
      )

      const button = screen.getByRole('button', { name: /continue with google/i })
      expect(button).toBeInTheDocument()
      expect(button).toHaveClass('border-gray-300')
      expect(button).toHaveTextContent('CONTINUE WITH GOOGLE')
    })

    it('Google ボタンをクリックすると onClick が呼ばれる', () => {
      render(
        <SocialAuthButton
          provider="google"
          onClick={mockOnClick}
        />
      )

      const button = screen.getByRole('button', { name: /continue with google/i })
      fireEvent.click(button)
      expect(mockOnClick).toHaveBeenCalledWith('google')
    })

    it('loading 中は Google ボタンが無効になる', () => {
      render(
        <SocialAuthButton
          provider="google"
          onClick={mockOnClick}
          loading={true}
        />
      )

      const button = screen.getByRole('button', { name: /continue with google/i })
      expect(button).toBeDisabled()
    })
  })

  // Apple ボタンのテスト
  describe('Apple Button', () => {
    it('Apple ボタンが正しく表示される', () => {
      render(
        <SocialAuthButton
          provider="apple"
          onClick={mockOnClick}
        />
      )

      const button = screen.getByRole('button', { name: /continue with apple/i })
      expect(button).toBeInTheDocument()
      expect(button).toHaveClass('bg-black')
      expect(button).toHaveTextContent('CONTINUE WITH APPLE')
    })

    it('Apple ボタンをクリックすると onClick が呼ばれる', () => {
      render(
        <SocialAuthButton
          provider="apple"
          onClick={mockOnClick}
        />
      )

      const button = screen.getByRole('button', { name: /continue with apple/i })
      fireEvent.click(button)
      expect(mockOnClick).toHaveBeenCalledWith('apple')
    })

    it('loading 中は Apple ボタンが無効になる', () => {
      render(
        <SocialAuthButton
          provider="apple"
          onClick={mockOnClick}
          loading={true}
        />
      )

      const button = screen.getByRole('button', { name: /continue with apple/i })
      expect(button).toBeDisabled()
    })
  })

  // カスタマイズ可能性のテスト
  describe('Customization', () => {
    it('カスタムクラス名を適用できる', () => {
      render(
        <SocialAuthButton
          provider="google"
          onClick={mockOnClick}
          className="custom-class"
        />
      )

      const button = screen.getByRole('button', { name: /continue with google/i })
      expect(button).toHaveClass('custom-class')
    })

    it('disabled 状態を設定できる', () => {
      render(
        <SocialAuthButton
          provider="google"
          onClick={mockOnClick}
          disabled={true}
        />
      )

      const button = screen.getByRole('button', { name: /continue with google/i })
      expect(button).toBeDisabled()
    })
  })
})