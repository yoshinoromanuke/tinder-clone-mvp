import { render, screen, fireEvent } from '@testing-library/react'
import Modal from '@/components/ui/Modal'

describe('Modalコンポーネント', () => {
  describe('基本機能', () => {
    it('モーダルが開いている時に表示される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <div>モーダル内容</div>
        </Modal>
      )
      
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      expect(screen.getByText('モーダル内容')).toBeInTheDocument()
    })

    it('モーダルが閉じている時は表示されない', () => {
      render(
        <Modal isOpen={false} onClose={() => {}}>
          <div>モーダル内容</div>
        </Modal>
      )
      
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(screen.queryByText('モーダル内容')).not.toBeInTheDocument()
    })

    it('閉じるボタンが機能する', () => {
      const handleClose = jest.fn()
      render(
        <Modal isOpen={true} onClose={handleClose}>
          <div>モーダル内容</div>
        </Modal>
      )
      
      const closeButton = screen.getByRole('button', { name: /閉じる/ })
      fireEvent.click(closeButton)
      
      expect(handleClose).toHaveBeenCalledTimes(1)
    })

    it('オーバーレイクリックで閉じる', () => {
      const handleClose = jest.fn()
      render(
        <Modal isOpen={true} onClose={handleClose}>
          <div>モーダル内容</div>
        </Modal>
      )
      
      const overlay = screen.getByTestId('modal-overlay')
      fireEvent.click(overlay)
      
      expect(handleClose).toHaveBeenCalledTimes(1)
    })
  })

  describe('タイトル', () => {
    it('タイトルが表示される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="ログイン">
          <div>モーダル内容</div>
        </Modal>
      )
      
      expect(screen.getByText('ログイン')).toBeInTheDocument()
      expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby')
    })

    it('タイトルなしでも動作する', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <div>モーダル内容</div>
        </Modal>
      )
      
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
  })

  describe('サイズ', () => {
    it('デフォルトサイズが適用される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <div>内容</div>
        </Modal>
      )
      
      const modal = screen.getByRole('dialog')
      expect(modal).toHaveClass('max-w-md')
    })

    it('largeサイズが適用される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} size="large">
          <div>内容</div>
        </Modal>
      )
      
      const modal = screen.getByRole('dialog')
      expect(modal).toHaveClass('max-w-2xl')
    })

    it('smallサイズが適用される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} size="small">
          <div>内容</div>
        </Modal>
      )
      
      const modal = screen.getByRole('dialog')
      expect(modal).toHaveClass('max-w-sm')
    })
  })

  describe('Tinder仕様', () => {
    it('Get Startedスタイルのモーダルが表示される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} variant="tinder" title="Get Started">
          <div>ログイン選択肢</div>
        </Modal>
      )
      
      const modal = screen.getByRole('dialog')
      const title = screen.getByText('Get Started')
      
      expect(modal).toHaveClass('rounded-card') // Tinder角丸
      expect(title).toHaveClass('text-center') // 中央揃え
    })
  })

  describe('アクセシビリティ', () => {
    it('適切なARIA属性が設定される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="テストモーダル">
          <div>内容</div>
        </Modal>
      )
      
      const modal = screen.getByRole('dialog')
      
      expect(modal).toHaveAttribute('aria-modal', 'true')
      expect(modal).toHaveAttribute('aria-labelledby')
    })

    it('フォーカスが適切に設定される', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <div>内容</div>
        </Modal>
      )
      
      const modal = screen.getByRole('dialog')
      expect(modal).toBeInTheDocument()
      
      // モーダル内にフォーカスが移動することをテスト
      expect(document.activeElement).not.toBe(document.body)
    })

    it('Escキーで閉じる', () => {
      const handleClose = jest.fn()
      render(
        <Modal isOpen={true} onClose={handleClose}>
          <div>内容</div>
        </Modal>
      )
      
      fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' })
      
      expect(handleClose).toHaveBeenCalledTimes(1)
    })
  })

  describe('モーダル無効化オプション', () => {
    it('オーバーレイクリック無効化オプションが動作する', () => {
      const handleClose = jest.fn()
      render(
        <Modal 
          isOpen={true} 
          onClose={handleClose} 
          disableOverlayClick={true}
        >
          <div>内容</div>
        </Modal>
      )
      
      const overlay = screen.getByTestId('modal-overlay')
      fireEvent.click(overlay)
      
      expect(handleClose).not.toHaveBeenCalled()
    })

    it('Escキー無効化オプションが動作する', () => {
      const handleClose = jest.fn()
      render(
        <Modal 
          isOpen={true} 
          onClose={handleClose} 
          disableEscapeKey={true}
        >
          <div>内容</div>
        </Modal>
      )
      
      fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' })
      
      expect(handleClose).not.toHaveBeenCalled()
    })
  })
})