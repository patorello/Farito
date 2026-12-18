/**
 * Entry point for the components.
 *
 * Every component and its types, from a single place. The rest of the project
 * imports them from here, through the @/components alias (aliases.ts):
 *   import { Button, Badge } from '@/components'
 *
 * Inside src/components, a component that uses another imports it from its own
 * file ('@/components/Button'), not from here: going through this file would
 * make it import itself.
 */
export { Button } from './Button'
export type { ButtonProps, ButtonSize, ButtonVariant } from './Button'

export { Input } from './Input'
export type { InputProps, InputSize } from './Input'

export { Card } from './Card'
export type { CardProps } from './Card'

export { Badge } from './Badge'
export type { BadgeProps, BadgeSize, BadgeVariant } from './Badge'

export { Textarea } from './Textarea'
export type { TextareaProps, TextareaSize } from './Textarea'

export { Dialog } from './Dialog'
export type { DialogProps } from './Dialog'

export { Toast } from './Toast'
export type { ToastProps, ToastVariant } from './Toast'
