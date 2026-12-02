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

const TONES: Record<BadgeTone, string> = {
  neutral:
    'bg-neutral-100 text-neutral-700 ring-neutral-200 ' +
    'dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700',
  info:
    'bg-sky-50 text-sky-800 ring-sky-200 ' +
    'dark:bg-sky-950 dark:text-sky-300 dark:ring-sky-900',
  success:
    'bg-emerald-50 text-emerald-800 ring-emerald-200 ' +
    'dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-900',
  warning:
    'bg-amber-50 text-amber-900 ring-amber-200 ' +
    'dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-900',
  danger:
    'bg-rose-50 text-rose-800 ring-rose-200 ' +
    'dark:bg-rose-950 dark:text-rose-300 dark:ring-rose-900',
}

const DOT_COLORS: Record<BadgeTone, string> = {
  neutral: 'bg-neutral-500',
  info: 'bg-sky-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
}

const SIZES: Record<BadgeSize, string> = {
  sm: 'h-5 gap-1 px-2 text-[11px]',
  md: 'h-6 gap-1.5 px-2.5 text-xs',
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
        'inline-flex items-center rounded-full font-medium ring-1 ring-inset',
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
