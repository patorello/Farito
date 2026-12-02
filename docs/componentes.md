# Estado de los componentes

Una fila por componente de `src/components/`. Este archivo es la **fuente única**: no se copia su contenido en ningún otro sitio. La página Status de Storybook lo lee y lo pinta tal cual.

Cuando se crea un componente nuevo, se añade su fila aquí en la misma PR.

| Componente | Storybook |
|---|---|
| Badge | ✅ |
| Button | ✅ |
| Card | ✅ |
| Input | ✅ |

## Cómo leer la tabla

| Símbolo | Significa |
|---|---|
| ✅ | Hecho |
| 🟨 | Empezado, incompleto |
| ⬜ | Sin empezar |

Por ahora solo hay una columna. A medida que el design system crezca se irán añadiendo otras (tokens, tests, accesibilidad revisada, documentación de uso), siempre en este mismo archivo.
