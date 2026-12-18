# Cómo se construye un token

Manual para crear cualquier token de Farito DS. Todo token nuevo sigue esta estructura, sea quien sea quien lo escriba, persona o agente.

Los tokens viven en un único archivo: [`tokens/tokens.json`](./tokens.json). Es la fuente; no hay otro archivo que defina valores de diseño. Lo decide el principio 1 del [ADR-001](../docs/adr/001-alcance.md).

---

## Los tres niveles

| Nivel | Qué guarda | Su `$value` es | Ejemplo |
|---|---|---|---|
| **primitive** | Los valores en crudo. Dicen *qué valor es*, no para qué sirve | Un valor literal | `color.brand.600` |
| **semantic** | El significado en el producto: qué es "de marca", qué es "error" | Un alias a un **primitive** | `semantic.color.background.brand` |
| **component** | Qué usa cada parte de un componente concreto | Un alias a un **semantic** | `component.button.background.brand` |

### Cada nivel solo apunta al de abajo

```
color.brand.600                              = oklch(0.546 0.245 262.881)
        ↑
semantic.color.background.brand              = {color.brand.600}
        ↑
component.button.background.brand            = {semantic.color.background.brand}
```

Cuatro reglas:

1. **Solo los primitivos tienen valores literales.** Un token semántico o de componente siempre es un alias.
2. **Se apunta al nivel inmediatamente inferior.** Un semántico apunta a un primitivo; un token de componente apunta a un semántico.
3. **Nunca se salta un nivel.** Un token de componente no apunta a un primitivo.
4. **Nunca se apunta hacia arriba ni hacia el costado.** Un semántico no apunta a otro semántico ni a un token de componente.

**Por qué:** cambiar la marca tiene que ser cambiar un valor. Si el azul principal cambia, se edita un primitivo, o el alias de un semántico, y todos los componentes lo siguen. Si un componente apuntara directamente a un primitivo, ese cambio se lo saltaría: es el fallo del verde azulado que quedó en el anillo de foco, contado en [`docs/audit.md`](../docs/audit.md).

### Dónde vive cada nivel en el archivo

Los primitivos están en la raíz del archivo. Los otros dos niveles tienen su propio grupo:

```json
{
  "color":     { … },
  "spacing":   { … },
  …
  "semantic":  { … },
  "component": { … }
}
```

Así el nivel se lee en la ruta: lo que empieza por `semantic.` es semántico, lo que empieza por `component.` es de componente, y todo lo demás es primitivo. Un alias a un primitivo es corto (`{color.brand.600}`) y uno a un semántico lo dice en la propia ruta (`{semantic.color.background.brand}`).

### Cuándo se crea un token de componente

Cada componente de `src/components` tiene un token por cada parte que lleve color, espaciado, borde, radio, tipografía, medida o sombra, y por cada variante, tamaño o estado que cambie algo de eso (hover, disabled…). **Aunque copie un semántico tal cual.** Que `button.background.brand` valga lo mismo que `color.background.brand` es lo normal, no un nivel de más.

**Por qué:** así todo lo que un componente decide está en un solo sitio, con su descripción. Si mañana el botón principal tiene que usar otro azul, se cambia el alias de `button.background.brand` y no se toca ni el código del botón ni el semántico, que usan otros componentes.

**El código de un componente solo lee sus tokens de componente.** Nunca los semánticos directamente y nunca los primitivos.

Un estado que no cambia nada no lleva token: si la etiqueta del campo se ve igual desactivada, no hay `input.label.text.neutral.disabled`.

---

## Cómo se nombra un token de color

Dentro del nivel semántico, un color se nombra con esta fórmula:

```
[category].[element].[role].[modifier].[state]
```

El orden es fijo. `modifier` y `state` son opcionales: si un token no los necesita, no se escriben, y su ausencia quiere decir "el normal". Nunca se deja una posición vacía ni se cambia el orden.

### Las palabras de cada posición

