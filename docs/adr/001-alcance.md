# ADR-001 · Alcance y principios

- **Autor:** Patricio Torello
- **Fecha:** 5 de diciembre de 2026
- **Contexto de partida:** [docs/audit.md](../audit.md)

---

## Estado

**Aceptado.**

Es el primer ADR de Farito DS. Fija qué cubre el design system y bajo qué principios se construye. Lo que decida un ADR posterior sobre un punto concreto manda sobre lo que diga este.

---

## Contexto

Farito DS es el design system de **Farito**, el portal de salud personal donde cada persona ve sus recetas y su medicación, sus análisis y chequeos del año, sus citas, sus notas de consulta y sus objetivos de revisión.

Hoy el sistema tiene cuatro componentes hechos desde cero —Button, Input, Card y Badge—, Storybook, y una pantalla construida con ellos. No tiene tokens, ni reglas escritas, ni criterio sobre cuándo algo pasa a ser componente.

La auditoría de `docs/audit.md` midió qué pasa en esas condiciones. Lo relevante para este ADR:

**El color de marca se repite a mano y se rompe en silencio.** Cuando el color principal pasó de verde azulado a azul, el botón se actualizó y el anillo de foco del campo de texto no (`Input.tsx:124`, ya corregido). Al construir la primera pantalla volvió a pasar: la burbuja de mensaje repite `bg-blue-600` a mano (`before.tsx:86`), así que el próximo cambio de marca la dejará atrás. Nada falla cuando esto ocurre: simplemente queda mal.

**No hay escala, así que cada archivo inventa la suya.** Seis radios de esquina distintos entre cuatro componentes y una pantalla, sin ninguna regla que los relacione. Cinco valores arbitrarios repartidos por el código (`text-[11px]`, `max-w-[78%]`, `text-[10px]` dos veces y `text-[9px]`) que no salen de ninguna escala. El grosor de trazo de los iconos escrito nueve veces.

**Sin regla, copiar sale más barato que reutilizar.** El contenedor de la conversación reescribe las clases de `Card` solo para cambiarle el fondo (`before.tsx:192`). El mismo bloque de aviso está pegado tres veces en el mismo archivo. Dos componentes viven escondidos dentro de una pantalla, así que no salen en Storybook ni figuran en la tabla de estado.

**La accesibilidad depende de que alguien se acuerde de medir.** Dos fallos reales de contraste se encontraron midiendo, no mirando: el verde del botón principal daba 3.67 cuando el mínimo es 4.5, y el azul vivo daba 3.76. Los dos se veían perfectamente bien a ojo y pasaban el revisor de código sin una queja.

**El rojo significa tres cosas a la vez.** Hoy el mismo `rose` sirve para borrar un turno, para un error de la aplicación y para un análisis fuera de rango. En una app de salud eso le dice al usuario que un colesterol alto y un fallo de conexión son lo mismo.

Lo que tienen en común estos cinco puntos es que **no se escribieron por descuido**. Los escribió quien hizo los componentes, con los componentes a la vista, en la misma semana. Pasaron porque no había nada que lo impidiera. Este ADR escribe lo que hacía falta que hubiera.

---

## Decisión

### Alcance

Farito DS cubre **la interfaz web del portal de Farito**: lo que la persona ve y toca cuando entra a consultar su salud.

**Queda fuera, por ahora, el panel de datos y métricas.** Las reglas de un gráfico no son las de un botón: paletas secuenciales, series, ejes y leyendas necesitan decisiones propias que no se pueden deducir de los componentes de formulario. Se decidirán en un ADR aparte, cuando haya pantallas de panel sobre la mesa.

También quedan fuera la web de marketing y los emails.

### Tecnología

React con TypeScript, Tailwind para los estilos, Tabler Icons para los iconos, y **ninguna librería de componentes**.

Cada componente se construye desde cero sobre esa base. Ni MUI, ni Chakra, ni shadcn, ni Radix, ni primitivas de terceros: si hace falta un botón, un modal, un select o un tooltip, se escribe aquí. Es el principio 5, y abajo está qué implica.

### Los cinco principios

Cada uno se puede comprobar. Si no se puede comprobar, no es un principio: es una intención.

#### 1. Todo valor visual sale de un token

Ningún color, radio, espaciado ni tamaño de texto se escribe a mano dentro de un componente o una pantalla. Se usa el token que lo nombra.

**Los tokens viven en un único archivo: `tokens/tokens.json`.** Es la fuente: no hay un segundo archivo de tokens, ni variables de CSS propias, ni constantes en el código que definan valores de diseño por su cuenta. Si un valor no está en ese archivo, no es un token.

Si alguna vez hace falta llevar los tokens a otro formato —por ejemplo, variables de CSS para que Tailwind las use—, ese archivo **se genera** a partir de `tokens/tokens.json` y no se edita a mano. Así hay una sola fuente aunque haya varias salidas.

