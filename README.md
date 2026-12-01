# Farito DS

Design system de **Farito**, la app de salud donde cada persona tiene su portal: sus recetas, sus análisis, sus citas y sus objetivos de salud del año, todo en un solo lugar.

Este repo es la parte visual y de interacción de ese portal: los componentes, los patrones y las decisiones de diseño que hacen que Farito se vea y se comporte igual en todas sus pantallas.

---

## Qué es Farito

Farito es el portal de salud personal de cada usuario. La idea es simple: tu historia de salud suele estar repartida entre el médico, la obra social, el laboratorio, la app del dentista y un cajón con papeles. Farito la junta.

Adentro, cada persona puede:

| Área | Qué hace |
|---|---|
| **Recetas y medicación** | Ver sus recetas vigentes y qué tiene que tomar, cuándo y en qué dosis. |
| **Análisis y chequeos** | Seguir los estudios que se hizo en el año, con sus resultados y su evolución. |
| **Citas** | Tener a mano los turnos: dentista, clínico, oftalmólogo, lo que sea. |
| **Consultas grabadas y notas** | Grabar la consulta médica y tomar notas, para no salir del consultorio con la mitad olvidada. |
| **Agente de IA** | Hablar sobre cómo se siente, en lenguaje normal, sin tener que traducir todo a términos clínicos. |
| **Objetivos anuales** | Ponerse metas de revisiones al año — vista, dientes, medicina general — y hacerles seguimiento. |
| **Panel de datos y métricas** | Ver todo junto: qué cumplió, qué viene, qué está pendiente. |

## Qué es Farito DS

Farito DS es el design system que sostiene todo eso: la fuente única de verdad para cómo se ven y cómo se comportan las interfaces de Farito.

No es una librería de botones lindos. Es el conjunto de decisiones — tokens, componentes, patrones, contenido — que hacen que una app que maneja información médica sea **legible, previsible y confiable**, pantalla tras pantalla.

Lo que vive acá:

- **Fundamentos**: color, tipografía, espaciado, iconografía, elevación, movimiento.
- **Componentes**: las piezas reutilizables de la interfaz, con sus estados y variantes.
- **Patrones**: cómo se resuelven los problemas que se repiten — listas de medicación, timelines de resultados, tarjetas de turno, estados vacíos, confirmaciones.
- **Voz y contenido**: cómo le hablamos al usuario cuando le mostramos un resultado, le recordamos una toma o le decimos que algo salió mal.
- **Accesibilidad**: contraste, tamaño de target, foco, lectores de pantalla. No como capa final, sino como requisito de cada pieza.

### Por qué un DS propio

Farito muestra información sensible y, muchas veces, preocupante. Un resultado fuera de rango, un recordatorio de medicación, una fecha de control vencida. En ese contexto, la consistencia no es prolijidad: es seguridad.

Si un mismo tipo de dato se ve distinto en dos pantallas, el usuario duda. Si una alerta usa el mismo rojo que un botón de borrar, el usuario se asusta de más o de menos. El DS existe para que esas decisiones se tomen una vez, bien, y no quince veces a ojo.

## Para quién es

| Quién | Qué saca de acá |
|---|---|
| **Diseño** | Los fundamentos y componentes con los que armar pantallas nuevas sin reinventar. |
| **Desarrollo** | Piezas listas y documentadas, para construir features en vez de UI desde cero. |
| **Producto** | Un vocabulario común para hablar de la interfaz y entender qué ya existe. |
| **Quien escribe contenido** | Las guías de tono y de microcopy, especialmente para información médica. |

Si trabajás en Farito y tocás algo que el usuario ve, este repo te sirve.

## Qué vamos a construir

Un roadmap en tres movimientos. Primero los cimientos, después lo específico del dominio, después la escala.

### 1. Fundamentos

Antes que cualquier componente, las decisiones de base:

- Tokens de diseño: color, tipografía, espaciado, radios, sombras, duraciones.
- Modo claro y oscuro desde el día uno.
- Escala tipográfica pensada para leer datos clínicos, no para lucirse.
- Reglas de accesibilidad que todo componente tiene que cumplir para entrar.

### 2. Componentes base

