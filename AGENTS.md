# AGENTS.md

Manual de trabajo de este repo. Leelo antes de empezar cualquier tarea acá.

---

## Qué es

Este repo es **Farito DS**, el design system de **Farito**, una app de salud.

Farito es el portal de salud personal de cada usuario: entra y ve sus recetas y la medicación que tiene que tomar, los análisis y chequeos que se hizo en el año, y sus citas (dentista, clínico, oftalmólogo). Además puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente, y ponerse objetivos de revisiones anuales, con un panel de datos y métricas para seguirlo todo.

Farito DS es la capa visual y de interacción de ese portal: los tokens, los componentes y los patrones que hacen que Farito se vea y se comporte igual en todas sus pantallas.

**Lo que eso implica para tu trabajo:** acá se muestra información médica de personas reales. Un valor fuera de rango, un recordatorio de medicación, un control vencido. Dos reglas que atraviesan cualquier decisión:

1. **Claridad antes que estética.** Si hay que elegir entre que algo se vea mejor o se entienda mejor, gana entender.
2. **Sin dramatismo.** La interfaz informa, no diagnostica ni asusta. El color y el tono importan tanto como el dato.

Contexto más amplio del proyecto: [README.md](./README.md).

---

## Decisiones

**Las decisiones del design system viven en `docs/adr/`.** Un ADR es la nota donde queda escrita una decisión y, sobre todo, por qué se tomó.

Tres reglas:

1. **Leelos antes de proponer cualquier cambio que afecte al alcance o a los principios.** Si la tarea toca qué cubre el design system, qué tecnología usa, o cómo se decide algo visual, el ADR ya tiene la respuesta o explica por qué todavía no la hay.
2. **Nunca se contradicen sin escribir un ADR nuevo.** Si una decisión ya tomada estorba, no se rodea ni se ignora en silencio: se escribe otro ADR que la sustituya, diciendo qué cambia y por qué. Una decisión que se incumple sin dejar rastro es peor que no haberla tomado.
3. **Cada ADR nuevo se apunta en la lista de abajo, en la misma PR** que lo crea. Si el ADR entra y la lista no se actualiza, la PR está incompleta.

### Los ADR

| ADR | Qué decide |
|---|---|
| [ADR-001 · Alcance y principios](./docs/adr/001-alcance.md) | Qué cubre Farito DS y qué queda fuera, la tecnología, y los cinco principios con los que se construye |
| [ADR-002 · Cómo se nombran las props](./docs/adr/002-api.md) | Un nombre por idea, igual en todos los componentes y en Figma, según [docs/prop-map.md](./docs/prop-map.md): el que un agente escribiría por defecto. Los atributos de HTML no se renombran, y un nombre nuevo lo propone quien lo necesita y lo decide quien mantiene el design system |
| [ADR-003 · `title` es el encabezado de un componente](./docs/adr/003-title-encabezado.md) | Propuesto. En un componente con encabezado visible (Card, Dialog…), `title` es ese encabezado y no el atributo de HTML. Amplía la excepción de Card de ADR-002 para no escribir un ADR por cada componente con encabezado |

### Si este archivo y un ADR no dicen lo mismo

Manda el ADR. Este manual resume cómo trabajamos; el ADR es dónde se decidió, con su contexto y sus consecuencias. Cuando notes que se contradicen, decilo en vez de elegir por tu cuenta: quiere decir que uno de los dos quedó desactualizado.

## Tecnología

| Pieza | Qué usamos |
|---|---|
| **Librería de UI** | React |
| **Lenguaje** | TypeScript |
| **Build / dev server** | Vite |
| **Estilos** | Tailwind |
| **Iconos** | Tabler Icons |
| **Librería de componentes** | Ninguna |

### Los componentes los hacemos desde cero

No usamos ninguna librería de componentes. Ni MUI, ni Chakra, ni shadcn, ni Radix, ni Ant Design, ni nada por el estilo.

Si una tarea necesita un botón, un modal, un select o un tooltip, **lo construimos acá**. Ese es el punto del repo: los componentes de Farito son nuestros.

**Antes de agregar cualquier dependencia nueva de UI, preguntá.** No la instales por tu cuenta aunque parezca que simplifica la tarea.

### Reglas de estilos

- Los estilos van con Tailwind. Evitá CSS suelto salvo que Tailwind genuinamente no llegue.
- Los valores de diseño (color, espaciado, tipografía) salen de los tokens, no hardcodeados en las clases.
- Modo claro y oscuro: cualquier componente nuevo tiene que funcionar en los dos.

### Iconos

Siempre Tabler Icons. No mezcles sets de iconos ni pegues SVGs sueltos cuando Tabler ya tiene el que necesitás.

### Accesibilidad

Como no partimos de primitivas accesibles ya hechas, la accesibilidad es responsabilidad de cada componente que escribimos: foco visible, navegación por teclado, roles y etiquetas ARIA correctos, contraste suficiente, targets táctiles de tamaño usable. No es un pulido final, es requisito para que el componente se considere terminado.

Las cuatro reglas que cubre el design system, con ejemplos y checklist, están en [docs/accesibilidad.md](./docs/accesibilidad.md).

---

## Cómo trabajamos

### Qué va en cada idioma

| Qué | Idioma |
|---|---|
| Conversaciones | Español |
| Mensajes de commit | Español |
| Descripciones de PR | Español |
| **El código**: nombres de variables, constantes, funciones, tipos, props, archivos | **Inglés** |
| **Los comentarios del código** y la documentación de componentes | **Inglés** |
| Los textos que ve el usuario en pantalla | Español |

El código en inglés porque es la convención del ecosistema: React, Tailwind y Tabler ya están en inglés, y mezclar `VARIANTES` con `variant` dentro del mismo archivo se lee mal.

Los textos de pantalla en español porque Farito es un producto en español. No se traducen por ser "texto en el código": no son código, son contenido.

### Siempre en una rama, siempre con PR

A partir de ahora, **nunca commitees directo a `main`**. Cada cambio va así:

1. Rama nueva desde `main`.
2. Commits en esa rama.
3. PR hacia `main`.

Esto vale incluso para cambios chiquitos. Si una tarea parece demasiado simple como para justificar una rama, igual hacé la rama.

### Explicá los cambios sin jerga

Los mensajes de commit y las descripciones de PR se escriben para que los entienda cualquiera del equipo, no solo quien programa.

Contá **qué cambia y por qué**, en lenguaje llano. Nada de volcar términos técnicos sin explicar o asumir que se entiende el contexto.

| En vez de | Escribí |
|---|---|
| "Refactor del provider de theming con memoización del context value" | "El cambio de modo claro a oscuro era lento. Ahora la pantalla se redibuja solo donde hace falta." |
| "Fix a11y en Button" | "El botón no se podía usar con el teclado. Ahora sí, y se ve con claridad cuál está seleccionado." |

### Si tocás `package.json`, actualizá `package-lock.json`

Van juntos, **en la misma PR**. Siempre.

Si agregás, sacás o cambiás la versión de una dependencia, el lockfile tiene que reflejarlo en ese mismo cambio. Una PR que modifica `package.json` sin su `package-lock.json` está incompleta.

La forma práctica: instalá con `npm`, dejá que actualice el lockfile solo, y commiteá los dos archivos juntos. No edites el lockfile a mano.
