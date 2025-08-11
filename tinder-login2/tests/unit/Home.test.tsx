import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('ホームページ', () => {
  it('メインタイトルが表示される', () => {
    render(<Home />)
    
    const heading = screen.getByText('Start something epic.')
    expect(heading).toBeInTheDocument()
  })

  it('サブタイトルが表示される', () => {
    render(<Home />)
    
    const subtitle = screen.getByText(/55 billion matches to date/i)
    expect(subtitle).toBeInTheDocument()
  })

  it('Create Accountボタンが表示される', () => {
    render(<Home />)
    
    const button = screen.getByRole('button', { name: /Create Account/i })
    expect(button).toBeInTheDocument()
  })

  it('3つの主要機能が表示される', () => {
    render(<Home />)
    
    expect(screen.getByText('Swipe Right®')).toBeInTheDocument()
    expect(screen.getByText('Match')).toBeInTheDocument()
    expect(screen.getByText('Chat')).toBeInTheDocument()
  })
})