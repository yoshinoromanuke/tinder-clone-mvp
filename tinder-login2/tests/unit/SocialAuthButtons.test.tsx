// SocialAuthButtonsコンポーネントのテスト（複数のソーシャルボタンをまとめたコンポーネント）
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import SocialAuthButtons from '@/components/auth/SocialAuthButtons'

describe('SocialAuthButtons', () => {
  const mockOnSocialLogin = jest.fn()

  beforeEach(() => {
    mockOnSocialLogin.mockClear()
  })

  it('すべてのソーシャルログインボタンが表示される', () => {
    render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
      />
    )

    // 各ボタンが表示されることを確認
    expect(screen.getByRole('button', { name: /continue with facebook/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue with google/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue with apple/i })).toBeInTheDocument()
  })

  it('Facebook ボタンをクリックすると正しいプロバイダーで onSocialLogin が呼ばれる', () => {
    render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
      />
    )

    const facebookButton = screen.getByRole('button', { name: /continue with facebook/i })
    fireEvent.click(facebookButton)
    expect(mockOnSocialLogin).toHaveBeenCalledWith('facebook')
  })

  it('Google ボタンをクリックすると正しいプロバイダーで onSocialLogin が呼ばれる', () => {
    render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
      />
    )

    const googleButton = screen.getByRole('button', { name: /continue with google/i })
    fireEvent.click(googleButton)
    expect(mockOnSocialLogin).toHaveBeenCalledWith('google')
  })

  it('Apple ボタンをクリックすると正しいプロバイダーで onSocialLogin が呼ばれる', () => {
    render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
      />
    )

    const appleButton = screen.getByRole('button', { name: /continue with apple/i })
    fireEvent.click(appleButton)
    expect(mockOnSocialLogin).toHaveBeenCalledWith('apple')
  })

  it('loading 中はすべてのボタンが無効になる', () => {
    render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
        isLoading={true}
      />
    )

    expect(screen.getByRole('button', { name: /continue with facebook/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: /continue with google/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: /continue with apple/i })).toBeDisabled()
  })

  it('区切り線（OR）が表示される', () => {
    render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
        showDivider={true}
      />
    )

    expect(screen.getByText('OR')).toBeInTheDocument()
  })

  it('区切り線を非表示にできる', () => {
    render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
        showDivider={false}
      />
    )

    expect(screen.queryByText('OR')).not.toBeInTheDocument()
  })

  it('正しいレイアウトスタイルが適用される', () => {
    const { container } = render(
      <SocialAuthButtons
        onSocialLogin={mockOnSocialLogin}
      />
    )

    // ボタンが縦に並んでいることを確認（space-y-3クラス）
    const buttonsContainer = container.querySelector('.space-y-3')
    expect(buttonsContainer).toBeInTheDocument()
    expect(buttonsContainer?.children).toHaveLength(3)
  })
})