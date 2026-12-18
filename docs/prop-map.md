# Mapa de props

Cómo se llaman las props de los componentes de Farito DS. Una idea, un nombre, el mismo en todos los componentes.

**Por qué importa.** Si Button dice `loading` y otro componente dice `isBusy`, quien escribe una pantalla tiene que acordarse de cada caso, y un agente de IA adivina. Con un solo nombre por idea, lo que se aprende en un componente sirve en todos.

**Cómo se eligió cada nombre.** El que un agente escribiría sin mirar la documentación. Así, lo que sale por defecto ya está bien.

**Cómo se lee.** **Correcto** es el nombre que se usa. **Prohibido** son los sinónimos que no se usan, aunque signifiquen lo mismo. Si una prop nueva no aparece acá, se busca la fila que dice lo mismo antes de inventar un nombre.

---

## 1. Vocabulario

| Correcto | Prohibido | Notas |
|---|---|---|
| `variant` | `tone`, `kind`, `intent`, `appearance`, `color`, `type` | El estilo del componente. Sus valores, en la sección 2. `type` queda para el atributo de HTML (sección 3). |
| `size` | `scale`, `dimension` · valores `small`, `medium`, `large`, `s`, `m`, `l` | Valores `sm`, `md`, `lg`. Un componente puede tener menos tamaños, pero no otros nombres. |
| `isLoading` | `loading`, `busy`, `isBusy`, `pending`, `showSpinner` | La acción está en curso. Lleva `is` porque es un estado nuestro, sin atributo de HTML con ese nombre. |
| `disabled` | `isDisabled`, `inactive`, `blocked` | Es el atributo de HTML y se queda con su nombre, sin `is`. |
| `invalid` | `error` (como booleana), `hasError`, `isError`, `isInvalid` | El valor no vale. Se llama como `aria-invalid`, el atributo que pone, y por eso no lleva `is`. |
| `errorMessage` | `error`, `errorText`, `validationMessage`, `helperText` (para errores) | Qué está mal y cómo arreglarlo. Va con `invalid`: un campo inválido siempre dice por qué, porque el color solo no avisa. |
| `onClick` | `onPress`, `onTap`, `onAction`, `handleClick` | El evento de React, con el evento original. |
| `onSubmit` | `onSend`, `onSave`, `onConfirm`, `handleSubmit` | Envío de un formulario. Va en el formulario, no en el botón: el botón lleva `type="submit"`. |
| `onChange` | `onValueChange`, `onUpdate`, `onInput`, `handleChange` | El evento de React, con el evento original. `onInput` es otro evento de HTML y no se usa en su lugar. |
| `label` | `title`, `caption`, `text`, `name` | La etiqueta visible de un campo. En un botón o un badge, el texto no es `label`: es `children`. |
| `children` | `text`, `content`, `label`, `value`, `message`, `body` | El texto de Button y Badge, el mensaje de Toast, y el contenido de Card y Dialog. |
| `hint` | `helperText`, `helpText`, `supportText`, `caption`, `note` | La nota de ayuda debajo de un campo (Input, Textarea). Mientras el campo es `invalid`, la reemplaza `errorMessage`. |
| `description` | `subtitle`, `subheading`, `summary`, `text` | El texto corto debajo del `title` de un componente con encabezado (Card, Dialog). |
| `footer` | `actions`, `buttons`, `bottom` | La zona de abajo de un bloque, normalmente con sus botones (Card, Dialog). |
| `onClose` | `onDismiss`, `onHide`, `onCancel`, `onRequestClose` | Algo se cerró: la ventana o el aviso. En Dialog es el evento `close` del elemento `<dialog>`, con el evento original. `onCancel` es otro evento de `<dialog>` (solo la tecla Esc) y no se usa en su lugar. |
| `iconStart` | `icon`, `iconPosition`, `leftIcon`, `iconLeft`, `startIcon`, `leadingIcon`, `prefixIcon` | Icono delante del texto. Se pasa el componente de Tabler: `iconStart={IconPlus}`. Se dice "start" y no "left" porque sigue el sentido de lectura. |
| `iconEnd` | `iconPosition`, `rightIcon`, `iconRight`, `endIcon`, `trailingIcon`, `suffixIcon` | Icono detrás del texto. Si un componente admite los dos, son dos props: no hay una prop que diga de qué lado va un único icono. |

`icon` solo también está prohibido, aunque el componente tenga un único icono. Así nadie tiene que acordarse de qué componente usa `icon` y cuál usa `iconStart`.

---

## 2. Valores de `variant`

