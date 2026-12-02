# Auditoría del design system

Estado del código en `src/components/` en el momento de escribir esto. Los números de línea corresponden a esa versión del código: si se edita un componente, dejan de ser exactos.

---

## 1. Inventario de componentes

Cuatro componentes, más un ayudante. Todos se exportan por nombre desde `src/components/index.ts`; ninguno tiene exportación por defecto.

### Button — `src/components/Button.tsx`

| Prop | Valores | Por defecto |
|---|---|---|
| `variant` | `primary`, `secondary`, `ghost`, `danger` | `primary` |
| `size` | `sm`, `md`, `lg` | `md` |
| `icon` | Componente de icono de Tabler | — |
| `iconPosition` | `left`, `right` | `left` |
| `loading` | booleano | `false` |
| `fullWidth` | booleano | `false` |

Medidas por tamaño: `sm` = 32 px de alto, `md` = 40 px, `lg` = 48 px.
Tamaño del icono por tamaño de botón: 16, 18 y 20 px.

### Input — `src/components/Input.tsx`

| Prop | Valores | Por defecto |
|---|---|---|
| `label` | texto | — |
| `hint` | texto | — |
| `error` | texto | — |
| `icon` | Componente de icono de Tabler | — |
| `size` | `sm`, `md`, `lg` | `md` |

Medidas por tamaño: `sm` = 32 px de alto, `md` = 40 px, `lg` = 48 px.
Tamaño del icono por tamaño de campo: 14, 16 y 18 px.

### Card — `src/components/Card.tsx`

| Prop | Valores | Por defecto |
|---|---|---|
| `title` | contenido | — |
| `description` | contenido | — |
| `icon` | Componente de icono de Tabler | — |
| `action` | contenido | — |
| `footer` | contenido | — |
| `headingLevel` | `2`, `3`, `4` | `3` |
| `children` | contenido | — |

No tiene variantes ni tamaños. Las tres zonas (cabecera, cuerpo, pie) son independientes y opcionales.

### Badge — `src/components/Badge.tsx`

| Prop | Valores | Por defecto |
|---|---|---|
| `tone` | `neutral`, `info`, `success`, `warning`, `danger` | `neutral` |
| `size` | `sm`, `md` | `md` |
| `icon` | Componente de icono de Tabler | — |
| `dot` | booleano | `false` |

Medidas por tamaño: `sm` = 20 px de alto, `md` = 24 px.
Tamaño del icono por tamaño: 12 y 14 px.

### cn — `src/components/cn.ts`

Función que junta clases de CSS y descarta las vacías. 12 líneas, sin dependencias.

---

## 2. Qué usa cada componente de Tailwind

Resumen por componente. El detalle con líneas está en la sección 3.

### Colores

| Componente | Familias y escalones |
|---|---|
| **Button** | `blue` 400·600·700·800 · `rose` 400·500·600·700·800·900 · `neutral` 50·100·200·300·400·500·700·800·900 · `white` |
| **Input** | `neutral` 50·100·300·400·500·700·900·950 · `rose` 400·500·600·700 · `teal` 400·600 · `white` |
| **Card** | `neutral` 100·200·300·400·600·700·800·900 · `teal` 400·600 · `white` |
| **Badge** | `neutral` 100·200·300·500·700·800 · `sky` 50·200·300·500·800·900·950 · `emerald` 50·200·300·500·800·900·950 · `amber` 50·200·300·500·900·950 · `rose` 50·200·300·500·800·900·950 |

Son **siete familias de color** en total: `blue`, `rose`, `neutral`, `teal`, `sky`, `emerald`, `amber`, más `white`.

### Espaciado

