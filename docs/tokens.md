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
| `size.*` | `size-` (ancho y alto), `h-` o `w-` + el nombre | `size.md` → `size-size-md`, `h-size-md` |
| `radius.*` | `rounded-` + el nombre | `radius.md` → `rounded-radius-md` |
| `border-width.*` | `border-width-` + la talla | `border-width.default` → `border-width-default` |
| `elevation.*` | `shadow-` + el nombre | `elevation.md` → `shadow-elevation-md` |
| `width.*` | `max-w-` (o `w-`) + el nombre | `width.md` → `max-w-width-md` |
| De componente | La utilidad de lo que decide + el nombre entero del token | `button.background.brand` → `bg-button-background-brand` |

En los de componente, la utilidad sale de la propiedad: `padding-x` → `px-`, `gap` → `gap-`, `margin-left` → `ml-`, `height` → `h-`, `size` → `size-`, `radius` → `rounded-`, `focus-offset` → `outline-offset-`, `font-size` → `text-`, `line-height` → `leading-`, `font-weight` → `font-`, `shadow` → `shadow-`, `max-width` → `max-w-`, el grosor de borde → `border-` y el del contorno de foco → `outline-`. Los colores, por el elemento: fondo → `bg-` (también el fondo de detrás de una ventana modal, con la variante `backdrop:`), texto e icono → `text-`, borde → `border-` y foco → `outline-`. El punto de la etiqueta es un círculo relleno, así que usa `bg-`.

"Apunta a" es el token del nivel de abajo: un semántico apunta a un primitivo y uno de componente, a un semántico. Una elevación junta varias piezas de sombra, así que apunta a todas.

**Modo oscuro.** Los colores semánticos tienen un segundo primitivo para el modo oscuro: la columna "En modo oscuro". La clase es la misma en los dos modos; lo que cambia es el valor de la variable, según la preferencia del sistema. Los tokens de componente no tienen valor oscuro propio: apuntan a un semántico y lo siguen (cómo funciona, en `tokens/README.md`).

Además, cada token tiene su variable CSS en `src/styles/tokens.css`: `--farito-` seguido de la ruta del token con guiones. `semantic.color.background.brand` es `--farito-semantic-color-background-brand`.

La tabla da una clase por token, pero las variantes de Tailwind funcionan con todas: `hover:bg-button-background-brand-hover`, `placeholder:text-input-placeholder-text-neutral-subtle`, `border-t-card-footer-border-width-default`.

**Dos reglas que comprueba el generador cada vez que corre:** ninguna clase se llama igual que una que ya trae Tailwind, y ninguna toca sus escalas: `bg-blue-600`, `p-4` o `rounded-lg` siguen siendo exactamente lo que eran.

## Semánticos

### Color

