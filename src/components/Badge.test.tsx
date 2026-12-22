/**
 * Logic tests for Badge (contracts/badge.json): what each prop does. Badge has
 * no states of its own. Keyboard and accessibility checks live in
 * Badge.stories.tsx and run in Storybook.
 */
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { IconCheck } from '@tabler/icons-react'
import { describe, expect, it } from 'vitest'
import { Badge } from '@/components'

describe('Badge', () => {
  describe('children', () => {
    it('is the label, as text that screen readers read', () => {
      render(<Badge>Al día</Badge>)
      expect(screen.getByText('Al día')).toBeInTheDocument()
    })
  })

  describe('variant', () => {
    it('defaults to secondary, the plain grey one', () => {
      render(<Badge>Sin estado</Badge>)
      expect(screen.getByText('Sin estado')).toHaveClass('bg-badge-background-neutral-strong', 'text-badge-text-neutral')
    })

    it.each(['info', 'success', 'warning', 'error'] as const)('%s uses the tokens of its role', (variant) => {
      render(<Badge variant={variant} dot>Estado</Badge>)
      const badge = screen.getByText('Estado')
      expect(badge).toHaveClass(
        `bg-badge-background-${variant}-subtle`,
        `text-badge-text-${variant}`,
        `border-badge-border-${variant}`,
      )
      expect(badge.querySelector('[aria-hidden]')).toHaveClass(`bg-badge-dot-icon-${variant}`)
    })
  })

  describe('size', () => {
    it('defaults to md', () => {
      render(<Badge>Al día</Badge>)
      expect(screen.getByText('Al día')).toHaveClass('h-badge-height-md')
    })

    it.each(['sm', 'md'] as const)('%s sets height, gap and padding', (size) => {
      render(<Badge size={size}>Al día</Badge>)
      expect(screen.getByText('Al día')).toHaveClass(`h-badge-height-${size}`, `gap-badge-gap-${size}`, `px-badge-padding-x-${size}`)
    })
  })

  describe('iconStart', () => {
    it('draws the icon before the label, hidden from screen readers', () => {
      render(<Badge iconStart={IconCheck}>Al día</Badge>)
      const badge = screen.getByText('Al día')
      const icon = badge.querySelector('svg')
      expect(icon).toHaveClass('tabler-icon-check')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(badge.firstChild).toBe(icon)
    })
  })

  describe('dot', () => {
    it('draws a coloured dot before the label, hidden from screen readers', () => {
      render(<Badge dot>Al día</Badge>)
      const dot = screen.getByText('Al día').firstElementChild
      expect(dot).toHaveClass('size-badge-dot-size')
      expect(dot).toHaveAttribute('aria-hidden', 'true')
    })

    it('replaces the icon when both are passed: never two marks before the label', () => {
      render(<Badge dot iconStart={IconCheck}>Al día</Badge>)
      const badge = screen.getByText('Al día')
      expect(badge.querySelector('svg')).toBeNull()
      expect(badge.querySelector('.size-badge-dot-size')).not.toBeNull()
    })

    it('is not drawn by default', () => {
      render(<Badge>Al día</Badge>)
      expect(screen.getByText('Al día').children).toHaveLength(0)
    })
  })

  describe('className and ref', () => {
    it('go on the badge', () => {
      const ref = createRef<HTMLSpanElement>()
      render(<Badge ref={ref} className="ml-space-sm">Al día</Badge>)
      const badge = screen.getByText('Al día')
      expect(badge).toHaveClass('ml-space-sm', 'rounded-badge-radius')
      expect(ref.current).toBe(badge)
    })
  })
})
