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
  /** Tabler icon before the heading. */
  iconStart?: ComponentType<IconProps>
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
  iconStart: IconStart,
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
        // Every value comes from the card's component tokens (classes listed in
        // docs/tokens.md). Dark mode needs no classes of its own: the tokens
        // change value with the system setting (tokens/README.md).
        'rounded-card-radius border-card-border-width-default border-card-border-neutral bg-card-background-neutral',
        className,
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-card-header-gap px-card-padding pt-card-padding">
          <div className="flex min-w-0 items-start gap-card-icon-gap">
            {IconStart && (
              <IconStart
                stroke={2}
                aria-hidden="true"
                className="mt-card-icon-margin-top size-card-icon-size shrink-0 text-card-icon-brand"
              />
            )}
            <div className="min-w-0">
              {title && (
                <Heading className="text-card-title-font-size leading-card-title-line-height font-card-title-font-weight text-card-title-text-neutral">
                  {title}
                </Heading>
              )}
              {description && (
                <p className="mt-card-description-margin-top text-card-description-font-size leading-card-description-line-height font-card-description-font-weight text-card-description-text-neutral-subtle">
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
            'p-card-padding text-card-body-font-size leading-card-body-line-height font-card-body-font-weight',
            'text-card-body-text-neutral',
            hasHeader && 'pt-card-gap',
          )}
        >
          {children}
        </div>
      )}

      {footer && (
        <div
          className={cn(
            'border-card-footer-border-neutral px-card-padding py-card-footer-padding-y',
            // The rule only separates the footer from something above it.
            (Boolean(children) || hasHeader) && 'border-t-card-footer-border-width-default',
          )}
        >
          {footer}
        </div>
      )}
    </div>
  )
}
