import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react'
import type { IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type BadgeVariant = 'secondary' | 'info' | 'success' | 'warning' | 'error'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
  /** Which kind of state it communicates. secondary is the plain grey one. */
  variant?: BadgeVariant
  /** How big it is. */
  size?: BadgeSize
  /** Tabler icon before the label. */
  iconStart?: ComponentType<IconProps>
  /** Coloured dot before the label. An alternative to the icon. */
  dot?: boolean
  /**
   * The label. Required: the icon and the dot are hidden from screen readers,
   * so without text a badge would say nothing (docs/accesibilidad.md, rule 4).
   */
  children: ReactNode
}

// Every value comes from the badge's component tokens (tokens/tokens.json,
// classes listed in docs/tokens.md). Dark mode needs no classes of its own:
// the tokens change value with the system setting (tokens/README.md).
const VARIANTS: Record<BadgeVariant, string> = {
  secondary: 'bg-badge-background-neutral-strong text-badge-text-neutral border-badge-border-neutral',
  info: 'bg-badge-background-info-subtle text-badge-text-info border-badge-border-info',
  success: 'bg-badge-background-success-subtle text-badge-text-success border-badge-border-success',
  warning: 'bg-badge-background-warning-subtle text-badge-text-warning border-badge-border-warning',
  error: 'bg-badge-background-error-subtle text-badge-text-error border-badge-border-error',
}

const DOT_COLORS: Record<BadgeVariant, string> = {
  secondary: 'bg-badge-dot-icon-neutral-subtle',
  info: 'bg-badge-dot-icon-info',
  success: 'bg-badge-dot-icon-success',
  warning: 'bg-badge-dot-icon-warning',
  error: 'bg-badge-dot-icon-error',
}

const SIZES: Record<BadgeSize, string> = {
  sm: 'h-badge-height-sm gap-badge-gap-sm px-badge-padding-x-sm',
  md: 'h-badge-height-md gap-badge-gap-md px-badge-padding-x-md',
}

/**
 * Small label that marks a state.
 *
 * Important: colour never travels alone. Every badge carries text, because
 * plenty of people cannot tell colours apart and because in a health app
 * mixing up "up to date" with "overdue" is not a cosmetic detail.
 */
export function Badge({
  variant = 'secondary',
  size = 'md',
  iconStart: IconStart,
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-badge-radius border-badge-border-width-default',
        'text-badge-font-size leading-badge-line-height font-badge-font-weight',
        'whitespace-nowrap',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn('size-badge-dot-size shrink-0 rounded-badge-dot-radius', DOT_COLORS[variant])}
        />
      )}
      {!dot && IconStart && (
        <IconStart
          stroke={2}
          aria-hidden="true"
          className="size-badge-icon-size shrink-0"
        />
      )}
      {children}
    </span>
  )
}
