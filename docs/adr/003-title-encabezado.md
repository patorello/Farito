# ADR-003 · `title` es el encabezado de un componente

- **Autor:** Patricio Torello
- **Fecha:** 18 de diciembre de 2026
- **Cambia:** el punto 3 de [ADR-002](./002-api.md), la excepción de `title`
- **La lista de nombres:** [docs/prop-map.md](../prop-map.md)

---

## Estado

**Propuesto.**

Amplía una de las dos excepciones del punto 3 de [ADR-002](./002-api.md). Hasta ahora `title` era el encabezado solo en Card. Con este ADR, `title` es el encabezado visible de **cualquier** componente de Farito DS que tenga uno. El resto de ADR-002 sigue igual, incluida la excepción de `size` en Input.

---

## Contexto

ADR-002 deja que Card use `title` para su encabezado, aunque HTML ya tenga un atributo `title` con otro significado (el globo que aparece al pasar el ratón). Lo hace porque es el nombre que cualquiera escribe para el encabezado de una tarjeta. Y cierra la puerta: una tercera excepción necesita otro ADR.

**Llega Dialog, la ventana modal, y también tiene encabezado.** Para el encabezado de una ventana, el nombre que escribe un agente es otra vez `title`. Las otras salidas chocan con ADR-002:

- **Otro nombre, como `heading`.** Rompe el punto 1: la misma idea, el encabezado de un bloque, tendría dos nombres según el componente. Quien escribió `title` en Card escribiría `title` en Dialog, y TypeScript lo frenaría.
- **Usar `title` en Dialog sin escribir nada.** Rompe el punto 3: sería una tercera excepción sin ADR.

Esto va a volver a pasar: un panel lateral o un estado vacío también tendrían encabezado. Una excepción por componente obligaría a escribir un ADR cada vez para decidir lo mismo.

---

## Decisión

**En un componente de Farito DS, `title` es su encabezado visible.** Vale para Card, para Dialog y para cualquier componente que tenga un encabezado propio. El componente lo pinta con el elemento de encabezado que le toque (`h2`, `h3`…), no con el atributo `title` de HTML.

En esos componentes, **el atributo `title` de HTML no está disponible.** Tampoco hace falta: un globo que solo aparece con el ratón no lo ve quien usa el teclado ni quien usa una pantalla táctil, y muchos lectores de pantalla no lo leen ([docs/accesibilidad.md](../accesibilidad.md)). Lo que haga falta decir se escribe en pantalla.

En los componentes **sin** encabezado propio, como Button, Input o Badge, `title` sigue siendo el atributo de HTML, con su significado de siempre, como dice ADR-002.

La lista de componentes que usan `title` así está en [docs/prop-map.md](../prop-map.md). Añadir uno no necesita otro ADR: basta con que el componente tenga un encabezado visible y que la PR lo apunte en el mapa.

---

## Consecuencias

### Lo que mejora

- **Un nombre para el encabezado, en todos los componentes.** Lo que se aprende en Card sirve en Dialog y en los que vengan.
- **No hace falta un ADR por cada componente con encabezado.** La decisión se toma una vez.

### Lo que cuesta

- **Esos componentes pierden el `title` de HTML.** Si alguna vez hiciera falta un globo de ayuda, sería otro componente (un tooltip), no ese atributo.
- **`title` significa dos cosas según el componente.** En Card o Dialog es el encabezado; en Button o Input es el atributo de HTML. La regla para saber cuál es sencilla (¿el componente tiene encabezado?), pero hay que conocerla.

### El riesgo que asumimos

Que se use para piezas que no son un encabezado: el texto de un aviso, la etiqueta de un campo. La etiqueta de un campo ya tiene su nombre en el mapa, `label`, que prohíbe `title`. Para el resto, la señal sería un componente que pasa `title` a algo que no es un `h2`, `h3` o `h4`, y se revisa en la PR.
