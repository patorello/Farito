# Tokens y clases de Tailwind

> Generado por scripts/build-tokens.mjs desde tokens/tokens.json. No se edita a mano: se cambia tokens/tokens.json y se corre npm run tokens.

Cada token semántico y de componente tiene una clase de Tailwind. Esta tabla dice cuál. Los componentes usan las clases de **sus tokens de componente**; las de los semánticos quedan para lo que todavía no es un componente.

## Cómo se forma el nombre de una clase

Es la utilidad de Tailwind seguida del nombre del token, con guiones en vez de puntos.

| Token | Clase | Ejemplo |
|---|---|---|
| `color.background.*` | `bg-` + el nombre sin `color.` | `color.background.brand` → `bg-background-brand` |
| `color.text.*` y `color.icon.*` | `text-` + el nombre sin `color.` | `color.icon.neutral` → `text-icon-neutral` |
| `color.border.*` | `border-` + el nombre sin `color.`; el de foco, `outline-` | `color.border.neutral` → `border-border-neutral` |
| `typography.*` | `text-` + el estilo: pone tamaño, interlineado y peso a la vez. Por separado, `leading-` y `font-` | `typography.heading` → `text-heading` |
| `space.*` | Cualquier utilidad de espacio + el nombre: `p-`, `px-`, `m-`, `gap-`… | `space.md` → `p-space-md`, `gap-space-md` |
| `radius.*` | `rounded-` + el nombre | `radius.md` → `rounded-radius-md` |
| `border-width.*` | `border-width-` + la talla | `border-width.default` → `border-width-default` |
| `elevation.*` | `shadow-` + el nombre | `elevation.md` → `shadow-elevation-md` |
| De componente | La utilidad de lo que decide + el nombre entero del token | `button.background.brand` → `bg-button-background-brand` |

En los de componente, la utilidad sale de la propiedad: `padding-x` → `px-`, `gap` → `gap-`, `radius` → `rounded-`, `focus-offset` → `outline-offset-`, `font-size` → `text-`, `line-height` → `leading-`, `font-weight` → `font-`, el grosor de borde → `border-` y el del contorno de foco → `outline-`. Los colores, por el elemento: fondo → `bg-`, texto e icono → `text-`, borde → `border-` y foco → `outline-`. El punto de la etiqueta es un círculo relleno, así que usa `bg-`.

La tabla da una clase por token, pero las variantes de Tailwind funcionan con todas: `hover:bg-button-background-brand-hover`, `placeholder:text-input-placeholder-text-neutral-subtle`, `border-t-card-footer-border-width-default`.

**Dos reglas que comprueba el generador cada vez que corre:** ninguna clase se llama igual que una que ya trae Tailwind, y ninguna toca sus escalas: `bg-blue-600`, `p-4` o `rounded-lg` siguen siendo exactamente lo que eran.

## Semánticos

