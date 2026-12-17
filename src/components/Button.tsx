import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react'
import { IconLoader2, type IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * Every button needs a name a screen reader can read (docs/accesibilidad.md,
 * rule 3): its visible text or, when it is only an icon, an aria-label or an
 * aria-labelledby. TypeScript refuses a button with none of them.
 */
type ButtonName =
  | { children: ReactNode; 'aria-label'?: string; 'aria-labelledby'?: string }
  | { children?: never; 'aria-label': string; 'aria-labelledby'?: string }
  | { children?: never; 'aria-label'?: string; 'aria-labelledby': string }

export type ButtonProps = ButtonOwnProps & ButtonName

interface ButtonOwnProps
  extends Omit<ComponentPropsWithRef<'button'>, 'children' | 'aria-label' | 'aria-labelledby'> {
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
// the tokens change value with the system setting (tokens/README.md).
const BASE =
  'inline-flex items-center justify-center gap-button-gap rounded-button-radius font-button-font-weight ' +
  'transition-colors select-none ' +
  'focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-focus-offset ' +
  'focus-visible:outline-button-border-focus ' +
  // Double focus ring (docs/accesibilidad.md, rule 2): the outline above is
  // the coloured ring; this shadow paints, from the inside out, the gap in the
  // page colour and a white ring around the outline, so the focus shows on
  // any background. Values are the button's tokens, read as CSS variables
  // because a shadow needs several of them at once.
  'focus-visible:shadow-[0_0_0_var(--farito-component-button-focus-offset)_var(--farito-component-button-focus-gap-background-neutral),0_0_0_calc(var(--farito-component-button-focus-offset)_+_2_*_var(--farito-component-button-border-width-focus))_var(--farito-component-button-border-focus-inverted)] ' +
  'disabled:cursor-not-allowed disabled:text-button-text-neutral-disabled ' +
  // While loading the button keeps its focus (aria-disabled instead of
  // disabled), so it looks blocked through aria-disabled as well.
  'aria-disabled:cursor-not-allowed aria-disabled:text-button-text-neutral-disabled'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-button-background-brand text-button-text-brand-inverted ' +
    'hover:bg-button-background-brand-hover active:bg-button-background-brand-pressed ' +
    'disabled:bg-button-background-neutral-disabled aria-disabled:bg-button-background-neutral-disabled',
  secondary:
    'border-button-border-width-default border-button-border-neutral-strong ' +
    'bg-button-background-neutral text-button-text-neutral ' +
    'hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed ' +
    'disabled:bg-button-background-neutral-disabled aria-disabled:bg-button-background-neutral-disabled',
  // ghost has no background at rest, so it has none when disabled either.
  ghost:
    'text-button-text-neutral ' +
    'hover:bg-button-background-neutral-hover active:bg-button-background-neutral-pressed ' +
    'disabled:bg-transparent aria-disabled:bg-transparent',
  danger:
    'bg-button-background-error text-button-text-error-inverted ' +
    'hover:bg-button-background-error-hover active:bg-button-background-error-pressed ' +
    'disabled:bg-button-background-neutral-disabled aria-disabled:bg-button-background-neutral-disabled',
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
 *
 * While `loading`, the button ignores clicks but stays focusable: a keyboard
 * user who pressed it keeps their place instead of being sent back to the top
 * of the page, which is what happens when a focused button becomes disabled.
 *
 * The spinner means something, so it does not travel alone: while loading,
 * the button's name gains "(cargando)" for screen readers
 * (docs/accesibilidad.md, rule 4). Keep the same label while loading.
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
  onClick,
  'aria-label': ariaLabel,
  ...rest
}: ButtonProps) {
  // Loading blocks the button without disabling it, so it keeps the focus.
  const isLoadingBlocked = loading && !disabled
  // The size comes from the class, so the icon's own size attribute is not used.
  const iconClass = cn(
    ICON_SIZES[size],
    ICON_COLORS[variant],
    'group-disabled:text-button-icon-neutral-disabled group-aria-disabled:text-button-icon-neutral-disabled',
  )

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
      disabled={disabled}
      aria-label={loading && ariaLabel ? `${ariaLabel} (cargando)` : ariaLabel}
      aria-disabled={isLoadingBlocked || undefined}
      aria-busy={loading || undefined}
      onClick={(event) => {
        // preventDefault also stops a submit button from sending its form again.
        if (isLoadingBlocked) event.preventDefault()
        else onClick?.(event)
      }}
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
      {/* What the spinner says, for screen readers. An aria-label replaces
          this text, so it gets the same ending above. Parentheses, not a
          comma: browsers put a space around this hidden text, which would
          leave the comma floating ("Guardar , cargando") on a braille line. */}
      {loading && !ariaLabel && <span className="sr-only">{children ? '(cargando)' : 'Cargando'}</span>}
    </button>
  )
}