Cada posición tiene una lista cerrada. Una palabra que no está en la lista no se usa: se discute y, si hace falta, se añade aquí.

| Posición | Obligatoria | Qué dice | Valores |
|---|---|---|---|
| `category` | Sí | El tipo de token | `color` |
| `element` | Sí | Qué parte se pinta | `background` · `text` · `icon` · `border` |
| `role` | Sí | Qué significa en la interfaz | `neutral` · `brand` · `info` · `success` · `warning` · `error` |
| `modifier` | No | Una variante de intensidad, o un uso especial | `subtle` · `strong` · `inverted` · `overlay` |
| `state` | No | El estado de interacción | `hover` · `pressed` · `disabled` |

Las listas no comparten ninguna palabra, así que un nombre siempre se lee de una sola forma: en `color.background.brand.hover`, `hover` solo puede ser un estado.

**Una excepción, y solo una:** `color.border.focus`, el contorno de foco. No lleva rol, porque el foco se marca igual en cualquier control. Sí admite el `modifier`: `color.border.focus.inverted` es el anillo blanco que lo rodea por fuera, para que el foco se vea sobre un relleno de color ([docs/accesibilidad.md](../docs/accesibilidad.md), regla 2).

**Qué quiere decir cada `modifier`:**

- `subtle`: más suave que el normal. El fondo claro de una etiqueta, un borde que separa sin marcar.
- `strong`: más contraste que el normal.
- `inverted`: para usar encima de un relleno fuerte del mismo rol, o sobre `background.neutral.inverted`. El texto blanco del botón principal es `color.text.brand.inverted`.
- `overlay`: translúcido, para tapar la página sin ocultarla. Hoy hay uno solo, `color.background.neutral.overlay`, el fondo que oscurece la página detrás de una ventana modal. No lleva nada encima, así que no entra en las reglas de contraste (`tokens/contrast-pairs.json`).

### El color clínico es otro lenguaje

Los roles de la tabla son de **interfaz**: un botón de borrar, un error de la aplicación, un aviso. El estado de un dato clínico —un resultado fuera de rango, un control vencido— **no se nombra con ellos**.

El principio 2 del [ADR-001](../docs/adr/001-alcance.md) lo exige: el color clínico y el de interfaz no comparten ningún color. Los roles clínicos llevan el prefijo `clinical-` (por ejemplo `color.background.clinical-…`). Qué roles clínicos existen y qué color usa cada uno lo decide el ADR de color. Mientras tanto, no se crea ninguno.

Un token clínico y uno de interfaz nunca pueden apuntar al mismo primitivo.

### Los colores que antes iban a mano

Antes de tener tokens, los componentes escribían los colores con la paleta de Tailwind. La tabla queda como referencia de qué token semántico reemplazó a algunos de ellos:

| Dónde | Clase de antes | Token semántico | Apunta a |
|---|---|---|---|
| Fondo del botón principal | `bg-blue-600` | `color.background.brand` | `color.brand.600` |
| …al pasar el ratón | `hover:bg-blue-700` | `color.background.brand.hover` | `color.brand.700` |
| Texto del botón principal | `text-white` | `color.text.brand.inverted` | `color.white` |
| Borde de un campo de texto | `border-neutral-300` | `color.border.neutral.strong` | `color.neutral.500` |
| Anillo de foco de un campo | `outline-blue-600` | `color.border.focus` | `color.brand.600` |
| Borde de un campo con error | `border-rose-500` | `color.border.error` | `color.red.600` |
| Fondo de la etiqueta "Al día" | `bg-emerald-50` | `color.background.success.subtle` | `color.green.50` |
| Texto secundario de una tarjeta | `text-neutral-600` | `color.text.neutral.subtle` | `color.neutral.600` |

El borde de los campos cambió a propósito: el de antes daba un contraste de 1.48 contra el fondo, y un control necesita 3. El token da 4.74.