### Color

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `color.background.neutral` | `bg-background-neutral` | `--farito-semantic-color-background-neutral` |
| `color.background.neutral.subtle` | `bg-background-neutral-subtle` | `--farito-semantic-color-background-neutral-subtle` |
| `color.background.neutral.strong` | `bg-background-neutral-strong` | `--farito-semantic-color-background-neutral-strong` |
| `color.background.neutral.inverted` | `bg-background-neutral-inverted` | `--farito-semantic-color-background-neutral-inverted` |
| `color.background.neutral.hover` | `bg-background-neutral-hover` | `--farito-semantic-color-background-neutral-hover` |
| `color.background.neutral.pressed` | `bg-background-neutral-pressed` | `--farito-semantic-color-background-neutral-pressed` |
| `color.background.neutral.disabled` | `bg-background-neutral-disabled` | `--farito-semantic-color-background-neutral-disabled` |
| `color.background.brand` | `bg-background-brand` | `--farito-semantic-color-background-brand` |
| `color.background.brand.subtle` | `bg-background-brand-subtle` | `--farito-semantic-color-background-brand-subtle` |
| `color.background.brand.hover` | `bg-background-brand-hover` | `--farito-semantic-color-background-brand-hover` |
| `color.background.brand.pressed` | `bg-background-brand-pressed` | `--farito-semantic-color-background-brand-pressed` |
| `color.background.info` | `bg-background-info` | `--farito-semantic-color-background-info` |
| `color.background.info.subtle` | `bg-background-info-subtle` | `--farito-semantic-color-background-info-subtle` |
| `color.background.success` | `bg-background-success` | `--farito-semantic-color-background-success` |
| `color.background.success.subtle` | `bg-background-success-subtle` | `--farito-semantic-color-background-success-subtle` |
| `color.background.warning` | `bg-background-warning` | `--farito-semantic-color-background-warning` |
| `color.background.warning.subtle` | `bg-background-warning-subtle` | `--farito-semantic-color-background-warning-subtle` |
| `color.background.error` | `bg-background-error` | `--farito-semantic-color-background-error` |
| `color.background.error.subtle` | `bg-background-error-subtle` | `--farito-semantic-color-background-error-subtle` |
| `color.background.error.hover` | `bg-background-error-hover` | `--farito-semantic-color-background-error-hover` |
| `color.background.error.pressed` | `bg-background-error-pressed` | `--farito-semantic-color-background-error-pressed` |
| `color.text.neutral` | `text-text-neutral` | `--farito-semantic-color-text-neutral` |
| `color.text.neutral.subtle` | `text-text-neutral-subtle` | `--farito-semantic-color-text-neutral-subtle` |
| `color.text.neutral.inverted` | `text-text-neutral-inverted` | `--farito-semantic-color-text-neutral-inverted` |
| `color.text.neutral.disabled` | `text-text-neutral-disabled` | `--farito-semantic-color-text-neutral-disabled` |
| `color.text.brand` | `text-text-brand` | `--farito-semantic-color-text-brand` |
| `color.text.brand.inverted` | `text-text-brand-inverted` | `--farito-semantic-color-text-brand-inverted` |
| `color.text.info` | `text-text-info` | `--farito-semantic-color-text-info` |
| `color.text.info.inverted` | `text-text-info-inverted` | `--farito-semantic-color-text-info-inverted` |
| `color.text.success` | `text-text-success` | `--farito-semantic-color-text-success` |
| `color.text.success.inverted` | `text-text-success-inverted` | `--farito-semantic-color-text-success-inverted` |
| `color.text.warning` | `text-text-warning` | `--farito-semantic-color-text-warning` |
| `color.text.warning.inverted` | `text-text-warning-inverted` | `--farito-semantic-color-text-warning-inverted` |
| `color.text.error` | `text-text-error` | `--farito-semantic-color-text-error` |
| `color.text.error.inverted` | `text-text-error-inverted` | `--farito-semantic-color-text-error-inverted` |
| `color.icon.neutral` | `text-icon-neutral` | `--farito-semantic-color-icon-neutral` |
| `color.icon.neutral.subtle` | `text-icon-neutral-subtle` | `--farito-semantic-color-icon-neutral-subtle` |
| `color.icon.neutral.inverted` | `text-icon-neutral-inverted` | `--farito-semantic-color-icon-neutral-inverted` |
| `color.icon.neutral.disabled` | `text-icon-neutral-disabled` | `--farito-semantic-color-icon-neutral-disabled` |
| `color.icon.brand` | `text-icon-brand` | `--farito-semantic-color-icon-brand` |
| `color.icon.brand.inverted` | `text-icon-brand-inverted` | `--farito-semantic-color-icon-brand-inverted` |
| `color.icon.info` | `text-icon-info` | `--farito-semantic-color-icon-info` |
| `color.icon.info.inverted` | `text-icon-info-inverted` | `--farito-semantic-color-icon-info-inverted` |
| `color.icon.success` | `text-icon-success` | `--farito-semantic-color-icon-success` |
| `color.icon.success.inverted` | `text-icon-success-inverted` | `--farito-semantic-color-icon-success-inverted` |
| `color.icon.warning` | `text-icon-warning` | `--farito-semantic-color-icon-warning` |
| `color.icon.warning.inverted` | `text-icon-warning-inverted` | `--farito-semantic-color-icon-warning-inverted` |
| `color.icon.error` | `text-icon-error` | `--farito-semantic-color-icon-error` |
| `color.icon.error.inverted` | `text-icon-error-inverted` | `--farito-semantic-color-icon-error-inverted` |
| `color.border.neutral` | `border-border-neutral` | `--farito-semantic-color-border-neutral` |
| `color.border.neutral.strong` | `border-border-neutral-strong` | `--farito-semantic-color-border-neutral-strong` |
| `color.border.brand` | `border-border-brand` | `--farito-semantic-color-border-brand` |
| `color.border.info` | `border-border-info` | `--farito-semantic-color-border-info` |
| `color.border.success` | `border-border-success` | `--farito-semantic-color-border-success` |
| `color.border.warning` | `border-border-warning` | `--farito-semantic-color-border-warning` |
| `color.border.error` | `border-border-error` | `--farito-semantic-color-border-error` |
| `color.border.focus` | `outline-border-focus` | `--farito-semantic-color-border-focus` |

