import { useId, type ComponentPropsWithRef, type ComponentType } from 'react'
import { IconAlertCircle, type IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type InputSize = 'sm' | 'md' | 'lg'

/**
 * Every field needs a name a screen reader can read (docs/accesibilidad.md,
 * rule 3): its visible label or, when the design has no room for one, an
 * aria-label or an aria-labelledby. The placeholder is not a name: it vanishes
 * as soon as the person types. TypeScript refuses a field with none of them.
 */
type InputName =
  | { label: string; 'aria-label'?: string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label': string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label'?: string; 'aria-labelledby': string }

export type InputProps = InputOwnProps & InputName

interface InputOwnProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size' | 'aria-label' | 'aria-labelledby'> {
  /** Note below the field. Hidden while the field is invalid. */
  hint?: string
  /** The value is not valid: red border and aria-invalid. Always pair it with errorMessage. */
  invalid?: boolean
  /** What is wrong and how to fix it. Shown below the field while it is invalid. */
  errorMessage?: string
  /** Tabler icon drawn inside the field, before the text. */
  iconStart?: ComponentType<IconProps>
  /** How big the field is. */
  size?: InputSize
}

// Every value comes from the input's component tokens (tokens/tokens.json,
// classes listed in docs/tokens.md). Dark mode needs no classes of its own:
// the tokens change value with the system setting (tokens/README.md).
const SIZES: Record<InputSize, string> = {
  sm: 'h-input-height-sm text-input-font-size-sm leading-input-line-height-sm',
  md: 'h-input-height-md text-input-font-size-md leading-input-line-height-md',
  lg: 'h-input-height-lg text-input-font-size-lg leading-input-line-height-lg',
}

const PADDING_WITHOUT_ICON: Record<InputSize, string> = {
  sm: 'px-input-padding-x-sm',
  md: 'px-input-padding-x-md',
  lg: 'px-input-padding-x-lg',
}

// With an icon, the text starts after the side padding, the icon and the gap
// between them: three tokens added together.
const PADDING_WITH_ICON: Record<InputSize, string> = {
  sm: 'px-input-padding-x-sm pl-[calc(var(--farito-component-input-padding-x-sm)+var(--farito-component-input-icon-size-sm)+var(--farito-component-input-icon-gap))]',
  md: 'px-input-padding-x-md pl-[calc(var(--farito-component-input-padding-x-md)+var(--farito-component-input-icon-size-md)+var(--farito-component-input-icon-gap))]',
  lg: 'px-input-padding-x-lg pl-[calc(var(--farito-component-input-padding-x-lg)+var(--farito-component-input-icon-size-lg)+var(--farito-component-input-icon-gap))]',
}

// The icon starts where the text would, and its size comes from its token.
const ICON_PLACEMENT: Record<InputSize, string> = {
  sm: 'left-input-padding-x-sm size-input-icon-size-sm',
  md: 'left-input-padding-x-md size-input-icon-size-md',
  lg: 'left-input-padding-x-lg size-input-icon-size-lg',
}

/**
 * Text field, with its label, its hint and its error.
 *
 * The error is not signalled by red alone: the text below changes and the
 * field is flagged for assistive technology, so someone who cannot tell
 * colours apart still finds out that something is wrong.
 */
export function Input({
  label,
  hint,
  invalid = false,
  errorMessage,
  iconStart: IconStart,
  size = 'md',
  id,
  className,
  disabled,
  required,
  ...rest
}: InputProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const descriptionId = `${fieldId}-description`
  const hasError = invalid
  // While invalid, the error message replaces the hint.
  const supportText = invalid ? errorMessage : hint

  return (
    <div className="flex w-full flex-col gap-input-gap">
      {label && (
        <label
          htmlFor={fieldId}
          className={cn(
            'text-input-label-font-size leading-input-label-line-height font-input-label-font-weight',
            'text-input-label-text-neutral',
          )}
        >
          {label}
          {required && (
            <span
              className="ml-input-required-margin-left text-input-required-text-neutral-subtle"
              aria-hidden="true"
            >
              *
            </span>
          )}
        </label>
      )}

      <div className="relative">
        {IconStart && (
          <IconStart
            stroke={2}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-1/2 -translate-y-1/2',
              ICON_PLACEMENT[size],
              disabled ? 'text-input-icon-neutral-disabled' : 'text-input-icon-neutral-subtle',
            )}
          />
        )}
        <input
          id={fieldId}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={supportText ? descriptionId : undefined}
          className={cn(
            'w-full rounded-input-radius border-input-border-width-default',
            'bg-input-background-neutral font-input-font-weight text-input-text-neutral transition-colors',
            'placeholder:text-input-placeholder-text-neutral-subtle',
            'focus-visible:outline-input-border-width-focus focus-visible:outline-offset-input-focus-offset',
            'focus-visible:outline-input-border-focus',
            // Double focus ring: the gap in the page colour and a white ring
            // around the outline (docs/accesibilidad.md, rule 2). See Button.
            'focus-visible:shadow-[0_0_0_var(--farito-component-input-focus-offset)_var(--farito-component-input-focus-gap-background-neutral),0_0_0_calc(var(--farito-component-input-focus-offset)_+_2_*_var(--farito-component-input-border-width-focus))_var(--farito-component-input-border-focus-inverted)]',
            'disabled:cursor-not-allowed disabled:bg-input-background-neutral-disabled disabled:text-input-text-neutral-disabled',
            SIZES[size],
            IconStart ? PADDING_WITH_ICON[size] : PADDING_WITHOUT_ICON[size],
            hasError
              ? 'border-input-border-error'
              : 'border-input-border-neutral-strong',
            className,
          )}
          {...rest}
        />
      </div>

      {supportText && (
        <p
          id={descriptionId}
          className={cn(
            'flex items-start gap-input-hint-gap',
            'text-input-hint-font-size leading-input-hint-line-height font-input-hint-font-weight',
            hasError
              ? 'text-input-hint-text-error'
              : 'text-input-hint-text-neutral-subtle',
          )}
        >
          {hasError && (
            <IconAlertCircle
              stroke={2}
              aria-hidden="true"
              className="size-input-hint-icon-size shrink-0 text-input-hint-icon-error"
            />
          )}
          {supportText}
        </p>
      )}
    </div>
  )
}
