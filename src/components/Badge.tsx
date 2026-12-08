import type { ComponentPropsWithRef, ComponentType } from 'react'
import type { IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
  /** Which kind of state it communicates. */
  tone?: BadgeTone
  /** How big it is. */
  size?: BadgeSize
  /** Optional Tabler icon. */
  icon?: ComponentType<IconProps>
  /** Coloured dot to the left of the label. An alternative to the icon. */
  dot?: boolean
}

// Every value comes from the badge's component tokens (tokens/tokens.json,
// classes listed in docs/tokens.md). The dark: classes still use Tailwind's
// palette: the tokens only have light-mode values for now.
const TONES: Record<BadgeTone, string> = {
  neutral:
    'bg-badge-background-neutral-strong text-badge-text-neutral border-badge-border-neutral ' +
    'dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700',
  info:
    'bg-badge-background-info-subtle text-badge-text-info border-badge-border-info ' +
    'dark:bg-sky-950 dark:text-sky-300 dark:border-sky-900',
  success:
    'bg-badge-background-success-subtle text-badge-text-success border-badge-border-success ' +
    'dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-900',
  warning:
    'bg-badge-background-warning-subtle text-badge-text-warning border-badge-border-warning ' +
    'dark:bg-amber-950 dark:text-amber-300 dark:border-amber-900',
  danger:
    'bg-badge-background-error-subtle text-badge-text-error border-badge-border-error ' +
    'dark:bg-rose-950 dark:text-rose-300 dark:border-rose-900',
}

const DOT_COLORS: Record<BadgeTone, string> = {
  neutral: 'bg-badge-dot-icon-neutral-subtle',
  info: 'bg-badge-dot-icon-info',
  success: 'bg-badge-dot-icon-success',
  warning: 'bg-badge-dot-icon-warning',
  danger: 'bg-badge-dot-icon-error',
}

// Heights have no token yet, so they keep Tailwind's scale.
const SIZES: Record<BadgeSize, string> = {
  sm: 'h-5 gap-badge-gap-sm px-badge-padding-x-sm',
  md: 'h-6 gap-badge-gap-md px-badge-padding-x-md',
}

const ICON_SIZES: Record<BadgeSize, number> = { sm: 12, md: 14 }

/**
 * Small label that marks a state.
 *
 * Important: colour never travels alone. Every badge carries text, because
 * plenty of people cannot tell colours apart and because in a health app
 * mixing up "up to date" with "overdue" is not a cosmetic detail.
 */
export function Badge({
  tone = 'neutral',
  size = 'md',
  icon: Icon,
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
        TONES[tone],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn('size-1.5 shrink-0 rounded-full', DOT_COLORS[tone])}
        />
      )}
      {!dot && Icon && (
        <Icon
          size={ICON_SIZES[size]}
          stroke={2}
          aria-hidden="true"
          className="shrink-0"
        />
      )}
      {children}
    </span>
  )
}