### Tipografía

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `typography.display.font-size` | `text-display` | `--farito-semantic-typography-display-font-size` |
| `typography.display.line-height` | `leading-display` | `--farito-semantic-typography-display-line-height` |
| `typography.display.font-weight` | `font-display` | `--farito-semantic-typography-display-font-weight` |
| `typography.heading.font-size` | `text-heading` | `--farito-semantic-typography-heading-font-size` |
| `typography.heading.line-height` | `leading-heading` | `--farito-semantic-typography-heading-line-height` |
| `typography.heading.font-weight` | `font-heading` | `--farito-semantic-typography-heading-font-weight` |
| `typography.title.font-size` | `text-title` | `--farito-semantic-typography-title-font-size` |
| `typography.title.line-height` | `leading-title` | `--farito-semantic-typography-title-line-height` |
| `typography.title.font-weight` | `font-title` | `--farito-semantic-typography-title-font-weight` |
| `typography.body.font-size` | `text-body` | `--farito-semantic-typography-body-font-size` |
| `typography.body.line-height` | `leading-body` | `--farito-semantic-typography-body-line-height` |
| `typography.body.font-weight` | `font-body` | `--farito-semantic-typography-body-font-weight` |
| `typography.label.font-size` | `text-label` | `--farito-semantic-typography-label-font-size` |
| `typography.label.line-height` | `leading-label` | `--farito-semantic-typography-label-line-height` |
| `typography.label.font-weight` | `font-label` | `--farito-semantic-typography-label-font-weight` |
| `typography.caption.font-size` | `text-caption` | `--farito-semantic-typography-caption-font-size` |
| `typography.caption.line-height` | `leading-caption` | `--farito-semantic-typography-caption-line-height` |
| `typography.caption.font-weight` | `font-caption` | `--farito-semantic-typography-caption-font-weight` |

### Espaciado

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `space.none` | `p-space-none` | `--farito-semantic-space-none` |
| `space.2xs` | `p-space-2xs` | `--farito-semantic-space-2xs` |
| `space.xs` | `p-space-xs` | `--farito-semantic-space-xs` |
| `space.sm` | `p-space-sm` | `--farito-semantic-space-sm` |
| `space.md` | `p-space-md` | `--farito-semantic-space-md` |
| `space.lg` | `p-space-lg` | `--farito-semantic-space-lg` |
| `space.xl` | `p-space-xl` | `--farito-semantic-space-xl` |
| `space.2xl` | `p-space-2xl` | `--farito-semantic-space-2xl` |
| `space.3xl` | `p-space-3xl` | `--farito-semantic-space-3xl` |
| `space.4xl` | `p-space-4xl` | `--farito-semantic-space-4xl` |