| Token | Clase de Tailwind | Apunta a | En modo oscuro |
|---|---|---|---|
| `color.background.neutral` | `bg-background-neutral` | `color.white` | `color.neutral.900` |
| `color.background.neutral.subtle` | `bg-background-neutral-subtle` | `color.neutral.50` | `color.neutral.950` |
| `color.background.neutral.strong` | `bg-background-neutral-strong` | `color.neutral.100` | `color.neutral.800` |
| `color.background.neutral.inverted` | `bg-background-neutral-inverted` | `color.neutral.900` | `color.neutral.600` |
| `color.background.neutral.hover` | `bg-background-neutral-hover` | `color.neutral.100` | `color.neutral.800` |
| `color.background.neutral.pressed` | `bg-background-neutral-pressed` | `color.neutral.50` | `color.neutral.950` |
| `color.background.neutral.disabled` | `bg-background-neutral-disabled` | `color.neutral.100` | `color.neutral.800` |
| `color.background.neutral.overlay` | `bg-background-neutral-overlay` | `color.black-alpha.50` | `color.black-alpha.70` |
| `color.background.brand` | `bg-background-brand` | `color.brand.600` | `color.brand.600` |
| `color.background.brand.subtle` | `bg-background-brand-subtle` | `color.brand.50` | `color.brand.950` |
| `color.background.brand.hover` | `bg-background-brand-hover` | `color.brand.700` | `color.brand.700` |
| `color.background.brand.pressed` | `bg-background-brand-pressed` | `color.brand.800` | `color.brand.800` |
| `color.background.info` | `bg-background-info` | `color.blue.600` | `color.blue.600` |
| `color.background.info.subtle` | `bg-background-info-subtle` | `color.blue.50` | `color.blue.950` |
| `color.background.success` | `bg-background-success` | `color.green.700` | `color.green.700` |
| `color.background.success.subtle` | `bg-background-success-subtle` | `color.green.50` | `color.green.950` |
| `color.background.warning` | `bg-background-warning` | `color.orange.700` | `color.orange.700` |
| `color.background.warning.subtle` | `bg-background-warning-subtle` | `color.orange.50` | `color.orange.950` |
| `color.background.error` | `bg-background-error` | `color.red.600` | `color.red.600` |
| `color.background.error.subtle` | `bg-background-error-subtle` | `color.red.50` | `color.red.950` |
| `color.background.error.hover` | `bg-background-error-hover` | `color.red.700` | `color.red.700` |
| `color.background.error.pressed` | `bg-background-error-pressed` | `color.red.800` | `color.red.800` |
| `color.text.neutral` | `text-text-neutral` | `color.neutral.900` | `color.neutral.100` |
| `color.text.neutral.subtle` | `text-text-neutral-subtle` | `color.neutral.600` | `color.neutral.400` |
| `color.text.neutral.inverted` | `text-text-neutral-inverted` | `color.white` | `color.white` |
| `color.text.neutral.disabled` | `text-text-neutral-disabled` | `color.neutral.400` | `color.neutral.500` |
| `color.text.brand` | `text-text-brand` | `color.brand.700` | `color.brand.400` |
| `color.text.brand.inverted` | `text-text-brand-inverted` | `color.white` | `color.white` |
| `color.text.info` | `text-text-info` | `color.blue.700` | `color.blue.400` |
| `color.text.info.inverted` | `text-text-info-inverted` | `color.white` | `color.white` |
| `color.text.success` | `text-text-success` | `color.green.700` | `color.green.400` |
| `color.text.success.inverted` | `text-text-success-inverted` | `color.white` | `color.white` |
| `color.text.warning` | `text-text-warning` | `color.orange.700` | `color.orange.400` |
| `color.text.warning.inverted` | `text-text-warning-inverted` | `color.white` | `color.white` |
| `color.text.error` | `text-text-error` | `color.red.700` | `color.red.400` |
| `color.text.error.inverted` | `text-text-error-inverted` | `color.white` | `color.white` |
| `color.icon.neutral` | `text-icon-neutral` | `color.neutral.900` | `color.neutral.100` |
| `color.icon.neutral.subtle` | `text-icon-neutral-subtle` | `color.neutral.600` | `color.neutral.400` |
| `color.icon.neutral.inverted` | `text-icon-neutral-inverted` | `color.white` | `color.white` |
| `color.icon.neutral.disabled` | `text-icon-neutral-disabled` | `color.neutral.400` | `color.neutral.500` |
| `color.icon.brand` | `text-icon-brand` | `color.brand.700` | `color.brand.400` |
| `color.icon.brand.inverted` | `text-icon-brand-inverted` | `color.white` | `color.white` |
| `color.icon.info` | `text-icon-info` | `color.blue.700` | `color.blue.400` |
| `color.icon.info.inverted` | `text-icon-info-inverted` | `color.white` | `color.white` |
| `color.icon.success` | `text-icon-success` | `color.green.700` | `color.green.400` |
| `color.icon.success.inverted` | `text-icon-success-inverted` | `color.white` | `color.white` |
| `color.icon.warning` | `text-icon-warning` | `color.orange.700` | `color.orange.400` |
| `color.icon.warning.inverted` | `text-icon-warning-inverted` | `color.white` | `color.white` |
| `color.icon.error` | `text-icon-error` | `color.red.700` | `color.red.400` |
| `color.icon.error.inverted` | `text-icon-error-inverted` | `color.white` | `color.white` |
| `color.border.neutral` | `border-border-neutral` | `color.neutral.200` | `color.neutral.800` |
| `color.border.neutral.strong` | `border-border-neutral-strong` | `color.neutral.500` | `color.neutral.500` |
| `color.border.brand` | `border-border-brand` | `color.brand.600` | `color.brand.500` |
| `color.border.info` | `border-border-info` | `color.blue.600` | `color.blue.500` |
| `color.border.success` | `border-border-success` | `color.green.700` | `color.green.500` |
| `color.border.warning` | `border-border-warning` | `color.orange.600` | `color.orange.500` |
| `color.border.error` | `border-border-error` | `color.red.600` | `color.red.500` |
| `color.border.focus` | `outline-border-focus` | `color.brand.600` | `color.brand.400` |
| `color.border.focus.inverted` | `outline-border-focus-inverted` | `color.white` | `color.white` |