Las piezas que usa cualquier pantalla: botones, campos, selects, checkboxes, modales, tabs, tooltips, tarjetas, tablas, badges, avatares, estados de carga, estados vacíos, mensajes de error.

### 3. Patrones de dominio

Acá es donde Farito DS deja de parecerse a cualquier otro design system. Las piezas propias de una app de salud:

- **Tarjeta de medicación**: qué tomar, cuándo, en qué dosis, y si ya se tomó.
- **Resultado de análisis**: valor, rango de referencia, y si está dentro o fuera — sin alarmar de más.
- **Timeline de salud**: la evolución de un indicador o la historia de estudios en el tiempo.
- **Tarjeta de turno**: fecha, profesional, lugar, y qué hacer antes de ir.
- **Grabador de consulta**: estado de grabación, permisos, y las notas asociadas.
- **Conversación con el agente**: cómo se ve un chat sobre cómo te sentís, qué muestra y qué no.
- **Objetivos y progreso**: metas anuales de revisión y su estado de cumplimiento.
- **Visualización de métricas**: el panel de datos, con reglas claras de qué gráfico usar y cuándo.

### 4. Documentación y escala

- Sitio de documentación con ejemplos vivos y guías de uso.
- Guías de contribución: cómo se propone, se revisa y se acepta un componente nuevo.
- Versionado y changelog, para que actualizar no sea una sorpresa.
- Distribución: cómo consumen el DS los productos de Farito.

## Stack propuesto

> **Ojo: esto es una propuesta, no una decisión.** Nada de lo que sigue está acordado ni instalado todavía. Está acá para arrancar la discusión con algo concreto sobre la mesa, no para cerrarla.

| Pieza | Propuesta | Por qué |
|---|---|---|
| **Librería de UI** | React | El ecosistema más grande para design systems, con la mayor cantidad de herramientas de accesibilidad maduras. |
| **Lenguaje** | TypeScript | Las props de un componente son un contrato. Si manejás dosis y rangos de referencia, ese contrato lo querés chequeado. |
| **Tokens de diseño** | Design tokens en formato estándar (W3C / Style Dictionary) | Una sola fuente de verdad para color, tipografía y espaciado, que se exporta a código y a Figma sin copiar valores a mano. |
| **Documentación** | Storybook | Cada componente con sus estados y variantes, navegable y probable. Es el lugar donde diseño y desarrollo miran lo mismo. |

### Lo que esta propuesta deja abierto

- **Estrategia de estilos**: CSS Modules, vanilla-extract, Tailwind, CSS-in-JS. Cada una tiene consecuencias distintas para el theming claro/oscuro.
- **Base de componentes accesibles**: construir desde cero o partir de primitivas headless (Radix, React Aria). Para una app de salud, esta decisión pesa más que el resto.
- **Distribución**: paquete npm, monorepo con los productos de Farito, o ambas.
- **Testing**: unitario, visual regression, y cómo se testea accesibilidad de forma automática.
- **Build y versionado**: bundler, changelog, política de versiones.

Cuando estas decisiones se tomen, se documentan acá con su razón. Por ahora, este README describe la intención del proyecto, no su implementación.

## En qué estado está

> **Estado actual: arranque.** El repo está prácticamente vacío. Lo que hay es este documento.

| Área | Estado |
|---|---|
| Definición de producto | ✅ Clara |
| Alcance del design system | ✅ Definido en este README |
| Stack y tooling | 🟨 Propuesto, sin acordar |
| Tokens de diseño | ⬜ No empezado |
| Componentes base | ⬜ No empezado |
| Patrones de dominio | ⬜ No empezado |
| Documentación | ⬜ No empezado |
| Distribución / versionado | ⬜ No empezado |

Traducido: estamos en la línea de largada. Nada de lo que está acá descrito existe todavía como código, y todo está a tiempo de discutirse.

## Un principio antes de empezar

Farito maneja datos de salud de personas reales. Eso impone dos cosas a cada decisión de diseño que tomemos acá:

1. **Claridad por encima de todo.** Si hay que elegir entre que algo se vea mejor o que se entienda mejor, gana entender.
2. **Nada de dramatismo innecesario.** La interfaz informa, no diagnostica ni asusta. El tono y el color importan tanto como el dato.