### Radios

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `radius.none` | `rounded-radius-none` | `--farito-semantic-radius-none` |
| `radius.sm` | `rounded-radius-sm` | `--farito-semantic-radius-sm` |
| `radius.md` | `rounded-radius-md` | `--farito-semantic-radius-md` |
| `radius.lg` | `rounded-radius-lg` | `--farito-semantic-radius-lg` |
| `radius.xl` | `rounded-radius-xl` | `--farito-semantic-radius-xl` |
| `radius.full` | `rounded-radius-full` | `--farito-semantic-radius-full` |

### Grosores de borde

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `border-width.default` | `border-width-default` | `--farito-semantic-border-width-default` |
| `border-width.strong` | `border-width-strong` | `--farito-semantic-border-width-strong` |
| `border-width.focus` | `border-width-focus` | `--farito-semantic-border-width-focus` |

### Elevación

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `elevation.sm` | `shadow-elevation-sm` | `--farito-semantic-elevation-sm` |
| `elevation.md` | `shadow-elevation-md` | `--farito-semantic-elevation-md` |
| `elevation.lg` | `shadow-elevation-lg` | `--farito-semantic-elevation-lg` |

## De componente

### Button

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `button.background.brand` | `bg-button-background-brand` | `--farito-component-button-background-brand` |
| `button.background.brand.hover` | `bg-button-background-brand-hover` | `--farito-component-button-background-brand-hover` |
| `button.background.brand.pressed` | `bg-button-background-brand-pressed` | `--farito-component-button-background-brand-pressed` |
| `button.background.neutral` | `bg-button-background-neutral` | `--farito-component-button-background-neutral` |
| `button.background.neutral.hover` | `bg-button-background-neutral-hover` | `--farito-component-button-background-neutral-hover` |
| `button.background.neutral.pressed` | `bg-button-background-neutral-pressed` | `--farito-component-button-background-neutral-pressed` |
| `button.background.neutral.disabled` | `bg-button-background-neutral-disabled` | `--farito-component-button-background-neutral-disabled` |
| `button.background.error` | `bg-button-background-error` | `--farito-component-button-background-error` |
| `button.background.error.hover` | `bg-button-background-error-hover` | `--farito-component-button-background-error-hover` |
| `button.background.error.pressed` | `bg-button-background-error-pressed` | `--farito-component-button-background-error-pressed` |
| `button.text.brand.inverted` | `text-button-text-brand-inverted` | `--farito-component-button-text-brand-inverted` |
| `button.text.neutral` | `text-button-text-neutral` | `--farito-component-button-text-neutral` |
| `button.text.neutral.disabled` | `text-button-text-neutral-disabled` | `--farito-component-button-text-neutral-disabled` |
| `button.text.error.inverted` | `text-button-text-error-inverted` | `--farito-component-button-text-error-inverted` |
| `button.icon.brand.inverted` | `text-button-icon-brand-inverted` | `--farito-component-button-icon-brand-inverted` |
| `button.icon.neutral` | `text-button-icon-neutral` | `--farito-component-button-icon-neutral` |
| `button.icon.neutral.disabled` | `text-button-icon-neutral-disabled` | `--farito-component-button-icon-neutral-disabled` |
| `button.icon.error.inverted` | `text-button-icon-error-inverted` | `--farito-component-button-icon-error-inverted` |
| `button.border.neutral.strong` | `border-button-border-neutral-strong` | `--farito-component-button-border-neutral-strong` |
| `button.border.focus` | `outline-button-border-focus` | `--farito-component-button-border-focus` |
| `button.font-size.sm` | `text-button-font-size-sm` | `--farito-component-button-font-size-sm` |
| `button.font-size.md` | `text-button-font-size-md` | `--farito-component-button-font-size-md` |
| `button.font-size.lg` | `text-button-font-size-lg` | `--farito-component-button-font-size-lg` |
| `button.line-height.sm` | `leading-button-line-height-sm` | `--farito-component-button-line-height-sm` |
| `button.line-height.md` | `leading-button-line-height-md` | `--farito-component-button-line-height-md` |
| `button.line-height.lg` | `leading-button-line-height-lg` | `--farito-component-button-line-height-lg` |
| `button.font-weight` | `font-button-font-weight` | `--farito-component-button-font-weight` |
| `button.padding-x.sm` | `px-button-padding-x-sm` | `--farito-component-button-padding-x-sm` |
| `button.padding-x.md` | `px-button-padding-x-md` | `--farito-component-button-padding-x-md` |
| `button.padding-x.lg` | `px-button-padding-x-lg` | `--farito-component-button-padding-x-lg` |
| `button.gap` | `gap-button-gap` | `--farito-component-button-gap` |
| `button.focus-offset` | `outline-offset-button-focus-offset` | `--farito-component-button-focus-offset` |
| `button.radius` | `rounded-button-radius` | `--farito-component-button-radius` |
| `button.border-width.default` | `border-button-border-width-default` | `--farito-component-button-border-width-default` |
| `button.border-width.focus` | `outline-button-border-width-focus` | `--farito-component-button-border-width-focus` |

