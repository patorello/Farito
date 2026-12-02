import type { ComponentPropsWithRef, ComponentType } from 'react'
import type { IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
  /** Qué tipo de estado comunica. */
  tone?: BadgeTone
  /** Qué tan grande es. */
  size?: BadgeSize
  /** Icono de Tabler, opcional. */
  icon?: ComponentType<IconProps>
  /** Punto de color a la izquierda del texto. Alternativa al icono. */
  dot?: boolean
}

const TONOS: Record<BadgeTone, string> = {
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

const COLOR_PUNTO: Record<BadgeTone, string> = {
  neutral: 'bg-neutral-500',
  info: 'bg-sky-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
}

const TAMANOS: Record<BadgeSize, string> = {
  sm: 'h-5 gap-1 px-2 text-[11px]',
  md: 'h-6 gap-1.5 px-2.5 text-xs',
}

const TAMANO_ICONO: Record<BadgeSize, number> = { sm: 12, md: 14 }

/**
 * Etiqueta chica que marca un estado.
 *
 * Importante: el color nunca va solo. Toda badge lleva texto, porque mucha
 * gente no distingue bien los colores y porque en una app de salud confundir
 * "al día" con "vencido" no es un detalle estético.
 */
export function Badge({
  tone = 'neutral',
  size = 'md',
  icon: Icono,
  dot = false,
  className,
  children,
  ...resto
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium ring-1 ring-inset',
        'whitespace-nowrap',
        TONOS[tone],
        TAMANOS[size],
        className,
      )}
      {...resto}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn('size-1.5 shrink-0 rounded-full', COLOR_PUNTO[tone])}
        />
      )}
      {!dot && Icono && (
        <Icono
          size={TAMANO_ICONO[size]}
          stroke={2}
          aria-hidden="true"
          className="shrink-0"
        />
      )}
      {children}
    </span>
  )
}