| Componente | Utilidades |
|---|---|
| **Button** | `gap-2` · `h-8` `h-10` `h-12` · `px-3` `px-4` `px-5` · `w-full` |
| **Input** | `gap-1` `gap-1.5` · `h-8` `h-10` `h-12` · `px-2.5` `px-3` `px-4` · `pl-8` `pl-10` `pl-11` · `pr-2.5` `pr-3` `pr-4` · `left-2.5` `left-3` `left-4` · `ml-0.5` · `mt-px` · `top-1/2` · `w-full` |
| **Card** | `gap-3` `gap-4` · `p-5` · `pb-0` · `pt-4` · `px-5` · `py-4` · `mt-0.5` · `mt-1` |
| **Badge** | `gap-1` `gap-1.5` · `h-5` `h-6` · `px-2` `px-2.5` · `size-1.5` |

### Radios

| Componente | Radio | Línea |
|---|---|---|
| **Button** | `rounded-full` | `Button.tsx:24` |
| **Badge** | `rounded-full` | `Badge.tsx:71`, y el punto en `:82` |
| **Card** | `rounded-xl` | `Card.tsx:52` |
| **Input** | `rounded-lg` | `Input.tsx:114` |

Tres radios distintos en cuatro componentes, sin una regla que los relacione.

---

## 3. Valores escritos a mano, con archivo y línea

**No existe ninguna capa de tokens.** Todos los valores de diseño están escritos directamente en los componentes. Esta sección los lista.

### 3.1 Colores de Tailwind escritos a mano

#### `src/components/Button.tsx`

| Línea | Clases |
|---|---|
| 34 | `bg-blue-600` `text-white` `hover:bg-blue-700` `active:bg-blue-800` |
| 35 | `focus-visible:outline-blue-600` |
| 36 | `dark:bg-blue-600` `dark:text-white` `dark:hover:bg-blue-700` `dark:active:bg-blue-800` |
| 37 | `dark:focus-visible:outline-blue-400` |
| 39 | `border-neutral-300` `bg-white` `text-neutral-900` |
| 40 | `hover:bg-neutral-50` `active:bg-neutral-100` |
| 41 | `focus-visible:outline-neutral-500` |
| 42 | `dark:border-neutral-700` `dark:bg-neutral-900` `dark:text-neutral-100` |
| 43 | `dark:hover:bg-neutral-800` `dark:active:bg-neutral-700` |
| 44 | `dark:focus-visible:outline-neutral-400` |
| 46 | `text-neutral-700` `hover:bg-neutral-100` `active:bg-neutral-200` |
| 47 | `focus-visible:outline-neutral-500` |
| 48 | `dark:text-neutral-300` `dark:hover:bg-neutral-800` `dark:active:bg-neutral-700` |
| 49 | `dark:focus-visible:outline-neutral-400` |
| 51 | `bg-rose-700` `text-white` `hover:bg-rose-800` `active:bg-rose-900` |
| 52 | `focus-visible:outline-rose-700` |
| 53 | `dark:bg-rose-600` `dark:text-white` `dark:hover:bg-rose-500` `dark:active:bg-rose-400` |
| 54 | `dark:focus-visible:outline-rose-400` |

#### `src/components/Input.tsx`

| Línea | Clases |
|---|---|
| 78 | `text-neutral-900` `dark:text-neutral-100` |
| 85 | `text-rose-600` `dark:text-rose-400` |
| 101 | `text-neutral-400` |
| 114 | `bg-white` `text-neutral-900` |
| 115 | `placeholder:text-neutral-400` |
| 117 | `disabled:bg-neutral-50` |
| 118 | `dark:bg-neutral-900` `dark:text-neutral-100` `dark:placeholder:text-neutral-500` |
| 119 | `dark:disabled:bg-neutral-950` |
| 123 | `border-rose-500` `focus-visible:outline-rose-600` `dark:border-rose-500` `dark:focus-visible:outline-rose-400` |
| **124** | `border-neutral-300` **`focus-visible:outline-teal-600`** `dark:border-neutral-700` **`dark:focus-visible:outline-teal-400`** |
| 137 | `text-rose-700` `dark:text-rose-400` |
| 138 | `text-neutral-500` `dark:text-neutral-400` |