### Input

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `input.background.neutral` | `bg-input-background-neutral` | `--farito-component-input-background-neutral` |
| `input.background.neutral.disabled` | `bg-input-background-neutral-disabled` | `--farito-component-input-background-neutral-disabled` |
| `input.text.neutral` | `text-input-text-neutral` | `--farito-component-input-text-neutral` |
| `input.text.neutral.disabled` | `text-input-text-neutral-disabled` | `--farito-component-input-text-neutral-disabled` |
| `input.border.neutral.strong` | `border-input-border-neutral-strong` | `--farito-component-input-border-neutral-strong` |
| `input.border.error` | `border-input-border-error` | `--farito-component-input-border-error` |
| `input.border.focus` | `outline-input-border-focus` | `--farito-component-input-border-focus` |
| `input.font-size.sm` | `text-input-font-size-sm` | `--farito-component-input-font-size-sm` |
| `input.font-size.md` | `text-input-font-size-md` | `--farito-component-input-font-size-md` |
| `input.font-size.lg` | `text-input-font-size-lg` | `--farito-component-input-font-size-lg` |
| `input.line-height.sm` | `leading-input-line-height-sm` | `--farito-component-input-line-height-sm` |
| `input.line-height.md` | `leading-input-line-height-md` | `--farito-component-input-line-height-md` |
| `input.line-height.lg` | `leading-input-line-height-lg` | `--farito-component-input-line-height-lg` |
| `input.font-weight` | `font-input-font-weight` | `--farito-component-input-font-weight` |
| `input.padding-x.sm` | `px-input-padding-x-sm` | `--farito-component-input-padding-x-sm` |
| `input.padding-x.md` | `px-input-padding-x-md` | `--farito-component-input-padding-x-md` |
| `input.padding-x.lg` | `px-input-padding-x-lg` | `--farito-component-input-padding-x-lg` |
| `input.gap` | `gap-input-gap` | `--farito-component-input-gap` |
| `input.focus-offset` | `outline-offset-input-focus-offset` | `--farito-component-input-focus-offset` |
| `input.radius` | `rounded-input-radius` | `--farito-component-input-radius` |
| `input.border-width.default` | `border-input-border-width-default` | `--farito-component-input-border-width-default` |
| `input.border-width.focus` | `outline-input-border-width-focus` | `--farito-component-input-border-width-focus` |
| `input.placeholder.text.neutral.subtle` | `text-input-placeholder-text-neutral-subtle` | `--farito-component-input-placeholder-text-neutral-subtle` |
| `input.icon.neutral.subtle` | `text-input-icon-neutral-subtle` | `--farito-component-input-icon-neutral-subtle` |
| `input.icon.neutral.disabled` | `text-input-icon-neutral-disabled` | `--farito-component-input-icon-neutral-disabled` |
| `input.icon.gap` | `gap-input-icon-gap` | `--farito-component-input-icon-gap` |
| `input.label.text.neutral` | `text-input-label-text-neutral` | `--farito-component-input-label-text-neutral` |
| `input.label.font-size` | `text-input-label-font-size` | `--farito-component-input-label-font-size` |
| `input.label.line-height` | `leading-input-label-line-height` | `--farito-component-input-label-line-height` |
| `input.label.font-weight` | `font-input-label-font-weight` | `--farito-component-input-label-font-weight` |
| `input.required.text.neutral.subtle` | `text-input-required-text-neutral-subtle` | `--farito-component-input-required-text-neutral-subtle` |
| `input.hint.text.neutral.subtle` | `text-input-hint-text-neutral-subtle` | `--farito-component-input-hint-text-neutral-subtle` |
| `input.hint.text.error` | `text-input-hint-text-error` | `--farito-component-input-hint-text-error` |
| `input.hint.icon.error` | `text-input-hint-icon-error` | `--farito-component-input-hint-icon-error` |
| `input.hint.font-size` | `text-input-hint-font-size` | `--farito-component-input-hint-font-size` |
| `input.hint.line-height` | `leading-input-hint-line-height` | `--farito-component-input-hint-line-height` |
| `input.hint.font-weight` | `font-input-hint-font-weight` | `--farito-component-input-hint-font-weight` |
| `input.hint.gap` | `gap-input-hint-gap` | `--farito-component-input-hint-gap` |

