/**
 * Logic tests for Textarea (contracts/textarea.json): what each prop and each
 * authored state does. Keyboard, focus ring and accessibility checks live in
 * Textarea.stories.tsx and run in Storybook.
 */
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Textarea } from '@/components'

describe('Textarea', () => {
  describe('label', () => {
    it('is joined to the field, so it is its name and clicking it focuses the field', async () => {
      render(<Textarea label="Notas" />)
      const field = screen.getByRole('textbox', { name: 'Notas' })
      await userEvent.click(screen.getByText('Notas'))
      expect(field).toHaveFocus()
    })

    it('is not drawn when the name comes from aria-label or aria-labelledby', () => {
      render(
        <>
          <span id="title">Preguntas para el médico</span>
          <Textarea aria-label="Nota rápida" />
          <Textarea aria-labelledby="title" />
        </>,
      )
      expect(screen.getByRole('textbox', { name: 'Nota rápida' })).toBeInTheDocument()
      expect(screen.getByRole('textbox', { name: 'Preguntas para el médico' })).toBeInTheDocument()
      expect(document.querySelector('label')).toBeNull()
    })
  })

  describe('hint', () => {
    it('shows below the field and is read with it (aria-describedby)', () => {
      render(<Textarea label="Notas" hint="Lo lee solo tu equipo médico." />)
      expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Lo lee solo tu equipo médico.')
    })

    it('leaves no aria-describedby pointing at nothing when there is no hint', () => {
      render(<Textarea label="Notas" />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('invalid and errorMessage (state "invalid")', () => {
    it('marks the field with aria-invalid and the error border', () => {
      render(<Textarea label="Motivo" invalid errorMessage="Contá desde cuándo." />)
      const field = screen.getByRole('textbox')
      expect(field).toBeInvalid()
      expect(field).toHaveClass('border-textarea-border-error')
      expect(field).not.toHaveClass('border-textarea-border-neutral-strong')
    })

    it('joins the error message to the field, in place of the hint', () => {
      render(<Textarea label="Motivo" hint="Con tus palabras." invalid errorMessage="Contá desde cuándo." />)
      expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Contá desde cuándo.')
      expect(screen.queryByText('Con tus palabras.')).not.toBeInTheDocument()
    })

    it('puts a warning icon before the error, hidden from screen readers', () => {
      render(<Textarea label="Motivo" invalid errorMessage="Contá desde cuándo." />)
      const icon = screen.getByText('Contá desde cuándo.').querySelector('svg')
      expect(icon).toHaveClass('tabler-icon-alert-circle')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })

    it('shows nothing below an errorMessage while the field is valid', () => {
      render(<Textarea label="Motivo" errorMessage="Contá desde cuándo." />)
      expect(screen.getByRole('textbox')).toBeValid()
      expect(screen.queryByText('Contá desde cuándo.')).not.toBeInTheDocument()
    })
  })

  describe('size', () => {
    it('defaults to md', () => {
      render(<Textarea label="Notas" />)
      expect(screen.getByRole('textbox')).toHaveClass('py-textarea-padding-y-md')
    })

    it.each(['sm', 'md', 'lg'] as const)('%s sets padding and text, not the height', (size) => {
      render(<Textarea label="Notas" size={size} />)
      const field = screen.getByRole('textbox')
      expect(field).toHaveClass(`px-textarea-padding-x-${size}`, `py-textarea-padding-y-${size}`, `text-textarea-font-size-${size}`)
      expect(field.className).not.toMatch(/\bh-/)
    })
  })

  describe('rows', () => {
    it('shows 4 lines by default and the number passed otherwise', () => {
      const { rerender } = render(<Textarea label="Notas" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('rows', '4')
      rerender(<Textarea label="Notas" rows={8} />)
      expect(screen.getByRole('textbox')).toHaveAttribute('rows', '8')
    })

    it('lets the person make it taller', () => {
      render(<Textarea label="Notas" />)
      expect(screen.getByRole('textbox')).toHaveClass('resize-y')
    })
  })

  describe('id', () => {
    it('is generated when missing, different for each field', () => {
      render(
        <>
          <Textarea label="Notas" hint="Una" />
          <Textarea label="Síntomas" hint="Otra" />
        </>,
      )
      const [first, second] = screen.getAllByRole('textbox')
      expect(first.id).not.toBe(second.id)
      expect(first).toHaveAccessibleDescription('Una')
      expect(second).toHaveAccessibleDescription('Otra')
    })

    it('uses the one passed, for the field and for its messages', () => {
      render(<Textarea id="notes" label="Notas" hint="Opcional." />)
      const field = screen.getByRole('textbox')
      expect(field).toHaveAttribute('id', 'notes')
      expect(field).toHaveAttribute('aria-describedby', 'notes-description')
    })
  })

  describe('placeholder', () => {
    it('is passed to the field as it is', () => {
      render(<Textarea label="Notas" placeholder="Qué te dijo el médico" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'Qué te dijo el médico')
    })
  })

  describe('required (state "required")', () => {
    it('makes the field required and adds an asterisk hidden from screen readers', () => {
      render(<Textarea label="Motivo" required />)
      expect(screen.getByRole('textbox', { name: 'Motivo' })).toBeRequired()
      expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('disabled (state "disabled")', () => {
    it('disables the field and stops it from growing', async () => {
      render(<Textarea label="Notas" disabled defaultValue="Control anual." />)
      const field = screen.getByRole('textbox')
      expect(field).toBeDisabled()
      expect(field).toHaveClass('disabled:resize-none')
      await userEvent.type(field, 'x')
      expect(field).toHaveValue('Control anual.')
    })
  })

  describe('onChange, className and ref', () => {
    it('keeps every line that is typed', async () => {
      const onChange = vi.fn()
      render(<Textarea label="Notas" onChange={onChange} />)
      await userEvent.type(screen.getByRole('textbox'), 'Ibuprofeno{Enter}cada 8 horas')
      expect(screen.getByRole('textbox')).toHaveValue('Ibuprofeno\ncada 8 horas')
      expect(onChange).toHaveBeenCalled()
    })

    it('puts className and ref on the <textarea>, not on the whole block', () => {
      const ref = createRef<HTMLTextAreaElement>()
      render(<Textarea ref={ref} label="Notas" className="max-w-width-sm" />)
      const field = screen.getByRole('textbox')
      expect(field).toHaveClass('max-w-width-sm')
      expect(field.parentElement).not.toHaveClass('max-w-width-sm')
      expect(ref.current).toBe(field)
    })
  })
})
