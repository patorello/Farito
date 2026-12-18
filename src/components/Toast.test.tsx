/**
 * Logic tests for Toast (contracts/toast.json): what each prop and the
 * "closable" state do. Keyboard and accessibility checks live in
 * Toast.stories.tsx and run in Storybook.
 */
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconCalendarCheck } from '@tabler/icons-react'
import { describe, expect, it, vi } from 'vitest'
import { Toast } from '@/components'

const iconOf = (toast: HTMLElement) =>
  [...toast.querySelector('svg')!.classList].find((c) => c.startsWith('tabler-icon-'))

describe('Toast', () => {
  describe('children', () => {
    it('is the message', () => {
      render(<Toast>Guardamos tu turno.</Toast>)
      expect(screen.getByRole('status')).toHaveTextContent('Guardamos tu turno.')
    })
  })

  describe('variant', () => {
    it('defaults to info', () => {
      render(<Toast>Tus resultados estarán el lunes.</Toast>)
      const toast = screen.getByRole('status')
      expect(toast).toHaveClass('bg-toast-background-info-subtle', 'border-toast-border-info')
      expect(iconOf(toast)).toBe('tabler-icon-info-circle')
    })

    it.each([
      ['info', 'status', 'tabler-icon-info-circle'],
      ['success', 'status', 'tabler-icon-circle-check'],
      ['warning', 'status', 'tabler-icon-alert-triangle'],
      ['error', 'alert', 'tabler-icon-alert-circle'],
    ] as const)('%s is announced as %s and has its own icon shape', (variant, role, icon) => {
      render(<Toast variant={variant}>Mensaje</Toast>)
      const toast = screen.getByRole(role)
      expect(iconOf(toast)).toBe(icon)
      expect(toast).toHaveClass(`bg-toast-background-${variant}-subtle`, `border-toast-border-${variant}`)
      expect(toast.querySelector('svg')).toHaveClass(`text-toast-icon-${variant}`)
    })

    it('keeps the message in neutral text in every variant: the colour is on the icon and the border', () => {
      render(<Toast variant="error">No pudimos subir el análisis.</Toast>)
      const toast = screen.getByRole('alert')
      expect(toast).toHaveClass('text-toast-text-neutral')
      expect(toast.className).not.toMatch(/text-toast-text-error/)
    })
  })

  describe('iconStart', () => {
    it('replaces the variant icon, still hidden from screen readers', () => {
      render(<Toast iconStart={IconCalendarCheck}>Te recordamos el turno.</Toast>)
      const toast = screen.getByRole('status')
      expect(iconOf(toast)).toBe('tabler-icon-calendar-check')
      expect(toast.querySelectorAll('svg')).toHaveLength(1)
      expect(toast.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('onClose (state "closable")', () => {
    it('adds a close button that calls it', async () => {
      const onClose = vi.fn()
      render(<Toast onClose={onClose}>Guardamos tu turno.</Toast>)
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }))
      expect(onClose).toHaveBeenCalledOnce()
    })

    it('without it there is no close button', () => {
      render(<Toast>Guardamos tu turno.</Toast>)
      expect(screen.queryByRole('button')).toBeNull()
    })

    it('the toast never closes by itself: it is still there after a long while', () => {
      vi.useFakeTimers()
      const onClose = vi.fn()
      render(<Toast onClose={onClose}>Guardamos tu turno.</Toast>)
      vi.advanceTimersByTime(60_000)
      expect(screen.getByRole('status')).toBeInTheDocument()
      expect(onClose).not.toHaveBeenCalled()
      vi.useRealTimers()
    })
  })

  describe('role', () => {
    it('can be set by the screen, over the one of the variant', () => {
      render(<Toast variant="error" role="status">Se guardó sin la foto.</Toast>)
      expect(screen.getByRole('status')).toHaveTextContent('Se guardó sin la foto.')
      expect(screen.queryByRole('alert')).toBeNull()
    })
  })

  describe('className and ref', () => {
    it('go on the toast', () => {
      const ref = createRef<HTMLDivElement>()
      render(<Toast ref={ref} className="mt-space-md">Guardamos tu turno.</Toast>)
      const toast = screen.getByRole('status')
      expect(toast).toHaveClass('mt-space-md', 'max-w-toast-max-width')
      expect(ref.current).toBe(toast)
    })
  })
})
