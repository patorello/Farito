import {
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithRef,
  type ReactNode,
  type Ref,
  type RefObject,
  type SyntheticEvent,
} from 'react'
import { IconX } from '@tabler/icons-react'
import { Button } from '@/components/Button'
import { cn } from './cn'

// 'title' is dropped from the dialog props because here it is the heading drawn
// inside the window, not HTML's tooltip attribute (ADR-003). 'open' is dropped
// because the component drives it through showModal() and close(): setting the
// HTML attribute directly would open the window without making it modal.
export interface DialogProps extends Omit<ComponentPropsWithRef<'dialog'>, 'title' | 'open' | 'onClose'> {
  /** Shows the window as a modal while true. */
  open: boolean
  /**
   * The window closed: Esc, the close button or a form with method="dialog".
   * Set open to false here, so the screen and the window agree.
   */
  onClose: (event: SyntheticEvent<HTMLDialogElement>) => void
  /** The window heading. Required: it is also the window's accessible name. */
  title: ReactNode
  /** A line of context below the heading. Read out after the name. */
  description?: ReactNode
  /** Bottom area, for the window's buttons. */
  footer?: ReactNode
  /** Main content. */
  children?: ReactNode
}

/**
 * Modal window: asks for a decision or a piece of data without leaving the
 * screen, and blocks the rest until it closes.
 *
 * Built on HTML's <dialog> opened with showModal(), so the browser does the
 * hard parts: focus moves into the window when it opens, stays inside while
 * it is open, Esc closes it, the page behind cannot be used, and focus goes
 * back to whatever opened it when it closes.
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  footer,
  className,
  children,
  ref,
  ...rest
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  // The prop drives the window; the browser only opens it as a modal through
  // showModal(), never through the open attribute.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={mergeRefs(dialogRef, ref)}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      className={cn(
        // Every value comes from the dialog's component tokens (classes listed
        // in docs/tokens.md). Dark mode needs no classes of its own: the tokens
        // change value with the system setting (tokens/README.md).
        // m-auto centres the window, as the browser does before Tailwind's reset.
        'm-auto max-w-dialog-max-width p-dialog-padding',
        // On narrow screens: the whole width, minus the padding on each side.
        'w-[calc(100%-2*var(--farito-component-dialog-padding))]',
        'rounded-dialog-radius border-dialog-border-width-default border-dialog-border-neutral',
        'bg-dialog-background-neutral shadow-dialog-shadow',
        'backdrop:bg-dialog-backdrop-background-neutral-overlay',
        className,
      )}
      {...rest}
    >
      <div className="flex flex-col gap-dialog-gap">
        <div className="flex items-start justify-between gap-dialog-header-gap">
          <div className="min-w-0">
            <h2
              id={titleId}
              className={cn(
                'text-dialog-title-font-size leading-dialog-title-line-height font-dialog-title-font-weight',
                'text-dialog-title-text-neutral',
              )}
            >
              {title}
            </h2>
            {description && (
              <p
                id={descriptionId}
                className={cn(
                  'mt-dialog-description-margin-top',
                  'text-dialog-description-font-size leading-dialog-description-line-height font-dialog-description-font-weight',
                  'text-dialog-description-text-neutral-subtle',
                )}
              >
                {description}
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconStart={IconX}
            aria-label="Cerrar"
            onClick={() => dialogRef.current?.close()}
          />
        </div>

        {children && (
          <div
            className={cn(
              'text-dialog-body-font-size leading-dialog-body-line-height font-dialog-body-font-weight',
              'text-dialog-body-text-neutral',
            )}
          >
            {children}
          </div>
        )}

        {footer && <div className="flex flex-wrap justify-end gap-dialog-footer-gap">{footer}</div>}
      </div>
    </dialog>
  )
}

/** Gives the element both to the component's own ref and to the caller's. */
function mergeRefs<T>(own: RefObject<T | null>, theirs: Ref<T> | undefined) {
  return (node: T | null) => {
    own.current = node
    if (typeof theirs === 'function') theirs(node)
    else if (theirs) theirs.current = node
  }
}
