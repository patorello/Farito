import { useId, type ComponentPropsWithRef } from 'react'
import { IconAlertCircle } from '@tabler/icons-react'
import { cn } from './cn'

export type TextareaSize = 'sm' | 'md' | 'lg'

/**
 * Every field needs a name a screen reader can read (docs/accesibilidad.md,
 * rule 3): its visible label or, when the design has no room for one, an
 * aria-label or an aria-labelledby. The placeholder is not a name. TypeScript
 * refuses a field with none of them. Same rule as Input.
 */
type TextareaName =
  | { label: string; 'aria-label'?: string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label': string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label'?: string; 'aria-labelledby': string }

export type TextareaProps = TextareaOwnProps & TextareaName

interface TextareaOwnProps
  extends Omit<ComponentPropsWithRef<'textarea'>, 'aria-label' | 'aria-labelledby'> {
  /** Note below the field. Hidden while the field is invalid. */
  hint?: string
  /** The value is not valid: red border and aria-invalid. Always pair it with errorMessage. */
  invalid?: boolean
  /** What is wrong and how to fix it. Shown below the field while it is invalid. */
  errorMessage?: string
  /** How big the text and the padding are. The height comes from rows. */
  size?: TextareaSize
}

// Every value comes from the textarea's component tokens (tokens/tokens.json,
// classes listed in docs/tokens.md). Dark mode needs no classes of its own:
// the tokens change value with the system setting (tokens/README.md).
const SIZES: Record<TextareaSize, string> = {
  sm: 'px-textarea-padding-x-sm py-textarea-padding-y-sm text-textarea-font-size-sm leading-textarea-line-height-sm',
  md: 'px-textarea-padding-x-md py-textarea-padding-y-md text-textarea-font-size-md leading-textarea-line-height-md',
  lg: 'px-textarea-padding-x-lg py-textarea-padding-y-lg text-textarea-font-size-lg leading-textarea-line-height-lg',
}

/**
 * Multi-line text field, with its label, its hint and its error: the notes of
 * a visit, how someone has been feeling.
 *
 * Like Input, the error is not signalled by red alone: the text below changes
 * and the field is flagged for assistive technology.
 */
export function Textarea({
  label,
  hint,
  invalid = false,
  errorMessage,
  size = 'md',
  rows = 4,
  id,
  className,
  disabled,
  required,
  ...rest
}: TextareaProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const descriptionId = `${fieldId}-description`
  // While invalid, the error message replaces the hint.
  const supportText = invalid ? errorMessage : hint

  return (
    <div className="flex w-full flex-col gap-textarea-gap">
      {label && (
        <label
          htmlFor={fieldId}
          className={cn(
            'text-textarea-label-font-size leading-textarea-label-line-height font-textarea-label-font-weight',
            'text-textarea-label-text-neutral',
          )}
        >
          {label}
          {required && (
            <span
              className="ml-textarea-required-margin-left text-textarea-required-text-neutral-subtle"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>
      )}

      <textarea
        id={fieldId}
        rows={rows}
        disabled={disabled}
        required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={supportText ? descriptionId : undefined}
        className={cn(
          'block w-full resize-y rounded-textarea-radius border-textarea-border-width-default',
          'bg-textarea-background-neutral font-textarea-font-weight text-textarea-text-neutral transition-colors',
          'placeholder:text-textarea-placeholder-text-neutral-subtle',
          'focus-visible:outline-textarea-border-width-focus focus-visible:outline-offset-textarea-focus-offset',
          'focus-visible:outline-textarea-border-focus',
          // Double focus ring: the gap in the page colour and a white ring
          // around the outline (docs/accesibilidad.md, rule 2). See Button.
          'focus-visible:shadow-[0_0_0_var(--farito-component-textarea-focus-offset)_var(--farito-component-textarea-focus-gap-background-neutral),0_0_0_calc(var(--farito-component-textarea-focus-offset)_+_2_*_var(--farito-component-textarea-border-width-focus))_var(--farito-component-textarea-border-focus-inverted)]',
          'disabled:cursor-not-allowed disabled:resize-none disabled:bg-textarea-background-neutral-disabled disabled:text-textarea-text-neutral-disabled',
          SIZES[size],
          invalid ? 'border-textarea-border-error' : 'border-textarea-border-neutral-strong',
          className,
        )}
        {...rest}
      />

      {supportText && (
        <p
          id={descriptionId}
          className={cn(
            'flex items-start gap-textarea-hint-gap',
            'text-textarea-hint-font-size leading-textarea-hint-line-height font-textarea-hint-font-weight',
            invalid ? 'text-textarea-hint-text-error' : 'text-textarea-hint-text-neutral-subtle',
          )}
        >
          {invalid && (
            <IconAlertCircle
              stroke={2}
              aria-hidden="true"
              className="size-textarea-hint-icon-size shrink-0 text-textarea-hint-icon-error"
            />
          )}
          {supportText}
        </p>
      )}
    </div>
  )
}