### Tipografía

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `typography.display.font-size` | `text-display` | `font-size.4xl` |
| `typography.display.line-height` | `leading-display` | `line-height.1000` |
| `typography.display.font-weight` | `font-display` | `font-weight.700` |
| `typography.heading.font-size` | `text-heading` | `font-size.2xl` |
| `typography.heading.line-height` | `leading-heading` | `line-height.800` |
| `typography.heading.font-weight` | `font-heading` | `font-weight.700` |
| `typography.title.font-size` | `text-title` | `font-size.xl` |
| `typography.title.line-height` | `leading-title` | `line-height.700` |
| `typography.title.font-weight` | `font-title` | `font-weight.600` |
| `typography.body.font-size` | `text-body` | `font-size.base` |
| `typography.body.line-height` | `leading-body` | `line-height.600` |
| `typography.body.font-weight` | `font-body` | `font-weight.400` |
| `typography.label.font-size` | `text-label` | `font-size.sm` |
| `typography.label.line-height` | `leading-label` | `line-height.500` |
| `typography.label.font-weight` | `font-label` | `font-weight.500` |
| `typography.caption.font-size` | `text-caption` | `font-size.xs` |
| `typography.caption.line-height` | `leading-caption` | `line-height.400` |
| `typography.caption.font-weight` | `font-caption` | `font-weight.400` |

### Espaciado

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `space.none` | `p-space-none` | `spacing.0` |
| `space.2xs` | `p-space-2xs` | `spacing.050` |
| `space.xs` | `p-space-xs` | `spacing.100` |
| `space.sm` | `p-space-sm` | `spacing.200` |
| `space.md` | `p-space-md` | `spacing.300` |
| `space.lg` | `p-space-lg` | `spacing.400` |
| `space.xl` | `p-space-xl` | `spacing.600` |
| `space.2xl` | `p-space-2xl` | `spacing.800` |
| `space.3xl` | `p-space-3xl` | `spacing.1200` |
| `space.4xl` | `p-space-4xl` | `spacing.1600` |

### Tamaños

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `size.2xs` | `size-size-2xs` | `spacing.150` |
| `size.xs` | `size-size-xs` | `spacing.300` |
| `size.sm` | `size-size-sm` | `spacing.400` |
| `size.md` | `size-size-md` | `spacing.500` |
| `size.lg` | `size-size-lg` | `spacing.600` |
| `size.xl` | `size-size-xl` | `spacing.800` |
| `size.2xl` | `size-size-2xl` | `spacing.1000` |
| `size.3xl` | `size-size-3xl` | `spacing.1200` |

### Radios

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `radius.none` | `rounded-radius-none` | `radius.0` |
| `radius.sm` | `rounded-radius-sm` | `radius.100` |
| `radius.md` | `rounded-radius-md` | `radius.200` |
| `radius.lg` | `rounded-radius-lg` | `radius.300` |
| `radius.xl` | `rounded-radius-xl` | `radius.400` |
| `radius.full` | `rounded-radius-full` | `radius.full` |

### Grosores de borde

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `border-width.default` | `border-width-default` | `border-width.1` |
| `border-width.strong` | `border-width-strong` | `border-width.2` |
| `border-width.focus` | `border-width-focus` | `border-width.2` |

### Elevación

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `elevation.sm` | `shadow-elevation-sm` | `shadow.offset.0` · `shadow.offset.100` · `shadow.blur.200` · `shadow.color.10` |
| `elevation.md` | `shadow-elevation-md` | `shadow.offset.0` · `shadow.offset.200` · `shadow.blur.800` · `shadow.color.10` |
| `elevation.lg` | `shadow-elevation-lg` | `shadow.offset.0` · `shadow.offset.800` · `shadow.blur.1600` · `shadow.color.25` |

### Anchos

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `width.sm` | `max-w-width-sm` | `width.100` |
| `width.md` | `max-w-width-md` | `width.200` |

## De componente

