import { useId, type ComponentPropsWithRef, type ComponentType } from 'react'
import { IconAlertCircle, type IconProps } from '@tabler/icons-react'
import { cn } from './cn'

export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  /** Text above the field saying what goes in it. */
  label?: string
  /** Note below the field. Hidden while there is an error. */
  hint?: string
  /** Error message. When present, the field is flagged as invalid. */
  error?: string
  /** Tabler icon drawn inside the field, on the left. */
  icon?: ComponentType<IconProps>
  /** How big the field is. */
  size?: InputSize
}

const SIZES: Record<InputSize, string> = {
  sm: 'h-8 text-sm',
  md: 'h-10 text-sm',
  lg: 'h-12 text-base',
}

const PADDING_WITHOUT_ICON: Record<InputSize, string> = {
  sm: 'px-2.5',
  md: 'px-3',
  lg: 'px-4',
}

const PADDING_WITH_ICON: Record<InputSize, string> = {
  sm: 'pl-8 pr-2.5',
  md: 'pl-10 pr-3',
  lg: 'pl-11 pr-4',
}

const ICON_OFFSETS: Record<InputSize, string> = {
  sm: 'left-2.5',
  md: 'left-3',
  lg: 'left-4',
}

const ICON_SIZES: Record<InputSize, number> = { sm: 14, md: 16, lg: 18 }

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
  error,
  icon: Icon,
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
  const hasError = Boolean(error)
  const supportText = error ?? hint

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={fieldId}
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
        {Icon && (
          <Icon
            size={ICON_SIZES[size]}
            stroke={2}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-1/2 -translate-y-1/2 text-neutral-400',
              ICON_OFFSETS[size],
              disabled && 'opacity-50',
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
            'w-full rounded-lg border bg-white text-neutral-900 transition-colors',
            'placeholder:text-neutral-400',
            'focus-visible:outline-2 focus-visible:outline-offset-2',
            'disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:opacity-60',
            'dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500',
            'dark:disabled:bg-neutral-950',
            SIZES[size],
            Icon ? PADDING_WITH_ICON[size] : PADDING_WITHOUT_ICON[size],
            hasError
              ? 'border-rose-500 focus-visible:outline-rose-600 dark:border-rose-500 dark:focus-visible:outline-rose-400'
              : 'border-neutral-300 focus-visible:outline-teal-600 dark:border-neutral-700 dark:focus-visible:outline-teal-400',
            className,
          )}
          {...rest}
        />
      </div>

      {supportText && (
        <p
          id={descriptionId}
          className={cn(
            'flex items-start gap-1 text-xs',
            hasError
              ? 'text-rose-700 dark:text-rose-400'
              : 'text-neutral-500 dark:text-neutral-400',
          )}
        >
          {hasError && (
            <IconAlertCircle
              size={14}
              stroke={2}
              aria-hidden="true"
              className="mt-px shrink-0"
            />
          )}
          {supportText}
        </p>
      )}
    </div>
  )
}
