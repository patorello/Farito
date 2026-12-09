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

// Every value comes from the input's component tokens (tokens/tokens.json,
// classes listed in docs/tokens.md). The dark: classes still use Tailwind's
// palette: the tokens only have light-mode values for now. Heights and icon
// sizes have no token yet, so they keep Tailwind's scale.
const SIZES: Record<InputSize, string> = {
  sm: 'h-8 text-input-font-size-sm leading-input-line-height-sm',
  md: 'h-10 text-input-font-size-md leading-input-line-height-md',
  lg: 'h-12 text-input-font-size-lg leading-input-line-height-lg',
}

const PADDING_WITHOUT_ICON: Record<InputSize, string> = {
  sm: 'px-input-padding-x-sm',
  md: 'px-input-padding-x-md',
  lg: 'px-input-padding-x-lg',
}

// With an icon, the text starts after the side padding, the icon and the gap
// between them. The icon size is the one in ICON_SIZES.
const PADDING_WITH_ICON: Record<InputSize, string> = {
  sm: 'px-input-padding-x-sm pl-[calc(var(--farito-component-input-padding-x-sm)+14px+var(--farito-component-input-icon-gap))]',
  md: 'px-input-padding-x-md pl-[calc(var(--farito-component-input-padding-x-md)+16px+var(--farito-component-input-icon-gap))]',
  lg: 'px-input-padding-x-lg pl-[calc(var(--farito-component-input-padding-x-lg)+18px+var(--farito-component-input-icon-gap))]',
}

const ICON_OFFSETS: Record<InputSize, string> = {
  sm: 'left-input-padding-x-sm',
  md: 'left-input-padding-x-md',
  lg: 'left-input-padding-x-lg',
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
    <div className="flex w-full flex-col gap-input-gap">
      {label && (
        <label
          htmlFor={fieldId}
          className={cn(
            'text-input-label-font-size leading-input-label-line-height font-input-label-font-weight',
            'text-input-label-text-neutral dark:text-neutral-100',
          )}
        >
          {label}
          {required && (
            <span
              className="ml-0.5 text-input-required-text-neutral-subtle dark:text-neutral-400"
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
              'pointer-events-none absolute top-1/2 -translate-y-1/2',
              ICON_OFFSETS[size],
              disabled
                ? 'text-input-icon-neutral-disabled dark:text-neutral-600'
                : 'text-input-icon-neutral-subtle dark:text-neutral-400',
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
            'disabled:cursor-not-allowed disabled:bg-input-background-neutral-disabled disabled:text-input-text-neutral-disabled',
            'dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500',
            'dark:disabled:bg-neutral-950 dark:disabled:text-neutral-500',
            SIZES[size],
            Icon ? PADDING_WITH_ICON[size] : PADDING_WITHOUT_ICON[size],
            hasError
              ? 'border-input-border-error dark:border-rose-500 dark:focus-visible:outline-rose-400'
              : 'border-input-border-neutral-strong dark:border-neutral-700 dark:focus-visible:outline-blue-400',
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
              ? 'text-input-hint-text-error dark:text-rose-400'
              : 'text-input-hint-text-neutral-subtle dark:text-neutral-400',
          )}
        >
          {hasError && (
            <IconAlertCircle
              size={14}
              stroke={2}
              aria-hidden="true"
              className="mt-px shrink-0 text-input-hint-icon-error dark:text-current"
            />
          )}
          {supportText}
        </p>
      )}
    </div>
  )
}
