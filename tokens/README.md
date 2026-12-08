# Cómo se construye un token

Manual para crear cualquier token de Farito DS. Todo token nuevo sigue esta estructura, sea quien sea quien lo escriba, persona o agente.

Los tokens viven en un único archivo: [`tokens/tokens.json`](./tokens.json). Es la fuente; no hay otro archivo que defina valores de diseño. Lo decide el principio 1 del [ADR-001](../docs/adr/001-alcance.md).

---

## Los tres niveles

| Nivel | Qué guarda | Su `$value` es | Ejemplo |
|---|---|---|---|
| **primitive** | Los valores en crudo. Dicen *qué valor es*, no para qué sirve | Un valor literal | `primitive.color.brand.600` |
| **semantic** | El significado en el producto: qué es "principal", qué es "error" | Un alias a un **primitive** | `semantic.color.background.primary` |
| **component** | Una decisión de un componente concreto | Un alias a un **semantic** | `component.button.color.background.primary` |

### Cada nivel solo apunta al de abajo

```
primitive.color.brand.600                    = oklch(0.546 0.245 262.881)
        ↑
semantic.color.background.primary            = {primitive.color.brand.600}
        ↑
component.button.color.background.primary    = {semantic.color.background.primary}
```

Cuatro reglas:

1. **Solo los primitivos tienen valores literales.** Un token semántico o de componente siempre es un alias.
2. **Se apunta al nivel inmediatamente inferior.** Un semántico apunta a un primitivo; un token de componente apunta a un semántico.
3. **Nunca se salta un nivel.** Un token de componente no apunta a un primitivo.
4. **Nunca se apunta hacia arriba ni hacia el costado.** Un semántico no apunta a otro semántico ni a un token de componente.

**Por qué:** cambiar la marca tiene que ser cambiar un valor. Si el azul principal cambia, se edita un primitivo, o el alias de un semántico, y todos los componentes lo siguen. Si un componente apuntara directamente a un primitivo, ese cambio se lo saltaría: es el fallo del verde azulado que quedó en el anillo de foco, contado en [`docs/audit.md`](../docs/audit.md).

### Dónde vive cada nivel en el archivo

Cada nivel es un grupo de primer nivel del archivo:

```json
{
  "primitive": { … },
  "semantic":  { … },
  "component": { … }
}
```

Así el nivel de un token se lee en su propia ruta, y un alias deja claro hacia dónde apunta.

### Cuándo se crea un token de componente

Solo cuando el componente necesita decidir algo que la capa semántica no decide. Si `Button` usa el color principal tal cual, usa `semantic.color.background.primary` y no hace falta un token propio. Un token de componente que solo copia un semántico, sin aportar nada, es un nivel más que mantener.

**El código de un componente nunca usa primitivos.** Usa sus tokens de componente si los tiene y, si no, los semánticos.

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
| `element` | Sí | Qué parte se pinta | `background` · `text` · `border` · `icon` · `focus-ring` |
| `role` | Sí | Qué significa en la interfaz | `neutral` · `primary` · `danger` · `success` · `warning` · `info` |
| `modifier` | No | Una variante de intensidad | `subtle` · `strong` · `inverse` |
| `state` | No | El estado de interacción | `hover` · `active` · `focus` · `disabled` · `selected` |

Las listas no comparten ninguna palabra, así que un nombre siempre se lee de una sola forma: en `color.background.primary.hover`, `hover` solo puede ser un estado.

**Qué quiere decir cada `modifier`:**

- `subtle`: más suave que el normal. El fondo claro de una etiqueta, un borde que separa sin marcar.
- `strong`: más contraste que el normal.
- `inverse`: para usar encima de un relleno fuerte del mismo rol. El texto blanco del botón principal es `color.text.primary.inverse`.

### El color clínico es otro lenguaje

Los roles de la tabla son de **interfaz**: un botón de borrar, un error de la aplicación, un aviso. El estado de un dato clínico —un resultado fuera de rango, un control vencido— **no se nombra con ellos**.

El principio 2 del [ADR-001](../docs/adr/001-alcance.md) lo exige: el color clínico y el de interfaz no comparten ningún color. Los roles clínicos llevan el prefijo `clinical-` (por ejemplo `color.background.clinical-…`). Qué roles clínicos existen y qué color usa cada uno lo decide el ADR de color. Mientras tanto, no se crea ninguno.

Un token clínico y uno de interfaz nunca pueden apuntar al mismo primitivo.

### Así se nombrarían colores que ya usamos

Para ver la fórmula aplicada. Solo son los nombres: qué primitivo recibe cada uno se decide al construir la capa semántica.

| Dónde está hoy | Clase actual | Nombre semántico |
|---|---|---|
| Fondo del botón principal | `bg-blue-600` | `color.background.primary` |
| …al pasar el ratón | `hover:bg-blue-700` | `color.background.primary.hover` |
| Texto del botón principal | `text-white` | `color.text.primary.inverse` |
| Borde de un campo de texto | `border-neutral-300` | `color.border.neutral` |
| Anillo de foco de un campo | `outline-blue-600` | `color.focus-ring.primary` |
| Anillo de foco de un campo con error | `outline-rose-600` | `color.focus-ring.danger` |
| Fondo de la etiqueta "Al día" | `bg-emerald-50` | `color.background.success.subtle` |
| Texto secundario de una tarjeta | `text-neutral-600` | `color.text.neutral.subtle` |

### Un token que también tiene variantes: `$root`

`color.background.primary` es un token, pero `color.background.primary.hover` lo convierte en grupo. En DTCG algo no puede ser token y grupo a la vez. La salida es `$root`: el valor base va dentro del grupo con ese nombre.