> **Cómo se comprueba:** dos búsquedas en el código.
>
> 1. Buscar en `src/` clases de Tailwind con valor literal (`bg-blue-600`, `rounded-2xl`, `text-[11px]`) y valores en hexadecimal. El resultado tiene que ser cero.
> 2. Buscar en el repositorio archivos que definan valores de diseño. El único tiene que ser `tokens/tokens.json`; cualquier otro, o es una salida generada a partir de él, o sobra.

#### 2. El color nunca viaja solo, y nunca significa dos cosas

Dos reglas sobre lo mismo: cuánto peso puede cargar el color.

**No viaja solo.** Ningún estado se comunica únicamente con color. Siempre lo acompaña texto, un icono o una forma.

**No significa dos cosas.** Un valor clínico fuera de rango no se pinta con el mismo color que un botón de borrar o que un error de conexión. El estado clínico y el estado de interfaz son dos lenguajes y se mantienen separados.

Este principio enuncia la separación; qué colores concretos usa cada lenguaje se decide en el ADR de color.

> **Cómo se comprueba, la primera mitad:** abrir en Storybook la historia de cada estado y comprobar que, además del color, hay **texto o icono visible que diga lo mismo**. Es un sí o un no por estado.
>
> El texto no tiene por qué estar dentro del mismo elemento que lleva el color: en un campo con error, el color está en el borde y el mensaje va debajo. Lo que se comprueba es que el estado se entienda mirando el componente entero.

> **Cómo se comprueba, la segunda mitad:** hacer dos listas leyendo el código y comprobar que **no comparten ningún color**:
>
> - Los colores que aparecen donde se muestra un dato clínico: resultado de análisis, estado de una medicación, vencimiento de un control.
> - Los colores de la variante destructiva de los botones y de los mensajes de error de la aplicación.
>
> No hace falta esperar a los tokens: hoy mismo se puede hacer la comparación sobre las clases escritas en los componentes y las pantallas. Hecha hoy, da que **sí comparten** color, y por eso el principio aparece como no cumplido más abajo.

#### 3. Nada se considera terminado sin cumplir WCAG AA

Es requisito de entrada, no un pulido posterior. Cubre contraste (4.5:1 en texto, 3:1 en lo que no es texto), foco visible, manejo completo con teclado, y etiquetas y roles correctos.

> **Cómo se comprueba:** en Storybook, sobre cada historia del componente, cuatro medidas con resultado numérico o de sí o no:
>
> 1. Contraste del texto sobre su fondo: **4.5 o más**.
> 2. Contraste de lo que no es texto sobre su fondo: **3 o más**. Cuenta lo que hace falta para identificar un control o su estado: el borde de un campo, el de un botón que se distingue por su contorno, el anillo de foco, un icono que comunique algo. **No cuenta** el borde de un contenedor como una tarjeta, que es decoración y no identifica ningún control.
> 3. Con el tabulador se llega a todos los controles, y en cada parada **el contorno de foco se ve**.
> 4. Cada campo tiene una etiqueta unida a él, y cada control que solo lleva icono tiene `aria-label`.
>
> Los dos fallos de contraste que ya encontramos pasaban el revisor de código y se veían bien a ojo: solo aparecieron al medir.

#### 4. Lo visual vive en los componentes, no en las pantallas

Una pantalla compone piezas del sistema y las coloca. Lo que aporta es **disposición**: en qué orden va cada cosa, cuánto espacio hay entre secciones, qué se ve en pantalla ancha y qué en estrecha.

**Una pantalla no vuelve a dibujar algo que ya existe.** Si un componente casi sirve pero le falta una posibilidad, se le añade esa posibilidad al componente; no se copian sus clases para retocarlas por fuera.

`before.tsx:192` es el ejemplo de lo que esto prohíbe: reescribe las clases de la caja de `Card` solo para cambiarle el fondo, porque `Card` no admitía otro. Lo correcto habría sido dárselo a `Card`.

**Un patrón que necesita una segunda pantalla se muda a `src/components/`**, con su historia en Storybook y su fila en `docs/componentes.md`, en la misma PR. Mientras lo use una sola pantalla puede vivir ahí, pero vive como un componente local con su nombre, no como marcado repetido dentro del cuerpo.

El criterio para mudarlo no es cuántas veces se repite dentro de un archivo, sino que lo necesite otra pantalla: evita inventar abstracciones con un solo caso, que es el error contrario y también caro.

> **Cómo se comprueba, que las pantallas no dibujen:** buscar en `src/screens/` clases de **color, borde, radio y sombra** (`bg-`, `text-` de color, `border-`, `ring-`, `rounded-`, `shadow-`). El resultado tiene que ser cero. Lo único que queda en una pantalla son clases de disposición: `flex`, `grid`, `gap`, márgenes y anchos.
>
> Una excepción, y está nombrada: `src/screens/tailwind.tsx` es la página que existe precisamente para mostrar los colores y radios de Tailwind, así que ahí las clases de color son su contenido, no su estilo.