### Un token que también tiene variantes: `$root`

`color.background.brand` es un token, pero `color.background.brand.hover` lo convierte en grupo. En DTCG algo no puede ser token y grupo a la vez. La salida es `$root`: el valor base va dentro del grupo con ese nombre.

```json
"brand": {
  "$root": { "$value": "{color.brand.600}", "$description": "…" },
  "hover": { "$value": "{color.brand.700}", "$description": "…" }
}
```

Para apuntar al valor base, el alias incluye `$root`: `{semantic.color.background.brand.$root}`.

Si una ruta no tiene variantes, no hace falta `$root`: el token va directo.

### Cómo se nombra un token de componente

Va dentro del grupo `component`. Empieza por el componente, sigue por la parte si la hay, y termina con el mismo nombre que el semántico al que apunta, **sin la categoría `color`**:

```
[component].[part].[element].[role].[modifier].[state]
```

| Token de componente | Apunta a |
|---|---|
| `button.background.brand.hover` | `color.background.brand.hover` |
| `button.icon.brand.inverted` | `color.icon.brand.inverted` |
| `input.border.neutral.strong` | `color.border.neutral.strong` |
| `input.hint.text.error` | `color.text.error` |

Leído al revés: el final del nombre dice a qué semántico apunta. Si `input.hint.text.error` apuntara a otra cosa que `color.text.error`, el nombre mentiría.

- **`component`**: el nombre del componente en minúscula: `button`, `input`, `card`, `badge`.
- **`part`**, opcional: la pieza del componente cuando no es la principal. Sin parte, el token es de la pieza principal: el botón entero, la caja donde se escribe, la tarjeta, la etiqueta.

| Componente | Partes |
|---|---|
| `button` | `icon`, solo para su tamaño (`button.icon.size.sm`) · `focus-gap`, la separación entre el botón y su anillo de foco |
| `input` | `placeholder` · `icon` · `label` · `required` · `hint` · `focus-gap` |
| `card` | `header` · `icon` · `title` · `description` · `body` · `footer` |
| `badge` | `dot` · `icon` |
| `textarea` | `placeholder` · `label` · `required` · `hint` · `focus-gap` |
| `dialog` | `backdrop`, el fondo oscurecido de detrás · `header` · `title` · `description` · `body` · `footer` |
| `toast` | `icon` |

Los tokens que no son de color terminan en la **propiedad** que deciden, y después el tamaño del componente si cambia con él:

```
[component].[part].[property].[size]
```

| Propiedad | Qué decide | Apunta a |
|---|---|---|
| `padding` · `padding-x` · `padding-y` | Espacio interior | `space.*` |
| `gap` | Separación entre las piezas de dentro | `space.*` |
| `margin-top` · `margin-left` | Separación con la pieza de arriba o de la izquierda | `space.*` |
| `focus-offset` | Distancia entre el componente y su contorno de foco | `space.*` |
| `height` | Alto del componente | `size.*` |
| `size` | Ancho y alto a la vez, para lo cuadrado: un icono, un punto | `size.*` |
| `radius` | Redondeo de las esquinas | `radius.*` |
| `border-width.default` · `border-width.focus` | Grosor del borde y del contorno de foco | `border-width.*` |
| `font-size` · `line-height` · `font-weight` | Texto | `typography.*.*` |
| `shadow` | Sombra | `elevation.*` |
| `max-width` | Hasta dónde crece una pieza que flota: una ventana, un aviso | `width.*` |

`button.padding-x.sm → {semantic.space.md}`. El tamaño (`sm`, `md`, `lg`) es la prop `size` del componente, no una talla de la escala: el botón pequeño lleva el espacio `md`. Si una propiedad es igual en todos los tamaños, no lleva tamaño: `badge.font-size`.

Hoy tienen sombra los componentes que flotan sobre la página: `dialog.shadow` y `toast.shadow`.

### Los demás tipos de token

