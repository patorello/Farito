# Estado de los componentes

Una fila por componente de `src/components/`. Este archivo es la **fuente única**: no se copia su contenido en ningún otro sitio. La página Status de Storybook lo lee y lo pinta tal cual.

Cuando se crea un componente nuevo, se añade su fila aquí en la misma PR.

| Componente | Storybook | Solo tokens | Teclado | Nombre accesible | Accesibilidad | Contrato | Tests |
|---|---|---|---|---|---|---|---|
| Badge | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Button | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Card | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Dialog | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Input | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Textarea | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Toast | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Cómo leer la tabla

| Símbolo | Significa |
|---|---|
| ✅ | Hecho |
| 🟨 | Empezado, incompleto |
| ⬜ | Sin empezar |

## Qué mide cada columna

**Storybook**: el componente tiene sus historias.

**Solo tokens**: todos los valores visuales del componente salen de sus tokens de componente (`tokens/tokens.json`, clases en `docs/tokens.md`), en modo claro y en modo oscuro. Se comprueba buscando en el código del componente: no puede haber colores de la paleta de Tailwind (`bg-blue-600`), medidas de sus escalas (`h-10`, `p-4`, `text-sm`) ni clases `dark:`. El modo oscuro no se escribe en el componente: lo traen los propios tokens ([tokens/README.md](../tokens/README.md#el-modo-oscuro)).

Las únicas clases de Tailwind que quedan son de colocación, que no son valores de diseño: `w-full`, `min-w-0`, `flex-1`, `top-1/2`, `m-auto` (que centra la ventana de Dialog) y `resize-y` (que deja agrandar Textarea hacia abajo).

**Teclado**: el componente cumple la regla de navegación por teclado de [docs/accesibilidad.md](./accesibilidad.md): todo lo interactivo se alcanza con Tab en orden de lectura, se usa con Enter y Espacio, y muestra el anillo de foco doble. Lo comprueba su historia `Keyboard` en Storybook, que recorre el componente con Tab y falla si el foco no llega o no se ve. Un componente que no es interactivo, como Badge, cumple si Tab lo salta. En Dialog, la historia comprueba además que el foco entra al abrir y vuelve al botón que la abrió al cerrar; Esc es del navegador y se comprueba con un teclado real, porque el teclado simulado de Storybook no lo puede pulsar.

**Nombre accesible**: el componente cumple la regla de nombre accesible de [docs/accesibilidad.md](./accesibilidad.md): todo lo interactivo tiene un nombre que lee un lector de pantalla. Si el componente puede quedarse sin nombre, TypeScript no lo deja escribir así, y el panel Accessibility de sus historias en Storybook no marca ningún fallo. Card, Badge y Toast no son interactivos: no necesitan nombre propio, su texto se lee tal cual. Los botones de cerrar de Dialog y Toast sí lo tienen. Dialog toma su nombre del título, que por eso es obligatorio.

**Accesibilidad**: el componente pasa las cuatro reglas de [docs/accesibilidad.md](./accesibilidad.md). Solo lleva ✅ si cumple las cuatro; si falla una, se queda en 🟨 aunque las otras tres estén bien.

1. **Contraste**: sus parejas de colores pasan `npm run contrast` (resultado en [docs/contraste.md](./contraste.md)).
2. **Teclado**: la columna Teclado de esta misma tabla.
3. **Nombre accesible**: la columna Nombre accesible de esta misma tabla.
4. **Lectura con lector de pantalla**: los encabezados van en orden sin saltarse niveles, los iconos con significado tienen texto alternativo y los decorativos están ocultos. Se comprueba en el panel Accessibility de sus historias en Storybook, que no marca ningún fallo, y recorriendo el árbol de accesibilidad del navegador.

**Contrato**: el componente tiene su contrato en `contracts/`, con el nombre del componente en minúsculas (`contracts/button.json`). El contrato dice para qué sirve y para qué no, sus props, estados y partes, qué tokens usa, cómo cumple la accesibilidad y qué puede cambiar una pantalla por su cuenta. Lleva ✅ si cumple [`contracts/contract.schema.json`](../contracts/contract.schema.json) y todos los tokens de su campo `tokens` existen en `tokens/tokens.json`. Los campos opcionales `guidelines` y `content` solo están escritos en Dialog (`guidelines`) y Toast (`content`).

**Tests**: el componente tiene su test de lógica junto a él, con el mismo nombre (`Button.test.tsx`), y pasa con `npm test`. Prueba lo que hace cada prop y cada estado de su contrato: que `isLoading` bloquea el botón, que `invalid` une el mensaje de error al campo, que Dialog se abre con `open`. No repite lo que ya prueba Storybook: el teclado, el anillo de foco y el panel Accessibility se quedan en sus historias, en un navegador real.

A medida que el design system crezca se irán añadiendo otras columnas (documentación de uso), siempre en este mismo archivo.
