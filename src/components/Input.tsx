import { useId, type ComponentPropsWithRef, type ComponentType } from 'react'
import { IconAlertCircle, type IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  /** Texto que va encima del campo y dice qué se escribe ahí. */
  label?: string
  /** Aclaración debajo del campo. Se oculta cuando hay un error. */
  hint?: string
  /** Mensaje de error. Si viene, el campo se marca como inválido. */
  error?: string
  /** Icono de Tabler que se dibuja dentro del campo, a la izquierda. */
  icon?: ComponentType<IconProps>
  /** Qué tan grande es el campo. */
  size?: InputSize
}

const TAMANOS: Record<InputSize, string> = {
  sm: 'h-8 text-sm',
  md: 'h-10 text-sm',
  lg: 'h-12 text-base',
}

const PADDING_SIN_ICONO: Record<InputSize, string> = {
  sm: 'px-2.5',
  md: 'px-3',
  lg: 'px-4',
}

const PADDING_CON_ICONO: Record<InputSize, string> = {
  sm: 'pl-8 pr-2.5',
  md: 'pl-10 pr-3',
  lg: 'pl-11 pr-4',
}

const POSICION_ICONO: Record<InputSize, string> = {
  sm: 'left-2.5',
  md: 'left-3',
  lg: 'left-4',
}

const TAMANO_ICONO: Record<InputSize, number> = { sm: 14, md: 16, lg: 18 }

/**
 * Campo de texto, con su etiqueta, su aclaración y su error.
 *
 * El error no se marca solo con color rojo: también cambia el texto de abajo
 * y se avisa por accesibilidad, para que alguien que no distingue colores
 * igual se entere de que algo está mal.
 */
export function Input({
  label,
  hint,
  error,
  icon: Icono,
  size = 'md',
  id,
  className,
  disabled,
  required,
  ...resto
}: InputProps) {
  const idAutomatico = useId()
  const idCampo = id ?? idAutomatico
  const idAyuda = `${idCampo}-ayuda`
  const hayError = Boolean(error)
  const textoDeApoyo = error ?? hint

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={idCampo}
          className={cn(
            'text-sm font-medium text-neutral-900 dark:text-neutral-100',
            disabled && 'opacity-50',
          )}
        >
          {label}
          {required && (
            <span
              className="ml-0.5 text-rose-600 dark:text-rose-400"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>
      )}

      <div className="relative">
        {Icono && (
          <Icono
            size={TAMANO_ICONO[size]}
            stroke={2}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-1/2 -translate-y-1/2 text-neutral-400',
              POSICION_ICONO[size],
              disabled && 'opacity-50',
            )}
          />
        )}
        <input
          id={idCampo}
          disabled={disabled}
          required={required}
          aria-invalid={hayError || undefined}
          aria-describedby={textoDeApoyo ? idAyuda : undefined}
          className={cn(
            'w-full rounded-lg border bg-white text-neutral-900 transition-colors',
            'placeholder:text-neutral-400',
            'focus-visible:outline-2 focus-visible:outline-offset-2',
            'disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:opacity-60',
            'dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500',
            'dark:disabled:bg-neutral-950',
            TAMANOS[size],
            Icono ? PADDING_CON_ICONO[size] : PADDING_SIN_ICONO[size],
            hayError
              ? 'border-rose-500 focus-visible:outline-rose-600 dark:border-rose-500 dark:focus-visible:outline-rose-400'
              : 'border-neutral-300 focus-visible:outline-teal-600 dark:border-neutral-700 dark:focus-visible:outline-teal-400',
            className,
          )}
          {...resto}
        />
      </div>

      {textoDeApoyo && (
        <p
          id={idAyuda}
          className={cn(
            'flex items-start gap-1 text-xs',
            hayError
              ? 'text-rose-700 dark:text-rose-400'
              : 'text-neutral-500 dark:text-neutral-400',
          )}
        >
          {hayError && (
            <IconAlertCircle
              size={14}
              stroke={2}
              aria-hidden="true"
              className="mt-px shrink-0"
            />
          )}
          {textoDeApoyo}
        </p>
      )}
    </div>
  )
}