> **Cómo se comprueba, que lo compartido esté extraído:** dos pasos, porque uno solo no detecta el incumplimiento.
>
> 1. **Buscar lo que falta por extraer:** ningún bloque de marcado con las mismas clases de aspecto aparece en dos archivos distintos de `src/screens/`. Si aparece, es un componente sin extraer.
> 2. **Comprobar lo ya extraído:** para cada componente que usan dos o más pantallas existen las tres cosas: el archivo en `src/components/`, su historia abierta en Storybook, y su fila en `docs/componentes.md`.

#### 5. Cada componente se construye desde cero, con nuestra tecnología

React con TypeScript para el comportamiento, Tailwind para el aspecto. **Ninguna librería de componentes ni primitivas de terceros.**

El motivo no es orgullo: es que en una app de salud la accesibilidad y el comportamiento de cada pieza son decisiones nuestras, y heredarlas de una librería significa heredar también sus supuestos sobre qué es un error, qué es urgente y cómo se anuncia. Al escribirlas nosotros, el principio 3 es algo que controlamos, no algo que esperamos que alguien más haya hecho bien.

La contrapartida es real y hay que decirla: construir desde cero quiere decir que la accesibilidad de cada componente es trabajo nuestro, no un regalo del paquete.

Los estilos van en clases de Tailwind sobre el propio componente. Sin hojas de CSS sueltas, salvo que Tailwind genuinamente no llegue.

> **Cómo se comprueba:** en `package.json` no hay ninguna dependencia de librería de componentes ni de primitivas de interfaz. En `src/` el único archivo de CSS es el que carga Tailwind.

### Dónde se comprueba cada principio

| # | Principio | Revisando el código | Mirándolo en Storybook |
|---|---|---|---|
| 1 | Todo valor visual sale de un token | ✅ Cero clases con valor literal y cero hexadecimales en `src/`, y un único archivo de tokens: `tokens/tokens.json` | — |
| 2 | El color nunca viaja solo, y nunca significa dos cosas | ✅ Las dos listas de color, la clínica y la de interfaz, sin valores en común | ✅ En la historia de cada estado: ¿hay texto o icono además del color? |
| 3 | Nada terminado sin cumplir WCAG AA | — | ✅ Sobre cada historia: contraste de texto 4.5, de controles 3, foco visible al tabular, etiquetas unidas |
| 4 | Lo visual vive en los componentes | ✅ Cero clases de color, borde, radio y sombra en `src/screens/`, y ningún bloque repetido entre dos pantallas | ✅ Que la historia del componente extraído abre y se ve |
| 5 | Cada componente se construye desde cero | ✅ `package.json` sin librería de componentes; un solo CSS en `src/` | — |

Dos principios necesitan las dos cosas: el 2 y el 4, porque cada uno junta dos reglas que se comprueban de forma distinta, una mirando la pantalla y otra leyendo el código. El 1 y el 5 se resuelven enteros en el código; el 3, entero en Storybook.

### Cómo se hacen cumplir

Por revisión de PR, no por comprobación automática. La regla está escrita y quien revisa la aplica.

Es una decisión consciente de coste: automatizar el principio 1 requiere construir una comprobación propia, y hoy pesa más tener las reglas escritas que tenerlas vigiladas por una máquina.

---

## Consecuencias

### Lo que mejora

- **El cambio de marca deja de romperse en silencio.** Con el principio 1, cambiar el azul es editar un valor. Hoy es buscar por todo el repositorio y esperar no olvidarse de ninguno, que es exactamente lo que ya falló dos veces.
- **Las pantallas dejan de inventar.** El principio 4 da una respuesta clara a "¿esto lo extraigo o lo dejo aquí?", que es la pregunta que, sin respuesta, produjo la caja de `Card` copiada.
- **La accesibilidad deja de depender de que alguien se acuerde.** El principio 3 la convierte en condición de entrada.
- **El usuario deja de recibir señales contradictorias.** El principio 2 impide que un resultado clínico y un botón de borrar se vean igual.
- **Las pantallas dejan de reescribir lo que ya existe.** El principio 4 junta dos reglas a propósito: una dice cuándo se extrae un patrón compartido, y la otra prohíbe reescribir por fuera lo que un componente ya resuelve. Hacía falta la segunda, porque la caja de `Card` copiada se usó en una sola pantalla y la primera la habría dejado pasar.

### Lo que cuesta

