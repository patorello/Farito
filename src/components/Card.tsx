import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react'
import type { IconProps } from '@tabler/icons-react'
import { cn } from './cn'

// Se excluye 'title' del div porque el HTML ya tiene un atributo con ese
// nombre (el que muestra un globito al pasar el ratón) y aquí significa otra
// cosa: el título que se dibuja dentro de la tarjeta.
export interface CardProps extends Omit<ComponentPropsWithRef<'div'>, 'title'> {
  /** Título de la tarjeta. */
  title?: ReactNode
  /** Línea de contexto debajo del título. */
  description?: ReactNode
  /** Icono de Tabler que acompaña al título. */
  icon?: ComponentType<IconProps>
  /** Zona de la derecha de la cabecera: un botón, una etiqueta, lo que haga falta. */
  action?: ReactNode
  /** Zona de abajo, separada por una línea. */
  footer?: ReactNode
  /** Nivel del título, del h2 al h4. Por defecto h3. */
  headingLevel?: 2 | 3 | 4
  /** Contenido principal. */
  children?: ReactNode
}

/**
 * Caja con borde que agrupa contenido relacionado.
 *
 * La cabecera, el cuerpo y el pie son todos opcionales: una tarjeta puede ser
 * solo un título, solo contenido, o las tres cosas.
 *
 * headingLevel existe porque el orden de los títulos de una página tiene que
 * ser coherente para quien navega con lector de pantalla. Si la tarjeta va
 * dentro de una sección que ya tiene un h2, su título debería ser un h3.
 */
export function Card({
  title,
  description,
  icon: Icono,
  action,
  footer,
  headingLevel = 3,
  className,
  children,
  ...resto
}: CardProps) {
  const Titulo = `h${headingLevel}` as 'h2' | 'h3' | 'h4'
  const hayCabecera = Boolean(title || description || action)

  return (
    <div
      className={cn(
        'rounded-xl border border-neutral-200 bg-white',
        'dark:border-neutral-800 dark:bg-neutral-900',
        className,
      )}
      {...resto}
    >
      {hayCabecera && (
        <div className="flex items-start justify-between gap-4 p-5 pb-0">
          <div className="flex min-w-0 items-start gap-3">
            {Icono && (
              <Icono
                size={20}
                stroke={2}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
              />
            )}
            <div className="min-w-0">
              {title && (
                <Titulo className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  {title}
                </Titulo>
              )}
              {description && (
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {description}
                </p>
              )}
            </div>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      {children && (
        <div
          className={cn(
            'p-5 text-sm text-neutral-700 dark:text-neutral-300',
            hayCabecera && 'pt-4',
          )}
        >
          {children}
        </div>
      )}

      {footer && (
        <div
          className={cn(
            'border-t border-neutral-200 px-5 py-4 dark:border-neutral-800',
            !children && !hayCabecera && 'border-t-0',
          )}
        >
          {footer}
        </div>
      )}
    </div>
  )
}
