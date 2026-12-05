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

React con TypeScript, Tailwind para los estilos, Tabler Icons para los iconos, y **ninguna librería de componentes**: los componentes de Farito son nuestros.

### Los cinco principios

Cada uno se puede comprobar. Si no se puede comprobar, no es un principio: es una intención.

#### 1. Todo valor visual sale de un token

Ningún color, radio, espaciado ni tamaño de texto se escribe a mano dentro de un componente o una pantalla. Se usa el token que lo nombra.

> **Cómo se comprueba:** buscar en `src/` clases de Tailwind con valor literal (`bg-blue-600`, `rounded-2xl`, `text-[11px]`) y valores en hexadecimal. El resultado tiene que ser cero, salvo en la definición de los propios tokens.

#### 2. El color nunca viaja solo

Ningún estado se comunica únicamente con color. Siempre lo acompaña texto, un icono o una forma.

> **Cómo se comprueba:** para cada estado que use color —error de campo, tono de etiqueta, resultado fuera de rango—, comprobar que al quitarle el color sigue entendiéndose qué dice.

#### 3. Nada se considera terminado sin cumplir WCAG AA

Es requisito de entrada, no un pulido posterior. Cubre contraste (4.5:1 en texto, 3:1 en lo que no es texto), foco visible, manejo completo con teclado, y etiquetas y roles correctos.

> **Cómo se comprueba:** medir el contraste de cada combinación en el navegador, recorrer el componente con el tabulador, y verificar que cada campo tiene su etiqueta asociada. Los dos fallos que ya encontramos solo aparecieron al medir.

#### 4. El estado clínico y el estado de interfaz no comparten color

Un valor fuera de rango no se pinta con el mismo color que un botón de borrar o que un error de conexión. Son dos lenguajes distintos y se mantienen separados.

Este principio enuncia la separación; qué colores concretos usa cada lenguaje se decide en el ADR de color.

> **Cómo se comprueba:** los tokens de estado clínico y los de estado de interfaz no comparten ningún valor. Se compara una lista con la otra.

#### 5. Un patrón que necesita una segunda pantalla se vuelve componente

Mientras algo lo use una sola pantalla, puede vivir en esa pantalla. En cuanto una segunda lo necesita, se muda a `src/components/` **con su historia en Storybook y su fila en `docs/componentes.md`**, en la misma PR.

El criterio no es cuántas veces se repite dentro de un archivo, sino que lo necesite otra pantalla: evita inventar abstracciones con un solo caso, que es el error contrario y también caro.

> **Cómo se comprueba:** para cada componente usado por dos o más pantallas, existen las tres cosas: el archivo en `src/components/`, su historia, y su fila en la tabla de estado.

### Cómo se hacen cumplir

Por revisión de PR, no por comprobación automática. La regla está escrita y quien revisa la aplica.

Es una decisión consciente de coste: automatizar el principio 1 requiere construir una comprobación propia, y hoy pesa más tener las reglas escritas que tenerlas vigiladas por una máquina.

---

## Consecuencias

### Lo que mejora

- **El cambio de marca deja de romperse en silencio.** Con el principio 1, cambiar el azul es editar un valor. Hoy es buscar por todo el repositorio y esperar no olvidarse de ninguno, que es exactamente lo que ya falló dos veces.
- **Las pantallas dejan de inventar.** El principio 5 da una respuesta clara a "¿esto lo extraigo o lo dejo aquí?", que es la pregunta que, sin respuesta, produjo la caja de `Card` copiada.
- **La accesibilidad deja de depender de que alguien se acuerde.** El principio 3 la convierte en condición de entrada.
- **El usuario deja de recibir señales contradictorias.** El principio 4 impide que un resultado clínico y un botón de borrar se vean igual.

### Lo que cuesta

- **Hay que construir los tokens antes de poder cumplir el principio 1.** Mientras no existan, el principio está escrito pero no se puede aplicar: es trabajo pendiente, no una regla vigente.
- **Los cuatro componentes existentes no cumplen el principio 1.** Habrá que migrarlos. La auditoría ya lista qué hay que cambiar en cada uno, con archivo y línea.
- **`before.tsx` se queda como está.** Es la foto del antes, guardada en la rama `antes`. No se migra: su valor es servir de comparación.
- **Medir accesibilidad a mano lleva tiempo.** Cada componente nuevo exige medir contraste y recorrerlo con el teclado.

### Lo que este ADR deja sin decidir

- **Los valores concretos de los tokens**: qué azul, qué escala de radios, qué espaciados. Van en el ADR de tokens.
- **Qué colores usa el lenguaje clínico.** El principio 4 dice que están separados; no dice cuáles son.
- **El panel de datos y métricas**, entero.
- **Cómo se distribuye el design system** si algún día lo consume más de un producto.

### El riesgo que asumimos

Que las reglas se cumplan depende de que alguien las mire en cada revisión. Un principio que nadie comprueba es una intención escrita.

La señal de que esto está fallando sería concreta: una PR que entra con un color escrito a mano. Si eso ocurre más de una vez, la decisión de no automatizar hay que revisarla, y este ADR se sustituye por otro que sí lo haga.