### Button

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `button.background.brand` | `bg-button-background-brand` | `color.background.brand` |
| `button.background.brand.hover` | `bg-button-background-brand-hover` | `color.background.brand.hover` |
| `button.background.brand.pressed` | `bg-button-background-brand-pressed` | `color.background.brand.pressed` |
| `button.background.neutral` | `bg-button-background-neutral` | `color.background.neutral` |
| `button.background.neutral.hover` | `bg-button-background-neutral-hover` | `color.background.neutral.hover` |
| `button.background.neutral.pressed` | `bg-button-background-neutral-pressed` | `color.background.neutral.pressed` |
| `button.background.neutral.disabled` | `bg-button-background-neutral-disabled` | `color.background.neutral.disabled` |
| `button.background.error` | `bg-button-background-error` | `color.background.error` |
| `button.background.error.hover` | `bg-button-background-error-hover` | `color.background.error.hover` |
| `button.background.error.pressed` | `bg-button-background-error-pressed` | `color.background.error.pressed` |
| `button.text.brand.inverted` | `text-button-text-brand-inverted` | `color.text.brand.inverted` |
| `button.text.neutral` | `text-button-text-neutral` | `color.text.neutral` |
| `button.text.neutral.disabled` | `text-button-text-neutral-disabled` | `color.text.neutral.disabled` |
| `button.text.error.inverted` | `text-button-text-error-inverted` | `color.text.error.inverted` |
| `button.icon.brand.inverted` | `text-button-icon-brand-inverted` | `color.icon.brand.inverted` |
| `button.icon.neutral` | `text-button-icon-neutral` | `color.icon.neutral` |
| `button.icon.neutral.disabled` | `text-button-icon-neutral-disabled` | `color.icon.neutral.disabled` |
| `button.icon.error.inverted` | `text-button-icon-error-inverted` | `color.icon.error.inverted` |
| `button.icon.size.sm` | `size-button-icon-size-sm` | `size.sm` |
| `button.icon.size.md` | `size-button-icon-size-md` | `size.sm` |
| `button.icon.size.lg` | `size-button-icon-size-lg` | `size.md` |
| `button.border.neutral.strong` | `border-button-border-neutral-strong` | `color.border.neutral.strong` |
| `button.border.focus` | `outline-button-border-focus` | `color.border.focus` |
| `button.border.focus.inverted` | `border-button-border-focus-inverted` | `color.border.focus.inverted` |
| `button.font-size.sm` | `text-button-font-size-sm` | `typography.label.font-size` |
| `button.font-size.md` | `text-button-font-size-md` | `typography.label.font-size` |
| `button.font-size.lg` | `text-button-font-size-lg` | `typography.body.font-size` |
| `button.line-height.sm` | `leading-button-line-height-sm` | `typography.label.line-height` |
| `button.line-height.md` | `leading-button-line-height-md` | `typography.label.line-height` |
| `button.line-height.lg` | `leading-button-line-height-lg` | `typography.body.line-height` |
| `button.font-weight` | `font-button-font-weight` | `typography.label.font-weight` |
| `button.padding-x.sm` | `px-button-padding-x-sm` | `space.md` |
| `button.padding-x.md` | `px-button-padding-x-md` | `space.lg` |
| `button.padding-x.lg` | `px-button-padding-x-lg` | `space.xl` |
| `button.gap` | `gap-button-gap` | `space.sm` |
| `button.focus-offset` | `outline-offset-button-focus-offset` | `space.2xs` |
| `button.focus-gap.background.neutral` | `bg-button-focus-gap-background-neutral` | `color.background.neutral` |
| `button.height.sm` | `h-button-height-sm` | `size.xl` |
| `button.height.md` | `h-button-height-md` | `size.2xl` |
| `button.height.lg` | `h-button-height-lg` | `size.3xl` |
| `button.radius` | `rounded-button-radius` | `radius.full` |
| `button.border-width.default` | `border-button-border-width-default` | `border-width.default` |
| `button.border-width.focus` | `outline-button-border-width-focus` | `border-width.focus` |

