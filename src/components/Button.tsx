import type { ComponentPropsWithRef, ComponentType } from 'react'
import { IconLoader2, type IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Qué peso visual tiene el botón dentro de la pantalla. */
  variant?: ButtonVariant
  /** Qué tan grande es. */
  size?: ButtonSize
  /** Icono de Tabler, opcional. Se pasa el componente, no el elemento: icon={IconPlus} */
  icon?: ComponentType<IconProps>
  /** De qué lado del texto va el icono. */
  iconPosition?: 'left' | 'right'
  /** Muestra un indicador girando y bloquea el botón mientras dura la acción. */
  loading?: boolean
  /** Ocupa todo el ancho disponible. Útil en móvil o dentro de un formulario. */
  fullWidth?: boolean
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium ' +
  'transition-colors select-none ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

const VARIANTES: Record<ButtonVariant, string> = {
  primary:
    'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-900 ' +
    'focus-visible:outline-teal-700 ' +
    'dark:bg-teal-500 dark:text-teal-950 dark:hover:bg-teal-400 dark:active:bg-teal-300 ' +
    'dark:focus-visible:outline-teal-400',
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

const TAMANOS: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}

const TAMANO_ICONO: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 }

/**
 * Botón.
 *
 * Si el botón lleva solo un icono y ningún texto, hay que pasarle
 * aria-label para que un lector de pantalla pueda decir qué hace.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icono,
  iconPosition = 'left',
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  type = 'button',
  ...resto
}: ButtonProps) {
  const bloqueado = disabled || loading
  const medidaIcono = TAMANO_ICONO[size]

  const iconoVisible = loading ? (
    <IconLoader2
      size={medidaIcono}
      stroke={2}
      className="animate-spin"
      aria-hidden="true"
    />
  ) : Icono ? (
    <Icono size={medidaIcono} stroke={2} aria-hidden="true" />
  ) : null

  return (
    <button
      type={type}
      disabled={bloqueado}
      aria-busy={loading || undefined}
      className={cn(
        BASE,
        VARIANTES[variant],
        TAMANOS[size],
        fullWidth && 'w-full',
        className,
      )}
      {...resto}
    >
      {iconPosition === 'left' && iconoVisible}
      {children}
      {iconPosition === 'right' && iconoVisible}
    </button>
  )
}