| Correcto | Prohibido | Notas |
|---|---|---|
| `primary` | `brand`, `main`, `default`, `solid` | La acción principal de la pantalla. Usa los tokens del rol **brand**: `button.background.brand`, `button.text.brand.inverted`. |
| `secondary` | `neutral`, `outline`, `outlined` | Acciones de apoyo. Usa los tokens del rol **neutral** con borde: `button.background.neutral`, `button.border.neutral.strong`, `button.text.neutral`. En Badge es la etiqueta gris, sin estado: `badge.background.neutral.strong`, `badge.text.neutral`. |
| `ghost` | `tertiary`, `text`, `link`, `subtle`, `plain` | Acciones de poco peso. Usa los tokens del rol **neutral** sin fondo en reposo: solo `button.background.neutral.hover` y `.pressed`. |
| `error` | `danger`, `destructive`, `critical`, `negative` | Lo que borra o no se puede deshacer, o un estado de error. Usa los tokens del rol **error**: `button.background.error`, `button.text.error.inverted`; en Badge, `badge.background.error.subtle`, `badge.text.error`. |
| `info` | `notice`, `informative`, `note` | Un dato a tener en cuenta, sin urgencia: un turno programado. Usa los tokens del rol **info**: `badge.background.info.subtle`, `badge.text.info`. |
| `success` | `positive`, `ok`, `valid`, `done` | Algo que está bien o al día. Usa los tokens del rol **success**: `badge.background.success.subtle`, `badge.text.success`. |
| `warning` | `caution`, `alert`, `attention` | Algo que pide atención pronto, como un control por vencer. Usa los tokens del rol **warning**: `badge.background.warning.subtle`, `badge.text.warning`. |

`brand` y `neutral` siguen siendo nombres de tokens. Lo que no pueden ser es valores de `variant`: la prop dice para qué sirve el componente, y el token dice de qué color se pinta.

Toast usa los mismos cuatro valores de estado, `info`, `success`, `warning` y `error`, con los tokens de su rol: `toast.background.info.subtle`, `toast.icon.info`, `toast.border.info`.

`error`, `info`, `success` y `warning` se llaman igual que su rol de tokens, porque nombran un estado y no un peso visual. `primary`, `secondary` y `ghost` dicen cuánto pesa el componente, y por eso no se llaman como sus tokens.

---

## 3. Excepciones

### Los atributos de HTML no se renombran

Si HTML ya tiene un nombre para algo, se usa ese nombre, con el mismo significado. Un agente lo escribe sin pensar, y el componente se lo pasa al elemento de HTML tal cual.

| Atributo | No se llama |
|---|---|
| `type` | `buttonType`, `inputType`, `htmlType` |
| `name` | `fieldName`, `inputName` |
| `title` | `tooltip`, `tooltipText` |
| `id`, `value`, `defaultValue`, `placeholder`, `required`, `readOnly`, `autoComplete`, `htmlFor`, `href`, `target`, `tabIndex`, `rows` | Ningún otro nombre |
| `open` | `isOpen`, `visible`, `show`, `shown` | Ningún otro nombre: es el atributo de `<dialog>`. En Dialog, `open` abre la ventana como modal. |
| `aria-*`, `data-*` | Ningún otro nombre: `aria-label`, nunca `ariaLabel` ni `accessibleName` |
| `className`, `style` y los eventos de React (`onFocus`, `onBlur`, `onKeyDown`…) | Ningún otro nombre |

**Las excepciones a la excepción.** Dos atributos de HTML se usan con otro significado, porque el nombre que cualquier agente les da coincide con uno de HTML:

| Atributo | Componente | Qué significa ahí | Qué se pierde |
|---|---|---|---|
| `title` | Card, Dialog y todo componente con encabezado visible ([ADR-003](./adr/003-title-encabezado.md)) | El encabezado del componente | El `title` de HTML, el globo que aparece al pasar el ratón |
| `size` | Input | El tamaño del design system (`sm`, `md`, `lg`), igual que en Button y Badge | El `size` de HTML, el ancho del campo medido en caracteres. El ancho se da con el layout |

Son los dos únicos casos. Ningún otro atributo de HTML se usa con otro significado. Un componente nuevo con encabezado visible usa `title` sin otro ADR, y se apunta en la tabla de arriba.

### En Figma, el mismo nombre

Las propiedades de los componentes de Figma se llaman igual que sus props, y sus opciones igual que sus valores. Este mapa vale también para Figma: lo que está prohibido en el código también lo está como propiedad.

La única diferencia es un icono que se puede quitar. En el código hay una sola prop: si se pasa un icono, aparece, y si no, no. En Figma hacen falta dos propiedades:

| Propiedad en Figma | Tipo | Qué hace |
|---|---|---|
| `iconStart` | Cambio de instancia (instance swap) | Qué icono se muestra |
| `iconStart.` | Booleana | Si se muestra o no |

La booleana se llama igual que la prop, con un punto al final. Figma no deja que dos propiedades tengan el mismo nombre, y el punto es la marca más corta que sigue diciendo "esto es `iconStart`". Lo mismo con `iconEnd` e `iconEnd.`.