### Input

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `input.background.neutral` | `bg-input-background-neutral` | `color.background.neutral` |
| `input.background.neutral.disabled` | `bg-input-background-neutral-disabled` | `color.background.neutral.disabled` |
| `input.text.neutral` | `text-input-text-neutral` | `color.text.neutral` |
| `input.text.neutral.disabled` | `text-input-text-neutral-disabled` | `color.text.neutral.disabled` |
| `input.border.neutral.strong` | `border-input-border-neutral-strong` | `color.border.neutral.strong` |
| `input.border.error` | `border-input-border-error` | `color.border.error` |
| `input.border.focus` | `outline-input-border-focus` | `color.border.focus` |
| `input.border.focus.inverted` | `border-input-border-focus-inverted` | `color.border.focus.inverted` |
| `input.font-size.sm` | `text-input-font-size-sm` | `typography.label.font-size` |
| `input.font-size.md` | `text-input-font-size-md` | `typography.label.font-size` |
| `input.font-size.lg` | `text-input-font-size-lg` | `typography.body.font-size` |
| `input.line-height.sm` | `leading-input-line-height-sm` | `typography.label.line-height` |
| `input.line-height.md` | `leading-input-line-height-md` | `typography.label.line-height` |
| `input.line-height.lg` | `leading-input-line-height-lg` | `typography.body.line-height` |
| `input.font-weight` | `font-input-font-weight` | `typography.body.font-weight` |
| `input.padding-x.sm` | `px-input-padding-x-sm` | `space.sm` |
| `input.padding-x.md` | `px-input-padding-x-md` | `space.md` |
| `input.padding-x.lg` | `px-input-padding-x-lg` | `space.lg` |
| `input.gap` | `gap-input-gap` | `space.sm` |
| `input.focus-offset` | `outline-offset-input-focus-offset` | `space.2xs` |
| `input.focus-gap.background.neutral` | `bg-input-focus-gap-background-neutral` | `color.background.neutral` |
| `input.height.sm` | `h-input-height-sm` | `size.xl` |
| `input.height.md` | `h-input-height-md` | `size.2xl` |
| `input.height.lg` | `h-input-height-lg` | `size.3xl` |
| `input.radius` | `rounded-input-radius` | `radius.md` |
| `input.border-width.default` | `border-input-border-width-default` | `border-width.default` |
| `input.border-width.focus` | `outline-input-border-width-focus` | `border-width.focus` |
| `input.placeholder.text.neutral.subtle` | `text-input-placeholder-text-neutral-subtle` | `color.text.neutral.subtle` |
| `input.icon.neutral.subtle` | `text-input-icon-neutral-subtle` | `color.icon.neutral.subtle` |
| `input.icon.neutral.disabled` | `text-input-icon-neutral-disabled` | `color.icon.neutral.disabled` |
| `input.icon.gap` | `gap-input-icon-gap` | `space.sm` |
| `input.icon.size.sm` | `size-input-icon-size-sm` | `size.sm` |
| `input.icon.size.md` | `size-input-icon-size-md` | `size.sm` |
| `input.icon.size.lg` | `size-input-icon-size-lg` | `size.md` |
| `input.label.text.neutral` | `text-input-label-text-neutral` | `color.text.neutral` |
| `input.label.font-size` | `text-input-label-font-size` | `typography.label.font-size` |
| `input.label.line-height` | `leading-input-label-line-height` | `typography.label.line-height` |
| `input.label.font-weight` | `font-input-label-font-weight` | `typography.label.font-weight` |
| `input.required.text.neutral.subtle` | `text-input-required-text-neutral-subtle` | `color.text.neutral.subtle` |
| `input.required.margin-left` | `ml-input-required-margin-left` | `space.2xs` |
| `input.hint.text.neutral.subtle` | `text-input-hint-text-neutral-subtle` | `color.text.neutral.subtle` |
| `input.hint.text.error` | `text-input-hint-text-error` | `color.text.error` |
| `input.hint.icon.error` | `text-input-hint-icon-error` | `color.icon.error` |
| `input.hint.icon.size` | `size-input-hint-icon-size` | `size.sm` |
| `input.hint.font-size` | `text-input-hint-font-size` | `typography.caption.font-size` |
| `input.hint.line-height` | `leading-input-hint-line-height` | `typography.caption.line-height` |
| `input.hint.font-weight` | `font-input-hint-font-weight` | `typography.caption.font-weight` |
| `input.hint.gap` | `gap-input-hint-gap` | `space.xs` |