### Card

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `card.background.neutral` | `bg-card-background-neutral` | `--farito-component-card-background-neutral` |
| `card.border.neutral` | `border-card-border-neutral` | `--farito-component-card-border-neutral` |
| `card.padding` | `p-card-padding` | `--farito-component-card-padding` |
| `card.gap` | `gap-card-gap` | `--farito-component-card-gap` |
| `card.radius` | `rounded-card-radius` | `--farito-component-card-radius` |
| `card.border-width.default` | `border-card-border-width-default` | `--farito-component-card-border-width-default` |
| `card.header.gap` | `gap-card-header-gap` | `--farito-component-card-header-gap` |
| `card.icon.brand` | `text-card-icon-brand` | `--farito-component-card-icon-brand` |
| `card.icon.gap` | `gap-card-icon-gap` | `--farito-component-card-icon-gap` |
| `card.title.text.neutral` | `text-card-title-text-neutral` | `--farito-component-card-title-text-neutral` |
| `card.title.font-size` | `text-card-title-font-size` | `--farito-component-card-title-font-size` |
| `card.title.line-height` | `leading-card-title-line-height` | `--farito-component-card-title-line-height` |
| `card.title.font-weight` | `font-card-title-font-weight` | `--farito-component-card-title-font-weight` |
| `card.description.text.neutral.subtle` | `text-card-description-text-neutral-subtle` | `--farito-component-card-description-text-neutral-subtle` |
| `card.description.font-size` | `text-card-description-font-size` | `--farito-component-card-description-font-size` |
| `card.description.line-height` | `leading-card-description-line-height` | `--farito-component-card-description-line-height` |
| `card.description.font-weight` | `font-card-description-font-weight` | `--farito-component-card-description-font-weight` |
| `card.description.margin-top` | `mt-card-description-margin-top` | `--farito-component-card-description-margin-top` |
| `card.body.text.neutral` | `text-card-body-text-neutral` | `--farito-component-card-body-text-neutral` |
| `card.body.font-size` | `text-card-body-font-size` | `--farito-component-card-body-font-size` |
| `card.body.line-height` | `leading-card-body-line-height` | `--farito-component-card-body-line-height` |
| `card.body.font-weight` | `font-card-body-font-weight` | `--farito-component-card-body-font-weight` |
| `card.footer.border.neutral` | `border-card-footer-border-neutral` | `--farito-component-card-footer-border-neutral` |
| `card.footer.padding-y` | `py-card-footer-padding-y` | `--farito-component-card-footer-padding-y` |
| `card.footer.border-width.default` | `border-card-footer-border-width-default` | `--farito-component-card-footer-border-width-default` |

