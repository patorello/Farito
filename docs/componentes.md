# Estado de los componentes

Una fila por componente de `src/components/`. Este archivo es la **fuente única**: no se copia su contenido en ningún otro sitio. La página Status de Storybook lo lee y lo pinta tal cual.

Cuando se crea un componente nuevo, se añade su fila aquí en la misma PR.

| Componente | Storybook | Solo tokens | Teclado | Nombre accesible |
|---|---|---|---|---|
| Badge | ✅ | ✅ | ✅ | ✅ |
| Button | ✅ | ✅ | ✅ | ✅ |
| Card | ✅ | ✅ | ✅ | ✅ |
| Input | ✅ | ✅ | ✅ | ✅ |

## Cómo leer la tabla

| Símbolo | Significa |
|---|---|
| ✅ | Hecho |
| 🟨 | Empezado, incompleto |
| ⬜ | Sin empezar |

## Qué mide cada columna

**Storybook**: el componente tiene sus historias.

**Solo tokens**: todos los valores visuales del componente salen de sus tokens de componente (`tokens/tokens.json`, clases en `docs/tokens.md`), en modo claro y en modo oscuro. Se comprueba buscando en el código del componente: no puede haber colores de la paleta de Tailwind (`bg-blue-600`), medidas de sus escalas (`h-10`, `p-4`, `text-sm`) ni clases `dark:`. El modo oscuro no se escribe en el componente: lo traen los propios tokens ([ADR-002](./adr/002-modo-oscuro.md)).

Las únicas clases de Tailwind que quedan son de colocación, que no son valores de diseño: `w-full`, `min-w-0`, `flex-1`, `top-1/2`.

**Teclado**: el componente cumple la regla de navegación por teclado de [docs/accesibilidad.md](./accesibilidad.md): todo lo interactivo se alcanza con Tab en orden de lectura, se usa con Enter y Espacio, y muestra el anillo de foco doble. Lo comprueba su historia `Keyboard` en Storybook, que recorre el componente con Tab y falla si el foco no llega o no se ve. Un componente que no es interactivo, como Badge, cumple si Tab lo salta.

**Nombre accesible**: el componente cumple la regla de nombre accesible de [docs/accesibilidad.md](./accesibilidad.md): todo lo interactivo tiene un nombre que lee un lector de pantalla. Si el componente puede quedarse sin nombre, TypeScript no lo deja escribir así, y el panel Accessibility de sus historias en Storybook no marca ningún fallo. Card y Badge no son interactivos: no necesitan nombre propio, su texto se lee tal cual.

A medida que el design system crezca se irán añadiendo otras columnas (tests, accesibilidad revisada, documentación de uso), siempre en este mismo archivo.
