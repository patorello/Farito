/**
 * Logic tests for Button (contracts/button.json): what each prop and each
 * authored state does. Keyboard, focus ring and accessibility checks live in
 * Button.stories.tsx and run in Storybook.
 */
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconArrowRight, IconPlus } from '@tabler/icons-react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '@/components'

/** The Tabler icons inside an element, by name: "plus", "loader-2"… */
const iconsIn = (element: HTMLElement) =>
  [...element.querySelectorAll('svg')].map((svg) =>
    [...svg.classList].find((c) => c.startsWith('tabler-icon-'))?.replace('tabler-icon-', ''),
  )

describe('Button', () => {
  describe('children', () => {
    it('is the visible text and the accessible name', () => {
      render(<Button>Guardar</Button>)
      expect(screen.getByRole('button', { name: 'Guardar' })).toHaveTextContent('Guardar')
    })
  })

  describe('variant', () => {
    it('defaults to primary, which paints with the brand tokens', () => {
      render(<Button>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('bg-button-background-brand')
    })

    it.each([
      ['secondary', 'border-button-border-neutral-strong'],
      ['ghost', 'text-button-text-neutral'],
      ['error', 'bg-button-background-error'],
    ] as const)('%s uses its own tokens', (variant, token) => {
      render(<Button variant={variant}>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass(token)
      expect(button).not.toHaveClass('bg-button-background-brand')
    })
  })

  describe('size', () => {
    it('defaults to md', () => {
      render(<Button>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('h-button-height-md')
    })

    it.each(['sm', 'md', 'lg'] as const)('%s sets height, padding, text and icon size', (size) => {
      render(<Button size={size} iconStart={IconPlus}>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveClass(`h-button-height-${size}`, `px-button-padding-x-${size}`, `text-button-font-size-${size}`)
      expect(button.querySelector('svg')).toHaveClass(`size-button-icon-size-${size}`)
    })
  })

  describe('iconStart and iconEnd', () => {
    it('draws iconStart before the text and iconEnd after it', () => {
      render(<Button iconStart={IconPlus} iconEnd={IconArrowRight}>Agregar</Button>)
      const button = screen.getByRole('button')
      expect(iconsIn(button)).toEqual(['plus', 'arrow-right'])
      expect(button.firstChild).toBe(button.querySelector('.tabler-icon-plus'))
      expect(button.lastChild).toBe(button.querySelector('.tabler-icon-arrow-right'))
    })

    it('hides the icons from screen readers: the text already says it', () => {
      render(<Button iconStart={IconPlus}>Agregar</Button>)
      expect(screen.getByRole('button').querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    })

    it('draws no icon when none is passed', () => {
      render(<Button>Guardar</Button>)
      expect(iconsIn(screen.getByRole('button'))).toEqual([])
    })
  })

  describe('isLoading (state "loading")', () => {
    it('blocks the button without disabling it, so it keeps the focus', () => {
      render(<Button isLoading>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button).not.toBeDisabled()
      expect(button).toHaveAttribute('aria-disabled', 'true')
      expect(button).toHaveAttribute('aria-busy', 'true')
    })

    it('ignores clicks', async () => {
      const onClick = vi.fn()
      render(<Button isLoading onClick={onClick}>Guardar</Button>)
      await userEvent.click(screen.getByRole('button'))
      expect(onClick).not.toHaveBeenCalled()
    })

    it('does not send its form again when it is a submit button', async () => {
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <Button type="submit" isLoading>Enviar</Button>
        </form>,
      )
      await userEvent.click(screen.getByRole('button'))
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('adds "(cargando)" to the name, also when it comes from aria-label', () => {
      const { rerender } = render(<Button isLoading>Guardar</Button>)
      // A browser puts a space before the hidden text; jsdom does not, hence \s*.
      expect(screen.getByRole('button', { name: /^Guardar\s*\(cargando\)$/ })).toBeInTheDocument()

      rerender(<Button isLoading iconStart={IconPlus} aria-label="Agregar receta" />)
      expect(screen.getByRole('button', { name: 'Agregar receta (cargando)' })).toBeInTheDocument()
    })

    it('says "Cargando" when the button has no text and no aria-label', () => {
      render(<Button isLoading aria-labelledby="none" />)
      expect(screen.getByRole('button')).toHaveTextContent('Cargando')
    })

    it('puts the spinner in place of iconStart', () => {
      render(<Button isLoading iconStart={IconPlus} iconEnd={IconArrowRight}>Agregar</Button>)
      expect(iconsIn(screen.getByRole('button'))).toEqual(['loader-2', 'arrow-right'])
    })

    it('puts the spinner in place of iconEnd when that is the only icon, so the text does not jump', () => {
      render(<Button isLoading iconEnd={IconArrowRight}>Siguiente</Button>)
      const button = screen.getByRole('button')
      expect(iconsIn(button)).toEqual(['loader-2'])
      // Text first, then the spinner where the arrow was.
      const [text, spinner] = button.childNodes
      expect(text).toHaveTextContent('Siguiente')
      expect(spinner).toHaveClass('tabler-icon-loader-2')
    })

    it('drops the hover and pressed backgrounds while loading', () => {
      const { rerender } = render(<Button>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('enabled:hover:bg-button-background-brand-hover')
      rerender(<Button isLoading>Guardar</Button>)
      expect(screen.getByRole('button')).not.toHaveClass('enabled:hover:bg-button-background-brand-hover')
    })
  })

  describe('disabled (state "disabled")', () => {
    it('disables the button and ignores clicks', async () => {
      const onClick = vi.fn()
      render(<Button disabled onClick={onClick}>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
      await userEvent.click(button)
      expect(onClick).not.toHaveBeenCalled()
    })

    it('wins over isLoading: a disabled button is not marked as busy-blocked', () => {
      render(<Button disabled isLoading>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
      expect(button).not.toHaveAttribute('aria-disabled')
    })
  })

  describe('fullWidth', () => {
    it('takes the full width only when asked', () => {
      const { rerender } = render(<Button>Guardar</Button>)
      expect(screen.getByRole('button')).not.toHaveClass('w-full')
      rerender(<Button fullWidth>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('w-full')
    })
  })

  describe('type', () => {
    it('defaults to "button", so it never sends a form by accident', async () => {
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <Button>Agregar</Button>
        </form>,
      )
      expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
      await userEvent.click(screen.getByRole('button'))
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('sends the form with type="submit"', async () => {
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <Button type="submit">Enviar</Button>
        </form>,
      )
      await userEvent.click(screen.getByRole('button'))
      expect(onSubmit).toHaveBeenCalledOnce()
    })
  })

  describe('onClick', () => {
    it('is called with the original event', async () => {
      const onClick = vi.fn()
      render(<Button onClick={onClick}>Guardar</Button>)
      await userEvent.click(screen.getByRole('button'))
      expect(onClick).toHaveBeenCalledOnce()
      expect(onClick.mock.calls[0][0]).toHaveProperty('type', 'click')
    })
  })

  describe('aria-label and aria-labelledby', () => {
    it('name a button that is only an icon', () => {
      render(
        <>
          <span id="label">Agregar medicación</span>
          <Button iconStart={IconPlus} aria-label="Agregar receta" />
          <Button iconStart={IconPlus} aria-labelledby="label" />
        </>,
      )
      expect(screen.getByRole('button', { name: 'Agregar receta' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Agregar medicación' })).toBeInTheDocument()
    })
  })

  describe('className and ref', () => {
    it('adds classes to the button and hands over the element', () => {
      const ref = createRef<HTMLButtonElement>()
      render(<Button ref={ref} className="mt-space-md">Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('mt-space-md', 'bg-button-background-brand')
      expect(ref.current).toBe(screen.getByRole('button'))
    })
  })
})
