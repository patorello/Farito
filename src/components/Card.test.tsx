/**
 * Logic tests for Card (contracts/card.json): what each prop does. Card has no
 * states of its own. Keyboard and accessibility checks live in
 * Card.stories.tsx and run in Storybook.
 */
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { IconPill } from '@tabler/icons-react'
import { describe, expect, it } from 'vitest'
import { Button, Card } from '@/components'

describe('Card', () => {
  describe('title', () => {
    it('is the heading of the card', () => {
      render(<Card title="Medicación de hoy" />)
      expect(screen.getByRole('heading', { name: 'Medicación de hoy' })).toBeInTheDocument()
    })

    it('is not passed on as the HTML title attribute, the hover tooltip (ADR-003)', () => {
      const { container } = render(<Card title="Medicación de hoy" />)
      expect(container.querySelector('[title]')).toBeNull()
    })
  })

  describe('headingLevel', () => {
    it('defaults to h3', () => {
      render(<Card title="Medicación de hoy" />)
      expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Medicación de hoy')
    })

    it.each([2, 3, 4] as const)('h%i when asked', (level) => {
      render(<Card title="Medicación de hoy" headingLevel={level} />)
      expect(screen.getByRole('heading', { level })).toHaveTextContent('Medicación de hoy')
    })
  })

  describe('description', () => {
    it('shows below the title', () => {
      render(<Card title="Medicación de hoy" description="3 tomas pendientes" />)
      const heading = screen.getByRole('heading')
      const description = screen.getByText('3 tomas pendientes')
      expect(heading.compareDocumentPosition(description)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })
  })

  describe('iconStart', () => {
    it('draws the icon before the title, hidden from screen readers', () => {
      render(<Card title="Medicación de hoy" iconStart={IconPill} />)
      const icon = document.querySelector('.tabler-icon-pill')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(icon!.compareDocumentPosition(screen.getByRole('heading'))).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })
  })

  describe('action', () => {
    it('goes in the header, after the title', () => {
      render(<Card title="Turnos" action={<Button size="sm">Ver todos</Button>} />)
      expect(screen.getByRole('heading').compareDocumentPosition(screen.getByRole('button')))
        .toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })
  })

  describe('header', () => {
    it('is not drawn when there is no title, description or action', () => {
      const { container } = render(<Card>Solo contenido</Card>)
      const card = container.firstElementChild!
      expect(card.children).toHaveLength(1)
      expect(card.firstElementChild).toHaveTextContent('Solo contenido')
    })

    it('is drawn with only a description or only an action', () => {
      const { container, rerender } = render(<Card description="Sin título" />)
      expect(container.firstElementChild!.children).toHaveLength(1)
      expect(screen.queryByRole('heading')).toBeNull()
      rerender(<Card action={<Button size="sm">Editar</Button>} />)
      expect(screen.getByRole('button', { name: 'Editar' })).toBeInTheDocument()
    })
  })

  describe('children', () => {
    it('is the body, after the header', () => {
      render(<Card title="Turnos">Jueves 12, 10:30</Card>)
      expect(screen.getByRole('heading').compareDocumentPosition(screen.getByText('Jueves 12, 10:30')))
        .toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })

    it('leaves out the body when there is nothing in it', () => {
      const { container } = render(<Card title="Turnos" />)
      expect(container.firstElementChild!.children).toHaveLength(1)
    })
  })

  describe('footer', () => {
    it('goes at the bottom, separated by a rule from what is above', () => {
      render(<Card title="Turnos" footer="Actualizado hoy">Jueves 12</Card>)
      const footer = screen.getByText('Actualizado hoy')
      expect(footer).toHaveClass('border-t-card-footer-border-width-default')
      expect(screen.getByText('Jueves 12').compareDocumentPosition(footer)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })

    it('has no rule when it is the only part of the card', () => {
      render(<Card footer="Actualizado hoy" />)
      expect(screen.getByText('Actualizado hoy')).not.toHaveClass('border-t-card-footer-border-width-default')
    })
  })

  describe('className and ref', () => {
    it('go on the card', () => {
      const ref = createRef<HTMLDivElement>()
      const { container } = render(<Card ref={ref} className="mt-space-lg" title="Turnos" />)
      expect(container.firstElementChild).toHaveClass('mt-space-lg', 'rounded-card-radius')
      expect(ref.current).toBe(container.firstElementChild)
    })
  })
})
