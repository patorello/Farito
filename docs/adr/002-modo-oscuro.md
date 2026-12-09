# ADR-002 · El modo oscuro en los tokens

- **Autor:** Patricio Torello
- **Fecha:** 9 de diciembre de 2026
- **Parte de:** [ADR-001 · Alcance y principios](./001-alcance.md), que dejaba esta decisión pendiente

---

## Estado

**Propuesto.**

---

## Contexto

Farito tiene que verse bien en modo claro y en modo oscuro: lo pide el manual del repositorio para cualquier componente.

Hasta ahora los tokens tenían un solo valor por color, pensado para el modo claro. Los componentes resolvían el oscuro por su cuenta, con clases `dark:` y colores de la paleta de Tailwind escritos a mano (`dark:bg-neutral-900`, `dark:text-rose-300`…). Eso tenía tres problemas:

- **Rompía el principio 1 del ADR-001.** Todo valor visual tiene que salir de un token, y la mitad de los colores de cada componente no salía.
- **Cada componente decidía su propio oscuro.** El botón, el campo y la etiqueta elegían cada uno sus rojos de error en modo oscuro, sin pasar por un token común.
- **El oscuro no se medía.** El borde de los campos daba 1.91 de contraste en oscuro, cuando un control necesita 3, y nadie lo había visto porque el valor no estaba en ningún sitio que se revisara.

El ADR-001 lo dejó escrito como pendiente: *"hace falta decidir cómo se expresa el modo oscuro en los tokens"*.

---

## Decisión

**Cada color semántico guarda su valor oscuro en el mismo token, en `$extensions.mode.dark`.**

```json
"background": {
  "brand": {
    "$root": {
      "$value": "{color.brand.600}",
      "$description": "Relleno de la acción principal de una pantalla, como el botón principal.",
      "$extensions": { "mode": { "dark": "{color.brand.600}" } }
    }
  }
}
```

En detalle:

1. **Solo los colores semánticos tienen valor oscuro.** Los 57.
2. **Los primitivos no cambian.** Son la paleta: `color.brand.600` es el mismo azul en los dos modos. Lo que cambia es qué primitivo elige cada semántico.
3. **Los tokens de componente no llevan valor oscuro.** Apuntan a un semántico, y el semántico ya cambia. `button.background.brand` se vuelve oscuro solo.
4. **El valor oscuro es un alias a un primitivo**, con la misma regla que `$value`: el semántico solo apunta al nivel de abajo.
5. **El modo lo decide el sistema operativo** de cada persona. No hay un botón para cambiarlo dentro de Farito.
6. **Lo aplica el archivo generado.** `npm run tokens` escribe en `src/styles/tokens.css` un bloque que, cuando el sistema está en oscuro, cambia cada variable semántica a su valor oscuro. Los componentes no escriben ninguna clase `dark:`.

`$extensions` es el sitio que el formato DTCG reserva para datos propios de cada herramienta. El validador que usamos (Terrazzo) comprueba los alias de dentro: si un valor oscuro apunta a un primitivo que no existe, falla.

---

## Alternativas que se descartaron

| Alternativa | Por qué no |
|---|---|
| **Un archivo de tokens por modo** (`tokens.light.json`, `tokens.dark.json`) | Rompe el principio 1: la fuente es un único archivo. Y separa lo que se tiene que revisar junto: al cambiar un color, el valor oscuro queda en otro archivo y es fácil olvidarlo |
| **Un grupo aparte de semánticos oscuros** (`semantic-dark.color.background.brand`) | Duplica todos los nombres. Los componentes tendrían que saber qué grupo leer según el modo, que es justo lo que queremos sacar de ellos |
| **Valor oscuro en cada token de componente** | Serían 148 decisiones en vez de 57, y dos componentes podrían elegir oscuros distintos para el mismo significado, que es el problema de partida |
| **Seguir con `dark:` en los componentes** | Es lo que había. Deja el oscuro fuera de los tokens y sin medir |

---

## Consecuencias

### Lo que mejora

- **El oscuro se decide una vez por significado.** Hay un solo rojo de error en oscuro, y todos los componentes que muestran un error lo usan.
- **Cambiar un color oscuro es editar una línea** de `tokens/tokens.json`.
- **El oscuro se puede revisar.** Está escrito al lado del claro, en el mismo token, y aparece en la página Fundamentos/Semánticos de Storybook.
- **Los componentes se simplifican.** No llevan ninguna clase `dark:`.

### Lo que cuesta

- **Cada color semántico nuevo necesita dos decisiones**, una por modo, y su contraste medido en los dos.
- **Se pierde la posibilidad de que un componente tenga un oscuro propio** distinto del de su significado. Si alguna vez hace falta, es un token semántico nuevo, no una excepción en el componente.
- **No hay un selector de modo dentro de Farito.** Si se quiere uno, este ADR se sustituye: el valor oscuro ya está en los tokens, lo que cambiaría es cómo se activa.

### Cómo se comprueba

> 1. En `tokens/tokens.json`, cada token dentro de `semantic.color` tiene `$extensions.mode.dark`, y apunta a un primitivo.
> 2. Ningún token fuera de `semantic.color` tiene `$extensions.mode`.
> 3. En `src/components` no hay ninguna clase `dark:`.
> 4. El contraste se mide en los dos modos (principio 3 del ADR-001).

Medido al escribir este ADR, sobre las 18 historias de Storybook en los dos modos: 160 medidas de texto, texto de ejemplo y borde de control, ninguna por debajo del mínimo. Las más justas en oscuro: el texto del botón de borrar (4.77, pide 4.5) y el borde del botón secundario (3.78, pide 3).