La fórmula de cinco posiciones es solo para el color. Los demás tokens semánticos se nombran por **talla** o por **uso**:

| Grupo | Nombre | Valores |
|---|---|---|
| `space` | Por talla | `none` · `2xs` · `xs` · `sm` · `md` · `lg` · `xl` · `2xl` · `3xl` · `4xl` |
| `size` | Por talla | `2xs` · `xs` · `sm` · `md` · `lg` · `xl` · `2xl` · `3xl` |
| `radius` | Por talla | `none` · `sm` · `md` · `lg` · `xl` · `full` |
| `border-width` | Por uso | `default` · `strong` · `focus` |
| `typography` | Estilo y propiedad | `display` · `heading` · `title` · `body` · `label` · `caption`, cada uno con `font-size`, `line-height` y `font-weight` |
| `elevation` | Por talla | `sm` · `md` · `lg` |
| `width` | Por talla | `sm` · `md` |

La talla dice **cuánto**, no dónde: `space.md` son 12px se usen donde se usen.

**`space` es la distancia entre cosas; `size` es lo que mide una cosa:** el alto de un botón, el lado de un icono. Salen de la misma escala primitiva, pero son grupos distintos porque responden a preguntas distintas. Un botón más alto no tiene por qué separarse más de sus vecinos.

**El interlineado de un estilo de texto es siempre un alias a la escala `line-height`, nunca una proporción.** Figma solo admite el interlineado en píxeles, y una proporción como `1.5` no se puede llevar allí tal cual.

**Una elevación es una sombra compuesta**, de tipo `shadow`, montada con alias a las piezas de `shadow`: desplazamiento, difuminado y color. DTCG exige también un `spread`. No hay una pieza primitiva para eso, así que apunta a `shadow.offset.0`, que vale 0px.

---

## El modo oscuro

Cada color semántico guarda dos valores: el de modo claro, en `$value`, y el de modo oscuro, en `$extensions.mode.dark`. Los dos son un alias a un primitivo.

```json
"inverted": {
  "$value": "{color.white}",
  "$description": "Texto sobre el relleno background.brand.",
  "$extensions": { "mode": { "dark": "{color.white}" } }
}
```

Cuatro reglas:

- **Solo lo llevan los colores semánticos.** Los primitivos son la paleta y no cambian de un modo a otro. Los tokens de componente tampoco lo llevan: apuntan a un semántico, y el semántico ya cambia.
- **Todo color semántico lo lleva.** Si uno no lo tuviera, en oscuro se quedaría con el color claro.
- **El valor oscuro apunta a un primitivo**, igual que `$value`.
- **Se mide el contraste en los dos modos.** Un par que pasa en claro puede no pasar en oscuro.

En el navegador, el modo lo decide el sistema operativo de cada persona. `npm run tokens` escribe en `src/styles/tokens.css` un bloque que, cuando el sistema está en oscuro, cambia cada variable semántica a su valor oscuro. Los componentes no escriben ninguna clase `dark:`.

---

## El formato: DTCG

Todos los tokens siguen la versión estable del formato DTCG.

| Qué | Regla |
|---|---|
| `$value` | Todo token lo tiene. En un primitivo, el valor; en un semántico o de componente, un alias |
| `$description` | **Todo token lo tiene**, no solo el grupo. En español, porque lo lee el equipo y aparece en Storybook |
| `$type` | Va en el **grupo**, no en cada token. Todos los tokens de un grupo son del mismo tipo. **Excepciones:** un estilo de texto junta tamaño, interlineado y peso, que son de tipos distintos; ahí el `$type` va en cada token. Y un componente junta colores, medidas y pesos: el `$type` va en el grupo más grande de dentro del componente que tenga un solo tipo (`button.background`, `button.padding-x`), y un token suelto (`button.radius`) lleva el suyo |
| Alias | Se escriben `{ruta.del.token}`: la ruta completa desde la raíz del archivo, entre llaves |
| Nombres | Sin puntos, sin llaves y sin empezar por `$`. El punto ya separa las partes de la ruta |