```json
"primary": {
  "$root": { "$value": "{primitive.color.brand.600}", "$description": "…" },
  "hover": { "$value": "{primitive.color.brand.700}", "$description": "…" }
}
```

Para apuntar al valor base, el alias incluye `$root`: `{semantic.color.background.primary.$root}`.

Si una ruta no tiene variantes, no hace falta `$root`: el token va directo.

### Un token de componente

Es el nombre del componente seguido de la misma fórmula, dentro del grupo `component`:

```
component.button.color.background.primary
component.input.color.border.neutral.focus
```

### Los demás tipos de token

La fórmula de color es la única definida. Para el espaciado, los radios o la tipografía semánticos vale la misma idea —primero el tipo, después a qué se aplica, después la variante—, pero sus palabras se fijan aquí cuando se cree el primero, no antes.

---

## El formato: DTCG

Todos los tokens siguen la versión estable del formato DTCG.

| Qué | Regla |
|---|---|
| `$value` | Todo token lo tiene. En un primitivo, el valor; en un semántico o de componente, un alias |
| `$description` | **Todo token lo tiene**, no solo el grupo. En español, porque lo lee el equipo y aparece en Storybook |
| `$type` | Va en el **grupo**, no en cada token. Todos los tokens de un grupo son del mismo tipo |
| Alias | Se escriben `{ruta.del.token}`: la ruta completa desde la raíz del archivo, entre llaves |
| Nombres | Sin puntos, sin llaves y sin empezar por `$`. El punto ya separa las partes de la ruta |

**Qué dice una buena `$description`:** en un primitivo, qué valor es y de dónde sale. En un semántico, **cuándo se usa**, no qué color es: "fondo de la acción principal de una pantalla", no "azul". El color lo dice el alias; la descripción tiene que decir lo que el alias no dice.

**La forma de los valores literales**, que solo aparecen en los primitivos:

| `$type` | `$value` |
|---|---|
| `color` | `{ "colorSpace": "oklch", "components": [0.546, 0.245, 262.881] }` y, si hace falta, `"alpha"` |
| `dimension` | `{ "value": 0.25, "unit": "rem" }`. Solo `px` o `rem` |
| `fontFamily` | Una lista: `["Google Sans", "sans-serif"]` |
| `fontWeight` | Un número: `600` |

**Un alias hereda el tipo.** Un alias en un grupo `"$type": "color"` tiene que apuntar a un token de color.

### Un ejemplo completo

Los tres niveles, en un archivo que pasa el validador:

<!-- ejemplo-dtcg:inicio -->
```json
{
  "primitive": {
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
    }
  },
  "semantic": {
    "color": {
      "$type": "color",
      "background": {
        "primary": {
          "$root": {
            "$value": "{primitive.color.brand.600}",
            "$description": "Fondo de la acción principal de una pantalla."
          },
          "hover": {
            "$value": "{primitive.color.brand.700}",
            "$description": "Fondo de la acción principal al pasar el puntero por encima."
          }
        }
      }
    }
  },
  "component": {
    "button": {
      "color": {
        "$type": "color",
        "background": {
          "primary": {
            "$root": {
              "$value": "{semantic.color.background.primary.$root}",
              "$description": "Fondo del botón principal."
            },
            "hover": {
              "$value": "{semantic.color.background.primary.hover}",
              "$description": "Fondo del botón principal al pasar el puntero por encima."
            }
          }
        }
      }
    }
  }
}
```
<!-- ejemplo-dtcg:fin -->

---

## Antes de añadir un token

Una lista para repasar en cada token nuevo, y en la revisión de la PR que lo trae:

- [ ] Está en `tokens/tokens.json`, dentro del grupo de su nivel.
- [ ] Si es semántico o de componente, su `$value` es un alias, y apunta **solo** al nivel de abajo.
- [ ] Tiene su propio `$description`, que dice para qué sirve.
- [ ] Su grupo tiene `$type`, y el alias apunta a un token de ese mismo tipo.
- [ ] Si es de color, su nombre sigue la fórmula con palabras de las listas.
- [ ] Si es clínico, usa un rol `clinical-` y no comparte primitivo con ningún token de interfaz.
- [ ] El archivo pasa el validador de DTCG.

**Qué controla el validador y qué no.** Un validador de DTCG (por ejemplo, Terrazzo) avisa si un alias apunta a un token que no existe o si un valor tiene la forma equivocada. Lo comprobamos: lo hace. Pero no conoce nuestros niveles: no sabe que un semántico no puede apuntar a otro semántico, ni que un nombre usa palabras fuera de la lista. Eso se revisa a mano en la PR. Y en dos casos es más permisivo que el estándar: acepta medidas en `em` y acepta que algo sea token y grupo a la vez. Que el validador lo acepte no quiere decir que esté bien.

---

## El archivo hoy

`tokens/tokens.json` todavía no sigue este manual. Mientras no se migre, **no lo uses como ejemplo**: usa el de arriba.

| Regla | Cómo está el archivo |
|---|---|
| Tres niveles en grupos `primitive`, `semantic`, `component` | Solo existe el nivel primitivo, y sus tokens están en la raíz, sin el grupo `primitive` |
| Cada token con su `$description` | Ninguno de los 125 lo tiene: solo lo tienen los grupos |
| `$type` en el grupo | ✅ Se cumple |
| Valores literales en forma DTCG | ✅ Se cumple |

Y un hueco que la capa semántica va a necesitar cubrir: **no hay grises ni blanco entre los primitivos.** Solo están las escalas de marca, azul, rojo, naranja y verde. Sin una escala neutra no se pueden construir los textos, los bordes ni los fondos neutros, que son la mayoría de los colores de la interfaz.