> ⚠️ **Línea 124: queda verde azulado.** El anillo de foco del campo sigue en `teal`, mientras que el botón principal ya pasó a `blue`. Al tabular por un formulario, el campo se resalta en verde y el botón en azul.

#### `src/components/Card.tsx`

| Línea | Clases |
|---|---|
| 52 | `border-neutral-200` `bg-white` |
| 53 | `dark:border-neutral-800` `dark:bg-neutral-900` |
| **66** | **`text-teal-600`** **`dark:text-teal-400`** |
| 71 | `text-neutral-900` `dark:text-neutral-100` |
| 76 | `text-neutral-600` `dark:text-neutral-400` |
| 89 | `text-neutral-700` `dark:text-neutral-300` |
| 100 | `border-neutral-200` `dark:border-neutral-800` |

> ⚠️ **Línea 66: queda verde azulado.** El icono de la cabecera sigue en `teal`. Es el segundo resto del color anterior.

#### `src/components/Badge.tsx`

| Línea | Tono | Clases |
|---|---|---|
| 21-22 | neutral | `bg-neutral-100` `text-neutral-700` `ring-neutral-200` · `dark:bg-neutral-800` `dark:text-neutral-300` `dark:ring-neutral-700` |
| 24-25 | info | `bg-sky-50` `text-sky-800` `ring-sky-200` · `dark:bg-sky-950` `dark:text-sky-300` `dark:ring-sky-900` |
| 27-28 | success | `bg-emerald-50` `text-emerald-800` `ring-emerald-200` · `dark:bg-emerald-950` `dark:text-emerald-300` `dark:ring-emerald-900` |
| 30-31 | warning | `bg-amber-50` `text-amber-900` `ring-amber-200` · `dark:bg-amber-950` `dark:text-amber-300` `dark:ring-amber-900` |
| 33-34 | danger | `bg-rose-50` `text-rose-800` `ring-rose-200` · `dark:bg-rose-950` `dark:text-rose-300` `dark:ring-rose-900` |
| 38-42 | puntos | `bg-neutral-500` `bg-sky-500` `bg-emerald-500` `bg-amber-500` `bg-rose-500` |

### 3.2 Píxeles escritos a mano

Números en JSX, fuera del sistema de medidas de Tailwind.

| Archivo:línea | Valor | Qué es |
|---|---|---|
| `Button.tsx:63` | `{ sm: 16, md: 18, lg: 20 }` | Tamaño del icono, en px |
| `Button.tsx:90`, `:95` | `stroke={2}` | Grosor del trazo del icono |
| `Input.tsx:45` | `{ sm: 14, md: 16, lg: 18 }` | Tamaño del icono, en px |
| `Input.tsx:98`, `:144` | `stroke={2}` | Grosor del trazo del icono |
| `Input.tsx:143` | `size={14}` | Icono de error, suelto y sin relación con la tabla de la línea 45 |
| `Input.tsx:146` | `mt-px` | Ajuste de 1 px |
| `Card.tsx:63` | `size={20}` | Icono de la cabecera, suelto |
| `Card.tsx:64` | `stroke={2}` | Grosor del trazo del icono |
| `Badge.tsx:50` | `{ sm: 12, md: 14 }` | Tamaño del icono, en px |
| `Badge.tsx:88` | `stroke={2}` | Grosor del trazo del icono |

`stroke={2}` aparece **seis veces** repetido, en los cuatro componentes.

### 3.3 Valores arbitrarios de Tailwind

| Archivo:línea | Valor | Nota |
|---|---|---|
| `Badge.tsx:46` | `text-[11px]` | El único valor arbitrario del código. Los demás tamaños de texto usan la escala de Tailwind (`text-xs`, `text-sm`, `text-base`) |

### 3.4 Colores en hexadecimal

No hay ninguno dentro de `src/components/`. Sí fuera:

| Archivo:línea | Valor | Nota |
|---|---|---|
| `public/favicon.svg:2` | `#0F766E` | Verde azulado. Es el icono de la pestaña del navegador, y quedó del color anterior |
| `public/favicon.svg:5` | `#FFFFFF` | Blanco |

---

## 4. Nombres que un agente no adivinaría

Puntos donde el nombre elegido no es el que se supondría por convención, o donde el comportamiento no se deduce del nombre.

### Nombres de props

| Es | No es | Dónde |
|---|---|---|
| `tone` | `variant`, `color`, `status` | Badge |
| `variant` | `kind`, `type`, `appearance` | Button |
| `hint` | `helperText`, `description`, `helpText` | Input |
| `action` | `headerRight`, `extra`, `actions` | Card |
| `headingLevel` | `as`, `level`, `titleAs` | Card |
| `description` | `subtitle` | Card |
| `fullWidth` | `block`, `isFullWidth`, `full` | Button |
| `loading` | `isLoading`, `busy`, `pending` | Button |
| `iconPosition` | `iconSide`, `trailing`, `leadingIcon` | Button |
| `dot` | `withDot`, `showDot`, `indicator` | Badge |

### Nombres de valores

- El tono gris de Badge es **`neutral`**, no `default` ni `gray`.
- La tercera variante de Button es **`ghost`**, no `tertiary`, `text` ni `link`.
- La variante destructiva es **`danger`**, no `destructive` ni `error`.
- `headingLevel` toma **números** (`2`, `3`, `4`), no cadenas (`'h2'`).

### Comportamientos que el nombre no revela

- **`icon` recibe el componente, no el elemento.** Se escribe `icon={IconPlus}`, nunca `icon={<IconPlus />}`. Pasar el elemento rompe en tiempo de ejecución.
- **`error` de Input es una cadena, no un booleano.** Pasar `error="texto"` hace dos cosas a la vez: marca el campo como inválido y muestra ese texto.
- **`hint` desaparece cuando hay `error`.** No se muestran los dos. `Input.tsx:70`.
- **`loading` también bloquea el botón.** `Button.tsx:84`: el botón queda deshabilitado aunque `disabled` sea falso.
- **`dot` gana sobre `icon`.** Si `dot` es verdadero, el icono no se dibuja, aunque se haya pasado. `Badge.tsx:85`.
- **`type` de Button es `'button'` por defecto, no `'submit'`.** Al revés que en HTML. `Button.tsx:81`. Dentro de un formulario hay que poner `type="submit"` a mano.
- **Badge no tiene tamaño `lg`.** Solo `sm` y `md`, mientras que Button e Input tienen tres.
- **Card no tiene variantes ni tamaños.** Ninguna prop de aspecto.

### Props nativas que quedan tapadas

Dos componentes sustituyen una prop del HTML por una suya:

| Componente | Prop | Qué pasa |
|---|---|---|
| Input | `size` | Se excluye la del HTML (`Input.tsx:8`). El atributo nativo `size`, que fija el ancho en caracteres, **no está disponible** |
| Card | `title` | Se excluye la del `div` (`Card.tsx:8`). El atributo nativo `title`, el globito al pasar el ratón, **no está disponible** |

### Cosas del montaje general

- **El ayudante de clases se llama `cn`** y vive en `src/components/cn.ts`. No es `clsx` ni `classnames`.
- **`cn` no resuelve conflictos de Tailwind.** No usa `tailwind-merge`: si se pasa una clase por `className` que choca con una interna, gana la que el navegador resuelva por orden en la hoja de estilos, no la del `className`.
- **No se usa `forwardRef`.** Los componentes son funciones normales; las `ref` funcionan como una prop más (React 19).
- **Ningún componente tiene exportación por defecto.** Todos se importan por nombre, desde el propio archivo o desde `src/components/index.ts`.
- **Todas las props nativas pasan al elemento.** Lo que no reconoce el componente se reenvía con `{...rest}`.