**Qué dice una buena `$description`:** en un primitivo, qué valor es y de dónde sale. En un semántico, **cuándo se usa**, no qué color es: "relleno de la acción principal de una pantalla", no "azul". El color lo dice el alias; la descripción tiene que decir lo que el alias no dice.

**La forma de los valores literales**, que solo aparecen en los primitivos:

| `$type` | `$value` |
|---|---|
| `color` | `{ "colorSpace": "oklch", "components": [0.546, 0.245, 262.881] }` y, si hace falta, `"alpha"`. Un gris no tiene tono, así que su tercer componente es `"none"` |
| `dimension` | `{ "value": 0.25, "unit": "rem" }`. Solo `px` o `rem` |
| `fontFamily` | Una lista: `["Google Sans", "sans-serif"]` |
| `fontWeight` | Un número: `600` |

**Un alias hereda el tipo.** Un alias en un grupo `"$type": "color"` tiene que apuntar a un token de color.

### Un ejemplo completo

Los tres niveles, en un archivo que pasa el validador:

<!-- ejemplo-dtcg:inicio -->
```json
{
  "color": {
    "$type": "color",
    "brand": {
      "600": {
        "$value": { "colorSpace": "oklch", "components": [0.546, 0.245, 262.881] },
        "$description": "Azul de marca, escalón 600. Es el color principal de Farito."
      },
      "700": {
        "$value": { "colorSpace": "oklch", "components": [0.488, 0.243, 262.881] },
        "$description": "Azul de marca, escalón 700."
      }
    }
  },
  "semantic": {
    "color": {
      "$type": "color",
      "background": {
        "brand": {
          "$root": {
            "$value": "{color.brand.600}",
            "$description": "Relleno de la acción principal de una pantalla."
          },
          "hover": {
            "$value": "{color.brand.700}",
            "$description": "Relleno de la acción principal al pasar el puntero por encima."
          }
        }
      }
    }
  },
  "component": {
    "button": {
      "background": {
        "$type": "color",
        "brand": {
          "$root": {
            "$value": "{semantic.color.background.brand.$root}",
            "$description": "Fondo del botón principal."
          },
          "hover": {
            "$value": "{semantic.color.background.brand.hover}",
            "$description": "Fondo del botón principal al pasar el puntero por encima."
          }
        }
      }
    }
  }
}
```
<!-- ejemplo-dtcg:fin -->

---

## Lo que se genera a partir de este archivo

`tokens/tokens.json` no lo lee el navegador. `npm run tokens` lo convierte en tres archivos:

| Archivo | Qué es |
|---|---|
| `src/styles/tokens.css` | Una variable CSS por token (`--farito-…`), con los alias convertidos en referencias a otras variables |
| `src/styles/theme.css` | Lo que le dice a Tailwind qué clases crear a partir de los semánticos y los de componente |
| `docs/tokens.md` | La tabla token → clase de Tailwind |

Los tres llevan un aviso arriba: **no se editan a mano.** Se cambia `tokens.json` y se vuelve a correr `npm run tokens`, en la misma PR.

`npm run tokens -- --check` no escribe nada: comprueba que los tres archivos están al día con `tokens.json` y falla si no.

Cada vez que corre, el generador se niega a seguir si una clase se llamaría igual que una de Tailwind, si tocaría una de sus escalas o si no generaría CSS.

### El contraste

`tokens/contrast-pairs.json` dice qué colores semánticos tienen que contrastar con qué fondos. No lista las parejas una a una: cada regla junta los colores cuyo nombre encaja con un patrón (`color.text.*`, menos los `*.inverted`) con un grupo de fondos (`base`, los claros; `strong`, los rellenos fuertes).

