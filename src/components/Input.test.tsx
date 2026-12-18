/**
 * Logic tests for Input (contracts/input.json): what each prop and each
 * authored state does. Keyboard, focus ring and accessibility checks live in
 * Input.stories.tsx and run in Storybook.
 */
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconMail } from '@tabler/icons-react'
import { describe, expect, it, vi } from 'vitest'
import { Input } from '@/components'

describe('Input', () => {
  describe('label', () => {
    it('is joined to the field, so it is its name and clicking it focuses the field', async () => {
      render(<Input label="Nombre" />)
      const field = screen.getByRole('textbox', { name: 'Nombre' })
      await userEvent.click(screen.getByText('Nombre'))
      expect(field).toHaveFocus()
    })

    it('is not drawn when the name comes from aria-label', () => {
      render(<Input aria-label="Buscar receta" />)
      expect(screen.getByRole('textbox', { name: 'Buscar receta' })).toBeInTheDocument()
      expect(document.querySelector('label')).toBeNull()
    })
  })

  describe('hint', () => {
    it('shows below the field and is read with it (aria-describedby)', () => {
      render(<Input label="Nombre" hint="Como aparece en tu documento." />)
      expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Como aparece en tu documento.')
    })

    it('leaves no aria-describedby pointing at nothing when there is no hint', () => {
      render(<Input label="Nombre" />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('invalid and errorMessage (state "invalid")', () => {
    it('marks the field with aria-invalid and the error border', () => {
      render(<Input label="Email" invalid errorMessage="Falta la arroba." />)
      const field = screen.getByRole('textbox')
      expect(field).toBeInvalid()
      expect(field).toHaveClass('border-input-border-error')
      expect(field).not.toHaveClass('border-input-border-neutral-strong')
    })

    it('joins the error message to the field, in place of the hint', () => {
      render(<Input label="Email" hint="El de siempre." invalid errorMessage="Falta la arroba." />)
      expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Falta la arroba.')
      expect(screen.queryByText('El de siempre.')).not.toBeInTheDocument()
    })

    it('puts a warning icon before the error, hidden from screen readers', () => {
      render(<Input label="Email" invalid errorMessage="Falta la arroba." />)
      const icon = screen.getByText('Falta la arroba.').querySelector('svg')
      expect(icon).toHaveClass('tabler-icon-alert-circle')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })

    it('shows the hint again, with no icon, once it is valid', () => {
      const { rerender } = render(<Input label="Email" hint="El de siempre." invalid errorMessage="Falta la arroba." />)
      rerender(<Input label="Email" hint="El de siempre." errorMessage="Falta la arroba." />)
      const field = screen.getByRole('textbox')
      expect(field).toBeValid()
      expect(field).toHaveAccessibleDescription('El de siempre.')
      expect(screen.getByText('El de siempre.').querySelector('svg')).toBeNull()
    })

    it('shows nothing below an errorMessage while the field is valid', () => {
      render(<Input label="Email" errorMessage="Falta la arroba." />)
      expect(screen.queryByText('Falta la arroba.')).not.toBeInTheDocument()
    })
  })

  describe('iconStart', () => {
    it('draws the icon inside the field, hidden from screen readers, and makes room for it', () => {
      const { rerender } = render(<Input label="Email" />)
      expect(screen.getByRole('textbox').className).not.toMatch(/pl-\[calc/)

      rerender(<Input label="Email" iconStart={IconMail} />)
      const icon = document.querySelector('.tabler-icon-mail')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(screen.getByRole('textbox').className).toMatch(/pl-\[calc\(var\(--farito-component-input-padding-x-md\)/)
    })
  })

  describe('size', () => {
    it('defaults to md', () => {
      render(<Input label="Nombre" />)
      expect(screen.getByRole('textbox')).toHaveClass('h-input-height-md')
    })

    it.each(['sm', 'md', 'lg'] as const)('%s sets height, padding and text', (size) => {
      render(<Input label="Nombre" size={size} iconStart={IconMail} />)
      expect(screen.getByRole('textbox')).toHaveClass(`h-input-height-${size}`, `px-input-padding-x-${size}`, `text-input-font-size-${size}`)
      expect(document.querySelector('svg')).toHaveClass(`size-input-icon-size-${size}`)
    })

    it('is not passed on as the HTML size attribute (ADR-002)', () => {
      render(<Input label="Nombre" size="lg" />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('size')
    })
  })

  describe('id', () => {
    it('is generated when missing, different for each field', () => {
      render(
        <>
          <Input label="Nombre" hint="Uno" />
          <Input label="Apellido" hint="Otro" />
        </>,
      )
      const [first, second] = screen.getAllByRole('textbox')
      expect(first.id).not.toBe('')
      expect(first.id).not.toBe(second.id)
      expect(first).toHaveAccessibleDescription('Uno')
      expect(second).toHaveAccessibleDescription('Otro')
    })

    it('uses the one passed, for the field and for its messages', () => {
      render(<Input id="email" label="Email" hint="El de siempre." />)
      const field = screen.getByRole('textbox', { name: 'Email' })
      expect(field).toHaveAttribute('id', 'email')
      expect(field).toHaveAttribute('aria-describedby', 'email-description')
    })
  })

  describe('type and placeholder', () => {
    it('are passed to the field as they are', () => {
      render(<Input label="Email" type="email" placeholder="tu@email.com" />)
      const field = screen.getByRole('textbox')
      expect(field).toHaveAttribute('type', 'email')
      expect(field).toHaveAttribute('placeholder', 'tu@email.com')
    })
  })

  describe('required (state "required")', () => {
    it('makes the field required and adds an asterisk hidden from screen readers', () => {
      render(<Input label="Nombre" required />)
      expect(screen.getByRole('textbox', { name: 'Nombre' })).toBeRequired()
      expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')
    })

    it('draws no asterisk when the field is optional', () => {
      render(<Input label="Nombre" />)
      expect(screen.queryByText('*')).not.toBeInTheDocument()
    })
  })

  describe('disabled (state "disabled")', () => {
    it('disables the field, so nothing can be typed', async () => {
      render(<Input label="Nombre" disabled defaultValue="Ana" />)
      const field = screen.getByRole('textbox')
      expect(field).toBeDisabled()
      await userEvent.type(field, 'x')
      expect(field).toHaveValue('Ana')
    })

    it('greys the icon too', () => {
      render(<Input label="Email" iconStart={IconMail} disabled />)
      expect(document.querySelector('.tabler-icon-mail')).toHaveClass('text-input-icon-neutral-disabled')
    })
  })

  describe('onChange, className and ref', () => {
    it('reports what is typed', async () => {
      const onChange = vi.fn()
      render(<Input label="Nombre" onChange={onChange} />)
      await userEvent.type(screen.getByRole('textbox'), 'Ana')
      expect(onChange).toHaveBeenCalledTimes(3)
      expect(screen.getByRole('textbox')).toHaveValue('Ana')
    })

    it('puts className and ref on the <input>, not on the whole block', () => {
      const ref = createRef<HTMLInputElement>()
      render(<Input ref={ref} label="Nombre" className="max-w-width-sm" />)
      const field = screen.getByRole('textbox')
      expect(field).toHaveClass('max-w-width-sm')
      expect(field.parentElement).not.toHaveClass('max-w-width-sm')
      expect(ref.current).toBe(field)
    })
  })
})
