import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react'
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
  IconX,
  type IconProps,
} from '@tabler/icons-react'
import { Button } from '@/components/Button'
import { cn } from './cn'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ToastProps extends ComponentPropsWithRef<'div'> {
  /** What kind of news it is. Picks the colour of the icon and the border. */
  variant?: ToastVariant
  /** Tabler icon before the message. Each variant has its own by default. */
  iconStart?: ComponentType<IconProps>
  /** Shows a close button and is called when it is pressed. */
  onClose?: () => void
  /**
   * The message. Required, and it has to say what happened in words: the
   * colour and the icon are not read out (docs/accesibilidad.md, rule 4).
   */
  children: ReactNode
}

// Every value comes from the toast's component tokens (tokens/tokens.json,
// classes listed in docs/tokens.md). Dark mode needs no classes of its own:
// the tokens change value with the system setting (tokens/README.md).
// The message keeps the neutral text colour in every variant: the colour is
// carried by the icon and the border, so an error informs without alarming.
const VARIANTS: Record<ToastVariant, string> = {
  info: 'bg-toast-background-info-subtle border-toast-border-info',
  success: 'bg-toast-background-success-subtle border-toast-border-success',
  warning: 'bg-toast-background-warning-subtle border-toast-border-warning',
  error: 'bg-toast-background-error-subtle border-toast-border-error',
}

const ICON_COLORS: Record<ToastVariant, string> = {
  info: 'text-toast-icon-info',
  success: 'text-toast-icon-success',
  warning: 'text-toast-icon-warning',
  error: 'text-toast-icon-error',
}

// A different shape per variant, so the kind of news does not depend on colour.
const DEFAULT_ICONS: Record<ToastVariant, ComponentType<IconProps>> = {
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  error: IconAlertCircle,
}

/**
 * Short message about something that just happened: an appointment saved, a
 * results upload that failed.
 *
 * It is a live region, so screen readers announce it without moving the
 * focus: role="status" waits for a pause, role="alert" (only for error)
 * interrupts. It never closes by itself: someone who reads slowly or uses a
 * screen reader needs the time they need (WCAG 2.2.1). Where it appears on
 * the screen and how many stack up is up to the screen.
 */
export function Toast({
  variant = 'info',
  iconStart,
  onClose,
  className,
  children,
  ...rest
}: ToastProps) {
  const Icon = iconStart ?? DEFAULT_ICONS[variant]

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex w-full max-w-toast-max-width items-center gap-toast-gap',
        'px-toast-padding-x py-toast-padding-y',
        'rounded-toast-radius border-toast-border-width-default shadow-toast-shadow',
        'text-toast-font-size leading-toast-line-height font-toast-font-weight text-toast-text-neutral',
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      <Icon stroke={2} aria-hidden="true" className={cn('size-toast-icon-size shrink-0', ICON_COLORS[variant])} />
      <div className="min-w-0 flex-1">{children}</div>
      {onClose && (
        <Button variant="ghost" size="sm" iconStart={IconX} aria-label="Cerrar aviso" onClick={onClose} />
      )}
    </div>
  )
}
