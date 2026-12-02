import type { ComponentPropsWithRef, ComponentType } from 'react'
import { IconLoader2, type IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** How much visual weight the button carries on the screen. */
  variant?: ButtonVariant
  /** How big it is. */
  size?: ButtonSize
  /** Optional Tabler icon. Pass the component, not the element: icon={IconPlus} */
  icon?: ComponentType<IconProps>
  /** Which side of the label the icon sits on. */
  iconPosition?: 'left' | 'right'
  /** Shows a spinner and blocks the button while the action is running. */
  loading?: boolean
  /** Takes up the full available width. Useful on mobile or inside a form. */
  fullWidth?: boolean
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium ' +
  'transition-colors select-none ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

const VARIANTS: Record<ButtonVariant, string> = {
  // blue-600 and not blue-500: white text on blue-500 only reaches 3.76:1,
  // below the 4.5:1 WCAG AA asks for. blue-600 reaches 5.25:1.
  // The same scale is used in dark mode so the text stays white, as asked.
  primary:
    'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 ' +
    'focus-visible:outline-blue-600 ' +
    'dark:bg-blue-600 dark:text-white dark:hover:bg-blue-700 dark:active:bg-blue-800 ' +
    'dark:focus-visible:outline-blue-400',
  secondary:
    'border border-neutral-300 bg-white text-neutral-900 ' +
    'hover:bg-neutral-50 active:bg-neutral-100 ' +
    'focus-visible:outline-neutral-500 ' +
    'dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 ' +
    'dark:hover:bg-neutral-800 dark:active:bg-neutral-700 ' +
    'dark:focus-visible:outline-neutral-400',
  ghost:
    'text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200 ' +
    'focus-visible:outline-neutral-500 ' +
    'dark:text-neutral-300 dark:hover:bg-neutral-800 dark:active:bg-neutral-700 ' +
    'dark:focus-visible:outline-neutral-400',
  danger:
    'bg-rose-700 text-white hover:bg-rose-800 active:bg-rose-900 ' +
    'focus-visible:outline-rose-700 ' +
    'dark:bg-rose-600 dark:text-white dark:hover:bg-rose-500 dark:active:bg-rose-400 ' +
    'dark:focus-visible:outline-rose-400',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}

const ICON_SIZES: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 }

/**
 * Button.
 *
 * When the button holds only an icon and no label, pass aria-label so a
 * screen reader can tell what it does.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const isBlocked = disabled || loading
  const iconSize = ICON_SIZES[size]

  const iconElement = loading ? (
    <IconLoader2
      size={iconSize}
      stroke={2}
      className="animate-spin"
      aria-hidden="true"
    />
  ) : Icon ? (
    <Icon size={iconSize} stroke={2} aria-hidden="true" />
  ) : null

  return (
    <button
      type={type}
      disabled={isBlocked}
      aria-busy={loading || undefined}
      className={cn(
        BASE,
        VARIANTS[variant],
        SIZES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {iconPosition === 'left' && iconElement}
      {children}
      {iconPosition === 'right' && iconElement}
    </button>
  )
}