### Badge

| Token | Clase de Tailwind | Variable CSS |
|---|---|---|
| `badge.background.neutral.strong` | `bg-badge-background-neutral-strong` | `--farito-component-badge-background-neutral-strong` |
| `badge.background.info.subtle` | `bg-badge-background-info-subtle` | `--farito-component-badge-background-info-subtle` |
| `badge.background.success.subtle` | `bg-badge-background-success-subtle` | `--farito-component-badge-background-success-subtle` |
| `badge.background.warning.subtle` | `bg-badge-background-warning-subtle` | `--farito-component-badge-background-warning-subtle` |
| `badge.background.error.subtle` | `bg-badge-background-error-subtle` | `--farito-component-badge-background-error-subtle` |
| `badge.text.neutral` | `text-badge-text-neutral` | `--farito-component-badge-text-neutral` |
| `badge.text.info` | `text-badge-text-info` | `--farito-component-badge-text-info` |
| `badge.text.success` | `text-badge-text-success` | `--farito-component-badge-text-success` |
| `badge.text.warning` | `text-badge-text-warning` | `--farito-component-badge-text-warning` |
| `badge.text.error` | `text-badge-text-error` | `--farito-component-badge-text-error` |
| `badge.border.neutral` | `border-badge-border-neutral` | `--farito-component-badge-border-neutral` |
| `badge.border.info` | `border-badge-border-info` | `--farito-component-badge-border-info` |
| `badge.border.success` | `border-badge-border-success` | `--farito-component-badge-border-success` |
| `badge.border.warning` | `border-badge-border-warning` | `--farito-component-badge-border-warning` |
| `badge.border.error` | `border-badge-border-error` | `--farito-component-badge-border-error` |
| `badge.font-size` | `text-badge-font-size` | `--farito-component-badge-font-size` |
| `badge.line-height` | `leading-badge-line-height` | `--farito-component-badge-line-height` |
| `badge.font-weight` | `font-badge-font-weight` | `--farito-component-badge-font-weight` |
| `badge.padding-x.sm` | `px-badge-padding-x-sm` | `--farito-component-badge-padding-x-sm` |
| `badge.padding-x.md` | `px-badge-padding-x-md` | `--farito-component-badge-padding-x-md` |
| `badge.gap.sm` | `gap-badge-gap-sm` | `--farito-component-badge-gap-sm` |
| `badge.gap.md` | `gap-badge-gap-md` | `--farito-component-badge-gap-md` |
| `badge.radius` | `rounded-badge-radius` | `--farito-component-badge-radius` |
| `badge.border-width.default` | `border-badge-border-width-default` | `--farito-component-badge-border-width-default` |
| `badge.dot.icon.neutral.subtle` | `bg-badge-dot-icon-neutral-subtle` | `--farito-component-badge-dot-icon-neutral-subtle` |
| `badge.dot.icon.info` | `bg-badge-dot-icon-info` | `--farito-component-badge-dot-icon-info` |
| `badge.dot.icon.success` | `bg-badge-dot-icon-success` | `--farito-component-badge-dot-icon-success` |
| `badge.dot.icon.warning` | `bg-badge-dot-icon-warning` | `--farito-component-badge-dot-icon-warning` |
| `badge.dot.icon.error` | `bg-badge-dot-icon-error` | `--farito-component-badge-dot-icon-error` |

## Primitivos

Los 137 primitivos tienen su variable CSS en `src/styles/tokens.css` (`--farito-color-brand-600`, `--farito-spacing-300`…) pero **ninguna clase**, a propósito: un componente nunca usa un primitivo, y sin clase no hay forma de hacerlo sin darse cuenta.
