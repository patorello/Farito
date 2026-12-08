# Estado de los componentes

Una fila por componente de `src/components/`. Este archivo es la **fuente única**: no se copia su contenido en ningún otro sitio. La página Status de Storybook lo lee y lo pinta tal cual.

Cuando se crea un componente nuevo, se añade su fila aquí en la misma PR.

| Componente | Storybook | Solo tokens |
|---|---|---|
| Badge | ✅ | 🟨 |
| Button | ✅ | 🟨 |
| Card | ✅ | 🟨 |
| Input | ✅ | 🟨 |

## Cómo leer la tabla

| Símbolo | Significa |
|---|---|
| ✅ | Hecho |
| 🟨 | Empezado, incompleto |
| ⬜ | Sin empezar |

## Qué mide cada columna

**Storybook**: el componente tiene sus historias.

**Solo tokens**: todos los valores visuales del componente salen de sus tokens de componente (`tokens/tokens.json`, clases en `docs/tokens.md`), sin colores de la paleta de Tailwind ni medidas de sus escalas. Hoy ninguno llega al ✅ por tres cosas que todavía no tienen token:

| Qué falta | Dónde |
|---|---|
| **El modo oscuro.** Los tokens solo tienen valores para modo claro, así que las clases `dark:` siguen con la paleta de Tailwind | Los cuatro |
| **Los altos** (`h-5`, `h-6`, `h-8`, `h-10`, `h-12`) y **el tamaño de los iconos** | Badge, Button, Input |
| **Ajustes de 1 o 2 píxeles**: el icono de la tarjeta (`mt-0.5`), el asterisco de obligatorio (`ml-0.5`), el icono del error (`mt-px`) y el punto de la etiqueta (`size-1.5`, `rounded-full`) | Badge, Card, Input |

En modo claro, todo lo demás ya sale de los tokens.

A medida que el design system crezca se irán añadiendo otras columnas (tests, accesibilidad revisada, documentación de uso), siempre en este mismo archivo.
