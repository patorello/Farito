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

// Every value comes from the button's component tokens (tokens/tokens.json,
// classes listed in docs/tokens.md). The dark: classes still use Tailwind's
// palette: the tokens only have light-mode values for now.
const BASE =
  'inline-flex items-center justify-center gap-button-gap rounded-button-radius font-button-font-weight ' +
  'transition-colors select-none ' +
  'focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-focus-offset ' +
  'focus-visible:outline-button-border-focus ' +
  'disabled:cursor-not-allowed disabled:text-button-text-neutral-disabled ' +
  'dark:disabled:bg-neutral-800 dark:disabled:text-neutral-500'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-button-background-brand text-button-text-brand-inverted ' +
    'hover:bg-button-background-brand-hover active:bg-button-background-brand-pressed ' +
    'disabled:bg-button-background-neutral-disabled ' +
    'dark:bg-blue-600 dark:text-white dark:hover:bg-blue-700 dark:active:bg-blue-800 ' +
    'dark:focus-visible:outline-blue-400',
  secondary:
    'border-button-border-width-default border-button-border-neutral-strong ' +
    'bg-button-background-neutral text-button-text-neutral ' +
    'hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed ' +
    'disabled:bg-button-background-neutral-disabled ' +
    'dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 ' +
    'dark:hover:bg-neutral-800 dark:active:bg-neutral-700 ' +
    'dark:focus-visible:outline-neutral-400',
  // ghost has no background at rest, so it has none when disabled either.
  ghost:
    'text-button-text-neutral ' +
    'hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed ' +
    'disabled:bg-transparent dark:disabled:bg-transparent ' +
    'dark:text-neutral-300 dark:hover:bg-neutral-800 dark:active:bg-neutral-700 ' +
    'dark:focus-visible:outline-neutral-400',
  danger:
    'bg-button-background-error text-button-text-error-inverted ' +
    'hover:bg-button-background-error-hover active:bg-button-background-error-pressed ' +
    'disabled:bg-button-background-neutral-disabled ' +
    'dark:bg-rose-600 dark:text-white dark:hover:bg-rose-500 dark:active:bg-rose-400 ' +
    'dark:focus-visible:outline-rose-400',
}

// The icon has its own tokens. In dark mode it follows the text colour.
const ICON_COLORS: Record<ButtonVariant, string> = {
  primary: 'text-button-icon-brand-inverted',
  secondary: 'text-button-icon-neutral',
  ghost: 'text-button-icon-neutral',
  danger: 'text-button-icon-error-inverted',
}
const ICON_STATES = 'group-disabled:text-button-icon-neutral-disabled dark:text-current dark:group-disabled:text-current'

// Heights have no token yet, so they keep Tailwind's scale.
const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-button-padding-x-sm text-button-font-size-sm leading-button-line-height-sm',
  md: 'h-10 px-button-padding-x-md text-button-font-size-md leading-button-line-height-md',
  lg: 'h-12 px-button-padding-x-lg text-button-font-size-lg leading-button-line-height-lg',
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
  const iconClass = cn(ICON_COLORS[variant], ICON_STATES)

  const iconElement = loading ? (
    <IconLoader2
      size={iconSize}
      stroke={2}
      className={cn('animate-spin', iconClass)}
      aria-hidden="true"
    />
  ) : Icon ? (
    <Icon size={iconSize} stroke={2} aria-hidden="true" className={iconClass} />
  ) : null

  return (
    <button
      type={type}
      disabled={isBlocked}
      aria-busy={loading || undefined}
      className={cn(
        'group',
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
