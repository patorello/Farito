import type { ComponentPropsWithRef, ComponentType, ReactNode } from 'react'
import type { IconProps } from '@tabler/icons-react'
import { cn } from './cn'

// 'title' is dropped from the div props because HTML already has an attribute
// by that name (the one that shows a tooltip on hover) and here it means
// something else: the heading drawn inside the card.
export interface CardProps extends Omit<ComponentPropsWithRef<'div'>, 'title'> {
  /** The card heading. */
  title?: ReactNode
  /** A line of context below the heading. */
  description?: ReactNode
  /** Tabler icon shown next to the heading. */
  icon?: ComponentType<IconProps>
  /** Right-hand side of the header: a button, a badge, whatever is needed. */
  action?: ReactNode
  /** Bottom area, separated by a rule. */
  footer?: ReactNode
  /** Heading level, from h2 to h4. Defaults to h3. */
  headingLevel?: 2 | 3 | 4
  /** Main content. */
  children?: ReactNode
}

/**
 * Bordered box that groups related content.
 *
 * Header, body and footer are all optional: a card can be just a heading,
 * just content, or all three.
 *
 * headingLevel exists because the order of a page's headings has to stay
 * coherent for anyone navigating with a screen reader. If the card sits
 * inside a section that already has an h2, its heading should be an h3.
 */
export function Card({
  title,
  description,
  icon: Icon,
  action,
  footer,
  headingLevel = 3,
  className,
  children,
  ...rest
}: CardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4'
  const hasHeader = Boolean(title || description || action)

  return (
    <div
      className={cn(
        'rounded-xl border border-neutral-200 bg-white',
        'dark:border-neutral-800 dark:bg-neutral-900',
        className,
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-4 p-5 pb-0">
          <div className="flex min-w-0 items-start gap-3">
            {Icon && (
              <Icon
                size={20}
                stroke={2}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
              />
            )}
            <div className="min-w-0">
              {title && (
                <Heading className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  {title}
                </Heading>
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
            hasHeader && 'pt-4',
          )}
        >
          {children}
        </div>
      )}

      {footer && (
        <div
          className={cn(
            'border-t border-neutral-200 px-5 py-4 dark:border-neutral-800',
            !children && !hasHeader && 'border-t-0',
          )}
        >
          {footer}
        </div>
      )}
    </div>
  )
}