### Card

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `card.background.neutral` | `bg-card-background-neutral` | `color.background.neutral` |
| `card.border.neutral` | `border-card-border-neutral` | `color.border.neutral` |
| `card.padding` | `p-card-padding` | `space.lg` |
| `card.gap` | `gap-card-gap` | `space.lg` |
| `card.radius` | `rounded-card-radius` | `radius.lg` |
| `card.border-width.default` | `border-card-border-width-default` | `border-width.default` |
| `card.header.gap` | `gap-card-header-gap` | `space.lg` |
| `card.icon.brand` | `text-card-icon-brand` | `color.icon.brand` |
| `card.icon.gap` | `gap-card-icon-gap` | `space.md` |
| `card.icon.size` | `size-card-icon-size` | `size.md` |
| `card.icon.margin-top` | `mt-card-icon-margin-top` | `space.2xs` |
| `card.title.text.neutral` | `text-card-title-text-neutral` | `color.text.neutral` |
| `card.title.font-size` | `text-card-title-font-size` | `typography.body.font-size` |
| `card.title.line-height` | `leading-card-title-line-height` | `typography.body.line-height` |
| `card.title.font-weight` | `font-card-title-font-weight` | `typography.title.font-weight` |
| `card.description.text.neutral.subtle` | `text-card-description-text-neutral-subtle` | `color.text.neutral.subtle` |
| `card.description.font-size` | `text-card-description-font-size` | `typography.label.font-size` |
| `card.description.line-height` | `leading-card-description-line-height` | `typography.label.line-height` |
| `card.description.font-weight` | `font-card-description-font-weight` | `typography.body.font-weight` |
| `card.description.margin-top` | `mt-card-description-margin-top` | `space.xs` |
| `card.body.text.neutral` | `text-card-body-text-neutral` | `color.text.neutral` |
| `card.body.font-size` | `text-card-body-font-size` | `typography.label.font-size` |
| `card.body.line-height` | `leading-card-body-line-height` | `typography.label.line-height` |
| `card.body.font-weight` | `font-card-body-font-weight` | `typography.body.font-weight` |
| `card.footer.border.neutral` | `border-card-footer-border-neutral` | `color.border.neutral` |
| `card.footer.padding-y` | `py-card-footer-padding-y` | `space.lg` |
| `card.footer.border-width.default` | `border-card-footer-border-width-default` | `border-width.default` |

### Badge

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `badge.background.neutral.strong` | `bg-badge-background-neutral-strong` | `color.background.neutral.strong` |
| `badge.background.info.subtle` | `bg-badge-background-info-subtle` | `color.background.info.subtle` |
| `badge.background.success.subtle` | `bg-badge-background-success-subtle` | `color.background.success.subtle` |
| `badge.background.warning.subtle` | `bg-badge-background-warning-subtle` | `color.background.warning.subtle` |
| `badge.background.error.subtle` | `bg-badge-background-error-subtle` | `color.background.error.subtle` |
| `badge.text.neutral` | `text-badge-text-neutral` | `color.text.neutral` |
| `badge.text.info` | `text-badge-text-info` | `color.text.info` |
| `badge.text.success` | `text-badge-text-success` | `color.text.success` |
| `badge.text.warning` | `text-badge-text-warning` | `color.text.warning` |
| `badge.text.error` | `text-badge-text-error` | `color.text.error` |
| `badge.border.neutral` | `border-badge-border-neutral` | `color.border.neutral` |
| `badge.border.info` | `border-badge-border-info` | `color.border.info` |
| `badge.border.success` | `border-badge-border-success` | `color.border.success` |
| `badge.border.warning` | `border-badge-border-warning` | `color.border.warning` |
| `badge.border.error` | `border-badge-border-error` | `color.border.error` |
| `badge.font-size` | `text-badge-font-size` | `typography.caption.font-size` |
| `badge.line-height` | `leading-badge-line-height` | `typography.caption.line-height` |
| `badge.font-weight` | `font-badge-font-weight` | `typography.label.font-weight` |
| `badge.padding-x.sm` | `px-badge-padding-x-sm` | `space.sm` |
| `badge.padding-x.md` | `px-badge-padding-x-md` | `space.md` |
| `badge.gap.sm` | `gap-badge-gap-sm` | `space.xs` |
| `badge.gap.md` | `gap-badge-gap-md` | `space.sm` |
| `badge.height.sm` | `h-badge-height-sm` | `size.md` |
| `badge.height.md` | `h-badge-height-md` | `size.lg` |
| `badge.icon.size` | `size-badge-icon-size` | `size.xs` |
| `badge.radius` | `rounded-badge-radius` | `radius.full` |
| `badge.border-width.default` | `border-badge-border-width-default` | `border-width.default` |
| `badge.dot.icon.neutral.subtle` | `bg-badge-dot-icon-neutral-subtle` | `color.icon.neutral.subtle` |
| `badge.dot.icon.info` | `bg-badge-dot-icon-info` | `color.icon.info` |
| `badge.dot.icon.success` | `bg-badge-dot-icon-success` | `color.icon.success` |
| `badge.dot.icon.warning` | `bg-badge-dot-icon-warning` | `color.icon.warning` |
| `badge.dot.icon.error` | `bg-badge-dot-icon-error` | `color.icon.error` |
| `badge.dot.size` | `size-badge-dot-size` | `size.2xs` |
| `badge.dot.radius` | `rounded-badge-dot-radius` | `radius.full` |