- **Hay que llevar los tokens a los componentes antes de poder cumplir el principio 1.** Las capas primitiva y semántica ya existen en `tokens/tokens.json`, pero los componentes siguen con los colores de Tailwind escritos a mano. Hasta que pasen a usar los semánticos, el principio está escrito pero no se cumple.
- **Los cuatro componentes existentes no cumplen el principio 1.** Habrá que migrarlos. La auditoría ya lista qué hay que cambiar en cada uno, con archivo y línea.
- **`before.tsx` se queda como está.** Es la foto del antes, guardada en la rama `antes`. No se migra: su valor es servir de comparación.
- **Medir accesibilidad a mano lleva tiempo.** Cada componente nuevo exige medir contraste y recorrerlo con el teclado.
- **Los componentes van a tener que crecer.** El principio 4 obliga a que, cuando a un componente le falte una posibilidad, se le añada. `Card` tendrá que admitir otro fondo. Cada caso así es trabajo dentro del componente en vez de un retoque rápido en la pantalla: más lento al escribirlo, más barato después.
- **La accesibilidad queda entera de nuestro lado.** El principio 5 renuncia a heredar ese trabajo de una librería. Es a propósito, porque también evita heredar sus supuestos sobre qué es un error y cómo se anuncia, pero significa que cada componente lo resuelve por su cuenta.

### Dónde estamos hoy

De los cinco principios:

| Principio | Estado |
|---|---|
| 5 · Desde cero con nuestra tecnología | **Se cumple.** No hay ninguna librería de componentes en las dependencias, y el único CSS de `src/` es el que carga Tailwind |
| 2 · El color nunca viaja solo… | **Se cumple la primera mitad.** Comprobado sobre las 18 historias en los dos modos: 178 elementos con color de estado, todos acompañados de texto o icono |
| 2 · …y nunca significa dos cosas | **No se cumple la segunda mitad.** Hoy el mismo rojo sirve para el dato clínico, para el botón de borrar y para el error de la aplicación |
| 1 · Todo valor sale de un token | **Se cumple en los componentes.** La fuente única existe: `tokens/tokens.json`, con sus tres capas (primitiva, semántica y de componentes), y es el único archivo de tokens del repositorio. Los cuatro componentes la usan en los dos modos, a través de las clases que genera `npm run tokens`: ni paleta ni escalas de Tailwind, ni clases `dark:`. El modo oscuro está en los propios tokens ([tokens/README.md](../../tokens/README.md#el-modo-oscuro)). Queda un valor de marca fuera del archivo: `public/favicon.svg` lleva `#155DFC` escrito, porque un SVG no puede leer tokens; según este principio, debería generarse a partir de `tokens/tokens.json` |
| 3 · WCAG AA | **Se cumple el contraste, en los dos modos.** Medido sobre las 18 historias en claro y en oscuro: 160 medidas de texto, texto de ejemplo y borde de control, ninguna por debajo del mínimo. Las más justas: en claro, el texto de la etiqueta "Al día" (4.72) y el borde del botón secundario (4.74); en oscuro, el texto del botón de borrar (4.77) y el borde del botón secundario (3.78). Hasta ahora el borde de los campos daba 1.48 en claro y 1.91 en oscuro; se arregló con los tokens. **El teclado y el foco, también:** cada componente tiene una historia `Keyboard` que lo recorre con Tab, comprueba el orden, que Enter y Espacio funcionan y que el anillo de foco doble se ve con 3 : 1 sobre lo que tiene detrás, en los dos modos. **Los nombres accesibles, también:** el complemento de accesibilidad de Storybook pasa axe por cada historia (ningún fallo en las de los componentes, en los dos modos), y TypeScript no deja escribir un botón o un campo sin nombre |
| 4 · Lo visual vive en los componentes | **No se cumple.** `before.tsx` lleva clases de aspecto y reescribe la caja de `Card`; se deja así a propósito, como foto del antes. Y al ejecutar la comprobación apareció otro caso: la línea pequeña en mayúsculas de la cabecera está repetida en `before.tsx:157` y `tailwind.tsx:110`, así que debería ser un componente |

### Lo que este ADR deja sin decidir

- ~~**Los tokens en modo oscuro.**~~ Resuelto en los tokens: cada color semántico guarda su valor oscuro en el mismo token ([tokens/README.md](../../tokens/README.md#el-modo-oscuro)). No tiene ADR propio.
- **Qué colores usa el lenguaje clínico.** El principio 2 dice que están separados; no dice cuáles son.
- **El panel de datos y métricas**, entero.
- **Cómo se distribuye el design system** si algún día lo consume más de un producto.

### El riesgo que asumimos

Que las reglas se cumplan depende de que alguien las mire en cada revisión. Un principio que nadie comprueba es una intención escrita.

La señal de que esto está fallando sería concreta: una PR que entra con un color escrito a mano. Si eso ocurre más de una vez, la decisión de no automatizar hay que revisarla, y este ADR se sustituye por otro que sí lo haga.
