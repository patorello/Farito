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
// classes listed in docs/tokens.md). Dark mode needs no classes of its own:
// the tokens change value with the system setting (ADR-002).
const BASE =
  'inline-flex items-center justify-center gap-button-gap rounded-button-radius font-button-font-weight ' +
  'transition-colors select-none ' +
  'focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-focus-offset ' +
  'focus-visible:outline-button-border-focus ' +
  'disabled:cursor-not-allowed disabled:text-button-text-neutral-disabled'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-button-background-brand text-button-text-brand-inverted ' +
    'hover:bg-button-background-brand-hover active:bg-button-background-brand-pressed ' +
    'disabled:bg-button-background-neutral-disabled',
  secondary:
    'border-button-border-width-default border-button-border-neutral-strong ' +
    'bg-button-background-neutral text-button-text-neutral ' +
    'hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed ' +
    'disabled:bg-button-background-neutral-disabled',
  // ghost has no background at rest, so it has none when disabled either.
  ghost:
    'text-button-text-neutral ' +
    'hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed ' +
    'disabled:bg-transparent',
  danger:
    'bg-button-background-error text-button-text-error-inverted ' +
    'hover:bg-button-background-error-hover active:bg-button-background-error-pressed ' +
    'disabled:bg-button-background-neutral-disabled',
}

const ICON_COLORS: Record<ButtonVariant, string> = {
  primary: 'text-button-icon-brand-inverted',
  secondary: 'text-button-icon-neutral',
  ghost: 'text-button-icon-neutral',
  danger: 'text-button-icon-error-inverted',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-button-height-sm px-button-padding-x-sm text-button-font-size-sm leading-button-line-height-sm',
  md: 'h-button-height-md px-button-padding-x-md text-button-font-size-md leading-button-line-height-md',
  lg: 'h-button-height-lg px-button-padding-x-lg text-button-font-size-lg leading-button-line-height-lg',
}

const ICON_SIZES: Record<ButtonSize, string> = {
  sm: 'size-button-icon-size-sm',
  md: 'size-button-icon-size-md',
  lg: 'size-button-icon-size-lg',
}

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
  // The size comes from the class, so the icon's own size attribute is not used.
  const iconClass = cn(ICON_SIZES[size], ICON_COLORS[variant], 'group-disabled:text-button-icon-neutral-disabled')

  const iconElement = loading ? (
    <IconLoader2
      stroke={2}
      className={cn('animate-spin', iconClass)}
      aria-hidden="true"
    />
  ) : Icon ? (
    <Icon stroke={2} aria-hidden="true" className={iconClass} />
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