`npm run contrast` genera todas las parejas, las mide en modo claro y en modo oscuro y escribe el resultado en `docs/contraste.md`. Falla si alguna pareja no llega a su mínimo, y también si hay un color semántico que no entra en ninguna regla ni en ningún grupo: así nada nuevo se queda sin medir por descuido.

- **Un texto, icono o borde nuevo** entra solo en su regla, por su nombre.
- **Un fondo nuevo** hay que añadirlo a su grupo en `contrast-pairs.json`.
- **Los estados deshabilitados** (`*.disabled`) quedan fuera de todas las reglas, como color y como fondo: un control deshabilitado no se puede usar y WCAG no le pide contraste.

`npm run contrast -- --check` no escribe nada: comprueba que `docs/contraste.md` está al día.

---

## Antes de añadir un token

Una lista para repasar en cada token nuevo, y en la revisión de la PR que lo trae:

- [ ] Está en `tokens/tokens.json`: un primitivo en la raíz, un semántico dentro de `semantic`, uno de componente dentro de `component`.
- [ ] Si es semántico o de componente, su `$value` es un alias, y apunta **solo** al nivel de abajo.
- [ ] Tiene su propio `$description`, que dice para qué sirve.
- [ ] Su grupo tiene `$type`, y el alias apunta a un token de ese mismo tipo.
- [ ] Si es de color, su nombre sigue la fórmula con palabras de las listas.
- [ ] Si es un color semántico, tiene su valor oscuro en `$extensions.mode.dark`, y el contraste se midió en los dos modos.
- [ ] Si es de componente, su nombre termina igual que el semántico al que apunta, o en una propiedad de la tabla.
- [ ] Si es clínico, usa un rol `clinical-` y no comparte primitivo con ningún token de interfaz.
- [ ] El archivo pasa el validador de DTCG.
- [ ] Se corrió `npm run tokens` y los archivos generados van en la misma PR.
- [ ] Si es un color semántico, se corrió `npm run contrast` y todas sus parejas pasan. Si es un fondo, está en su grupo de `contrast-pairs.json`.

**Qué controla el validador y qué no.** Un validador de DTCG (por ejemplo, Terrazzo) avisa si un alias apunta a un token que no existe o si un valor tiene la forma equivocada. Lo comprobamos: lo hace. Pero no conoce nuestros niveles: no sabe que un semántico no puede apuntar a otro semántico, ni que un nombre usa palabras fuera de la lista. Eso se revisa a mano en la PR. Y en dos casos es más permisivo que el estándar: acepta medidas en `em` y acepta que algo sea token y grupo a la vez. Que el validador lo acepte no quiere decir que esté bien.

---

## El archivo hoy

| Regla | Cómo está el archivo |
|---|---|
| Primitivos en la raíz, `semantic` y `component` en su grupo | ✅ Los tres niveles |
| Los semánticos solo son alias a primitivos | ✅ Los 109 tokens semánticos |
| Los de componente solo son alias a semánticos | ✅ Los 242 tokens de componente: 43 de `button`, 48 de `input`, 27 de `card`, 34 de `badge`, 42 de `textarea`, 24 de `dialog` y 24 de `toast` |
| El código de un componente solo lee sus tokens de componente | ✅ Los siete, en los dos modos: solo clases de sus tokens, sin paleta ni escalas de Tailwind y sin `dark:`. El detalle, en [`docs/componentes.md`](../docs/componentes.md) |
| Cada color semántico con su valor oscuro | ✅ Los 59 |
| Cada token con su `$description` | ✅ Los 242 de componente, los 109 semánticos y los 16 primitivos nuevos (los grises, el blanco, el negro translúcido y los anchos). ❌ Los 125 primitivos anteriores no la tienen: solo la tiene su grupo |
| `$type` en el grupo | ✅ Se cumple, con la excepción documentada de la tipografía |
| Valores literales en forma DTCG | ✅ Se cumple |

Mientras los primitivos anteriores no tengan su descripción, para un primitivo nuevo **copiá un gris o el blanco**, no una de las escalas de antes.