### Textarea

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `textarea.background.neutral` | `bg-textarea-background-neutral` | `color.background.neutral` |
| `textarea.background.neutral.disabled` | `bg-textarea-background-neutral-disabled` | `color.background.neutral.disabled` |
| `textarea.text.neutral` | `text-textarea-text-neutral` | `color.text.neutral` |
| `textarea.text.neutral.disabled` | `text-textarea-text-neutral-disabled` | `color.text.neutral.disabled` |
| `textarea.border.neutral.strong` | `border-textarea-border-neutral-strong` | `color.border.neutral.strong` |
| `textarea.border.error` | `border-textarea-border-error` | `color.border.error` |
| `textarea.border.focus` | `outline-textarea-border-focus` | `color.border.focus` |
| `textarea.border.focus.inverted` | `border-textarea-border-focus-inverted` | `color.border.focus.inverted` |
| `textarea.font-size.sm` | `text-textarea-font-size-sm` | `typography.label.font-size` |
| `textarea.font-size.md` | `text-textarea-font-size-md` | `typography.label.font-size` |
| `textarea.font-size.lg` | `text-textarea-font-size-lg` | `typography.body.font-size` |
| `textarea.line-height.sm` | `leading-textarea-line-height-sm` | `typography.label.line-height` |
| `textarea.line-height.md` | `leading-textarea-line-height-md` | `typography.label.line-height` |
| `textarea.line-height.lg` | `leading-textarea-line-height-lg` | `typography.body.line-height` |
| `textarea.font-weight` | `font-textarea-font-weight` | `typography.body.font-weight` |
| `textarea.padding-x.sm` | `px-textarea-padding-x-sm` | `space.sm` |
| `textarea.padding-x.md` | `px-textarea-padding-x-md` | `space.md` |
| `textarea.padding-x.lg` | `px-textarea-padding-x-lg` | `space.lg` |
| `textarea.padding-y.sm` | `py-textarea-padding-y-sm` | `space.xs` |
| `textarea.padding-y.md` | `py-textarea-padding-y-md` | `space.sm` |
| `textarea.padding-y.lg` | `py-textarea-padding-y-lg` | `space.md` |
| `textarea.gap` | `gap-textarea-gap` | `space.sm` |
| `textarea.focus-offset` | `outline-offset-textarea-focus-offset` | `space.2xs` |
| `textarea.focus-gap.background.neutral` | `bg-textarea-focus-gap-background-neutral` | `color.background.neutral` |
| `textarea.radius` | `rounded-textarea-radius` | `radius.md` |
| `textarea.border-width.default` | `border-textarea-border-width-default` | `border-width.default` |
| `textarea.border-width.focus` | `outline-textarea-border-width-focus` | `border-width.focus` |
| `textarea.placeholder.text.neutral.subtle` | `text-textarea-placeholder-text-neutral-subtle` | `color.text.neutral.subtle` |
| `textarea.label.text.neutral` | `text-textarea-label-text-neutral` | `color.text.neutral` |
| `textarea.label.font-size` | `text-textarea-label-font-size` | `typography.label.font-size` |
| `textarea.label.line-height` | `leading-textarea-label-line-height` | `typography.label.line-height` |
| `textarea.label.font-weight` | `font-textarea-label-font-weight` | `typography.label.font-weight` |
| `textarea.required.text.neutral.subtle` | `text-textarea-required-text-neutral-subtle` | `color.text.neutral.subtle` |
| `textarea.required.margin-left` | `ml-textarea-required-margin-left` | `space.2xs` |
| `textarea.hint.text.neutral.subtle` | `text-textarea-hint-text-neutral-subtle` | `color.text.neutral.subtle` |
| `textarea.hint.text.error` | `text-textarea-hint-text-error` | `color.text.error` |
| `textarea.hint.icon.error` | `text-textarea-hint-icon-error` | `color.icon.error` |
| `textarea.hint.icon.size` | `size-textarea-hint-icon-size` | `size.sm` |
| `textarea.hint.font-size` | `text-textarea-hint-font-size` | `typography.caption.font-size` |
| `textarea.hint.line-height` | `leading-textarea-hint-line-height` | `typography.caption.line-height` |
| `textarea.hint.font-weight` | `font-textarea-hint-font-weight` | `typography.caption.font-weight` |
| `textarea.hint.gap` | `gap-textarea-hint-gap` | `space.xs` |

