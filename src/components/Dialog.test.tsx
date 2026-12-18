/**
 * Logic tests for Dialog (contracts/dialog.json): what each prop and the
 * "open" state do. What the browser does for a modal <dialog> (moving the
 * focus in and back, Esc, keeping the page behind out of reach) is tested in
 * Dialog.stories.tsx, in a real browser: jsdom has no modal dialogs, and
 * src/test/setup.ts only stands in for showModal() and close().
 */
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button, Dialog } from '@/components'

const dialogElement = () => document.querySelector('dialog')!

describe('Dialog', () => {
  describe('open (state "open")', () => {
    it('opens the window as a modal, through showModal()', () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal')
      render(<Dialog open onClose={() => {}} title="¿Cancelar el turno?" />)
      expect(showModal).toHaveBeenCalledOnce()
      expect(dialogElement()).toHaveAttribute('open')
      showModal.mockRestore()
    })

    it('stays closed while open is false, and never sets the open attribute itself', () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal')
      render(<Dialog open={false} onClose={() => {}} title="¿Cancelar el turno?" />)
      expect(showModal).not.toHaveBeenCalled()
      expect(dialogElement()).not.toHaveAttribute('open')
      showModal.mockRestore()
    })

    it('opens and closes when the prop changes', () => {
      const { rerender } = render(<Dialog open={false} onClose={() => {}} title="¿Cancelar el turno?" />)
      rerender(<Dialog open onClose={() => {}} title="¿Cancelar el turno?" />)
      expect(dialogElement()).toHaveAttribute('open')
      rerender(<Dialog open={false} onClose={() => {}} title="¿Cancelar el turno?" />)
      expect(dialogElement()).not.toHaveAttribute('open')
    })

    it('does not open a second time when the screen redraws it while open', () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal')
      const { rerender } = render(<Dialog open onClose={() => {}} title="Uno" />)
      rerender(<Dialog open onClose={() => {}} title="Dos" />)
      expect(showModal).toHaveBeenCalledOnce()
      showModal.mockRestore()
    })
  })

  describe('onClose', () => {
    it('is called when the close button is pressed, and the window closes', async () => {
      const onClose = vi.fn()
      render(<Dialog open onClose={onClose} title="¿Cancelar el turno?" />)
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
      expect(onClose).toHaveBeenCalledOnce()
      expect(onClose.mock.calls[0][0]).toHaveProperty('type', 'close')
      expect(dialogElement()).not.toHaveAttribute('open')
    })

    it('is called whatever closes the window, such as a button of the screen calling close()', () => {
      const onClose = vi.fn()
      render(<Dialog open onClose={onClose} title="¿Cancelar el turno?" />)
      dialogElement().close()
      expect(onClose).toHaveBeenCalledOnce()
    })
  })

  describe('title', () => {
    it('is an h2 and gives the window its name (aria-labelledby)', () => {
      render(<Dialog open onClose={() => {}} title="¿Cancelar el turno?" />)
      const heading = screen.getByRole('heading', { level: 2, name: '¿Cancelar el turno?' })
      expect(screen.getByRole('dialog', { name: '¿Cancelar el turno?' })).toHaveAttribute('aria-labelledby', heading.id)
    })

    it('is not passed on as the HTML title attribute (ADR-003)', () => {
      render(<Dialog open onClose={() => {}} title="¿Cancelar el turno?" />)
      expect(dialogElement()).not.toHaveAttribute('title')
    })
  })

  describe('description', () => {
    it('shows below the title and is read after the name (aria-describedby)', () => {
      render(<Dialog open onClose={() => {}} title="¿Cancelar el turno?" description="Jueves 12 a las 10:30." />)
      expect(screen.getByRole('dialog')).toHaveAccessibleDescription('Jueves 12 a las 10:30.')
    })

    it('leaves no aria-describedby pointing at nothing when there is none', () => {
      render(<Dialog open onClose={() => {}} title="¿Cancelar el turno?" />)
      expect(dialogElement()).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('close button', () => {
    it('is always there, even with no footer: the window is never left without a way out', () => {
      render(<Dialog open onClose={() => {}} title="Aviso" />)
      expect(screen.getByRole('button', { name: 'Cerrar' })).toBeInTheDocument()
    })
  })

  describe('children and footer', () => {
    it('show the content and then the footer, after the header', () => {
      render(
        <Dialog
          open
          onClose={() => {}}
          title="¿Cancelar el turno?"
          footer={<Button variant="error">Cancelar turno</Button>}
        >
          El horario queda libre.
        </Dialog>,
      )
      const body = screen.getByText('El horario queda libre.')
      const action = screen.getByRole('button', { name: 'Cancelar turno' })
      expect(screen.getByRole('heading').compareDocumentPosition(body)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
      expect(body.compareDocumentPosition(action)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })

    it('leave out their areas when empty', () => {
      render(<Dialog open onClose={() => {}} title="Aviso" />)
      // Only the header is left inside the window's layout.
      expect(dialogElement().firstElementChild!.children).toHaveLength(1)
    })
  })

  describe('className and ref', () => {
    it('go on the <dialog>, and the component still controls it', () => {
      const ref = createRef<HTMLDialogElement>()
      render(<Dialog ref={ref} open onClose={() => {}} title="Aviso" className="mt-space-lg" />)
      expect(ref.current).toBe(dialogElement())
      expect(dialogElement()).toHaveClass('mt-space-lg', 'max-w-dialog-max-width')
      expect(dialogElement()).toHaveAttribute('open')
    })

    it('also accepts a ref function', () => {
      const ref = vi.fn()
      render(<Dialog ref={ref} open onClose={() => {}} title="Aviso" />)
      expect(ref).toHaveBeenCalledWith(dialogElement())
    })
  })
})