### Dialog

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `dialog.background.neutral` | `bg-dialog-background-neutral` | `color.background.neutral` |
| `dialog.border.neutral` | `border-dialog-border-neutral` | `color.border.neutral` |
| `dialog.border-width.default` | `border-dialog-border-width-default` | `border-width.default` |
| `dialog.radius` | `rounded-dialog-radius` | `radius.lg` |
| `dialog.padding` | `p-dialog-padding` | `space.xl` |
| `dialog.gap` | `gap-dialog-gap` | `space.lg` |
| `dialog.shadow` | `shadow-dialog-shadow` | `elevation.lg` |
| `dialog.max-width` | `max-w-dialog-max-width` | `width.md` |
| `dialog.backdrop.background.neutral.overlay` | `bg-dialog-backdrop-background-neutral-overlay` | `color.background.neutral.overlay` |
| `dialog.header.gap` | `gap-dialog-header-gap` | `space.md` |
| `dialog.title.text.neutral` | `text-dialog-title-text-neutral` | `color.text.neutral` |
| `dialog.title.font-size` | `text-dialog-title-font-size` | `typography.title.font-size` |
| `dialog.title.line-height` | `leading-dialog-title-line-height` | `typography.title.line-height` |
| `dialog.title.font-weight` | `font-dialog-title-font-weight` | `typography.title.font-weight` |
| `dialog.description.text.neutral.subtle` | `text-dialog-description-text-neutral-subtle` | `color.text.neutral.subtle` |
| `dialog.description.font-size` | `text-dialog-description-font-size` | `typography.label.font-size` |
| `dialog.description.line-height` | `leading-dialog-description-line-height` | `typography.label.line-height` |
| `dialog.description.font-weight` | `font-dialog-description-font-weight` | `typography.body.font-weight` |
| `dialog.description.margin-top` | `mt-dialog-description-margin-top` | `space.xs` |
| `dialog.body.text.neutral` | `text-dialog-body-text-neutral` | `color.text.neutral` |
| `dialog.body.font-size` | `text-dialog-body-font-size` | `typography.body.font-size` |
| `dialog.body.line-height` | `leading-dialog-body-line-height` | `typography.body.line-height` |
| `dialog.body.font-weight` | `font-dialog-body-font-weight` | `typography.body.font-weight` |
| `dialog.footer.gap` | `gap-dialog-footer-gap` | `space.sm` |

### Toast

| Token | Clase de Tailwind | Apunta a |
|---|---|---|
| `toast.background.info.subtle` | `bg-toast-background-info-subtle` | `color.background.info.subtle` |
| `toast.background.success.subtle` | `bg-toast-background-success-subtle` | `color.background.success.subtle` |
| `toast.background.warning.subtle` | `bg-toast-background-warning-subtle` | `color.background.warning.subtle` |
| `toast.background.error.subtle` | `bg-toast-background-error-subtle` | `color.background.error.subtle` |
| `toast.text.neutral` | `text-toast-text-neutral` | `color.text.neutral` |
| `toast.icon.info` | `text-toast-icon-info` | `color.icon.info` |
| `toast.icon.success` | `text-toast-icon-success` | `color.icon.success` |
| `toast.icon.warning` | `text-toast-icon-warning` | `color.icon.warning` |
| `toast.icon.error` | `text-toast-icon-error` | `color.icon.error` |
| `toast.icon.size` | `size-toast-icon-size` | `size.md` |
| `toast.border.info` | `border-toast-border-info` | `color.border.info` |
| `toast.border.success` | `border-toast-border-success` | `color.border.success` |
| `toast.border.warning` | `border-toast-border-warning` | `color.border.warning` |
| `toast.border.error` | `border-toast-border-error` | `color.border.error` |
| `toast.border-width.default` | `border-toast-border-width-default` | `border-width.default` |
| `toast.radius` | `rounded-toast-radius` | `radius.md` |
| `toast.padding-x` | `px-toast-padding-x` | `space.md` |
| `toast.padding-y` | `py-toast-padding-y` | `space.sm` |
| `toast.gap` | `gap-toast-gap` | `space.sm` |
| `toast.shadow` | `shadow-toast-shadow` | `elevation.md` |
| `toast.max-width` | `max-w-toast-max-width` | `width.sm` |
| `toast.font-size` | `text-toast-font-size` | `typography.label.font-size` |
| `toast.line-height` | `leading-toast-line-height` | `typography.label.line-height` |
| `toast.font-weight` | `font-toast-font-weight` | `typography.body.font-weight` |

## Primitivos

Los 141 primitivos tienen su variable CSS en `src/styles/tokens.css` (`--farito-color-brand-600`, `--farito-spacing-300`…) pero **ninguna clase**, a propósito: un componente nunca usa un primitivo, y sin clase no hay forma de hacerlo sin darse cuenta.
