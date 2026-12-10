# Contraste

<!-- Generado por scripts/contrast.mjs desde tokens/contrast-pairs.json y tokens/tokens.json. No se edita a mano: se cambian las reglas o los tokens y se corre npm run contrast. -->

Cada pareja de color y fondo que piden las reglas de [`tokens/contrast-pairs.json`](../tokens/contrast-pairs.json), medida en modo claro y en modo oscuro. Una pareja pasa si llega al mínimo en los dos modos.

Debajo de cada número, los dos primitivos que se compararon: color / fondo. Los números se cortan, no se redondean: un 4,499 se escribe 4,49 y no pasa.

## Resumen

| Regla | Tipo | Mínimo | Parejas | Pasan | No pasan |
|---|---|---|---|---|---|
| [`text-on-base`](#text-on-base) | text | 4,5 : 1 | 77 | 71 | 6 |
| [`text-inverted-on-strong`](#text-inverted-on-strong) | text | 4,5 : 1 | 60 | 46 | 14 |
| [`border-on-base`](#border-on-base) | ui | 3 : 1 | 77 | 65 | 12 |
| [`icon-on-base`](#icon-on-base) | ui | 3 : 1 | 77 | 77 | 0 |
| [`icon-inverted-on-strong`](#icon-inverted-on-strong) | ui | 3 : 1 | 60 | 51 | 9 |
| **Total** | | | **351** | **310** | **41** |

## Las que no pasan

| Regla | Color | Fondo | Mínimo | Claro | Oscuro |
|---|---|---|---|---|---|
| `text-on-base` | `color.text.neutral.subtle` | `color.background.neutral.pressed` | 4,5 | ✅ 6,19 <sub>color.neutral.600 / color.neutral.200</sub> | ❌ 4,00 <sub>color.neutral.400 / color.neutral.700</sub> |
| `text-on-base` | `color.text.brand` | `color.background.neutral.pressed` | 4,5 | ✅ 5,39 <sub>color.brand.700 / color.neutral.200</sub> | ❌ 3,87 <sub>color.brand.400 / color.neutral.700</sub> |
| `text-on-base` | `color.text.info` | `color.background.neutral.pressed` | 4,5 | ✅ 5,41 <sub>color.blue.700 / color.neutral.200</sub> | ❌ 3,93 <sub>color.blue.400 / color.neutral.700</sub> |
| `text-on-base` | `color.text.success` | `color.background.neutral.pressed` | 4,5 | ❌ 3,92 <sub>color.green.700 / color.neutral.200</sub> | ✅ 5,85 <sub>color.green.400 / color.neutral.700</sub> |
| `text-on-base` | `color.text.warning` | `color.background.neutral.pressed` | 4,5 | ❌ 4,15 <sub>color.orange.700 / color.neutral.200</sub> | ❌ 4,36 <sub>color.orange.400 / color.neutral.700</sub> |
| `text-on-base` | `color.text.error` | `color.background.neutral.pressed` | 4,5 | ✅ 5,09 <sub>color.red.700 / color.neutral.200</sub> | ❌ 3,59 <sub>color.red.400 / color.neutral.700</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.brand` | 4,5 | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ❌ 3,40 <sub>color.neutral.900 / color.brand.600</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.brand.hover` | 4,5 | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ❌ 2,63 <sub>color.neutral.900 / color.brand.700</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.brand.pressed` | 4,5 | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ❌ 2,03 <sub>color.neutral.900 / color.brand.800</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.info` | 4,5 | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ❌ 3,40 <sub>color.neutral.900 / color.blue.600</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.success` | 4,5 | ✅ 4,94 <sub>color.white / color.green.700</sub> | ❌ 3,62 <sub>color.neutral.900 / color.green.700</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.warning` | 4,5 | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ❌ 3,42 <sub>color.neutral.900 / color.orange.700</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.error` | 4,5 | ✅ 4,76 <sub>color.white / color.red.600</sub> | ❌ 3,75 <sub>color.neutral.900 / color.red.600</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.error.hover` | 4,5 | ✅ 6,42 <sub>color.white / color.red.700</sub> | ❌ 2,79 <sub>color.neutral.900 / color.red.700</sub> |
| `text-inverted-on-strong` | `color.text.neutral.inverted` | `color.background.error.pressed` | 4,5 | ✅ 8,37 <sub>color.white / color.red.800</sub> | ❌ 2,13 <sub>color.neutral.900 / color.red.800</sub> |
| `text-inverted-on-strong` | `color.text.brand.inverted` | `color.background.neutral.inverted` | 4,5 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `text-inverted-on-strong` | `color.text.info.inverted` | `color.background.neutral.inverted` | 4,5 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `text-inverted-on-strong` | `color.text.success.inverted` | `color.background.neutral.inverted` | 4,5 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `text-inverted-on-strong` | `color.text.warning.inverted` | `color.background.neutral.inverted` | 4,5 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `text-inverted-on-strong` | `color.text.error.inverted` | `color.background.neutral.inverted` | 4,5 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `border-on-base` | `color.border.neutral.strong` | `color.background.neutral.pressed` | 3 | ✅ 3,75 <sub>color.neutral.500 / color.neutral.200</sub> | ❌ 2,19 <sub>color.neutral.500 / color.neutral.700</sub> |
| `border-on-base` | `color.border.brand` | `color.background.neutral.pressed` | 3 | ✅ 4,17 <sub>color.brand.600 / color.neutral.200</sub> | ❌ 2,73 <sub>color.brand.500 / color.neutral.700</sub> |
| `border-on-base` | `color.border.info` | `color.background.neutral.pressed` | 3 | ✅ 4,17 <sub>color.blue.600 / color.neutral.200</sub> | ❌ 2,76 <sub>color.blue.500 / color.neutral.700</sub> |
| `border-on-base` | `color.border.success` | `color.background.neutral.strong` | 3 | ❌ 2,94 <sub>color.green.600 / color.neutral.100</sub> | ✅ 6,79 <sub>color.green.500 / color.neutral.800</sub> |
| `border-on-base` | `color.border.success` | `color.background.neutral.hover` | 3 | ❌ 2,94 <sub>color.green.600 / color.neutral.100</sub> | ✅ 6,79 <sub>color.green.500 / color.neutral.800</sub> |
| `border-on-base` | `color.border.success` | `color.background.neutral.pressed` | 3 | ❌ 2,55 <sub>color.green.600 / color.neutral.200</sub> | ✅ 4,67 <sub>color.green.500 / color.neutral.700</sub> |
| `border-on-base` | `color.border.success` | `color.background.neutral.disabled` | 3 | ❌ 2,94 <sub>color.green.600 / color.neutral.100</sub> | ✅ 6,79 <sub>color.green.500 / color.neutral.800</sub> |
| `border-on-base` | `color.border.success` | `color.background.brand.subtle` | 3 | ❌ 2,94 <sub>color.green.600 / color.brand.50</sub> | ✅ 6,59 <sub>color.green.500 / color.brand.950</sub> |
| `border-on-base` | `color.border.success` | `color.background.info.subtle` | 3 | ❌ 2,95 <sub>color.green.600 / color.blue.50</sub> | ✅ 6,62 <sub>color.green.500 / color.blue.950</sub> |
| `border-on-base` | `color.border.success` | `color.background.error.subtle` | 3 | ❌ 2,94 <sub>color.green.600 / color.red.50</sub> | ✅ 7,26 <sub>color.green.500 / color.red.950</sub> |
| `border-on-base` | `color.border.warning` | `color.background.neutral.pressed` | 3 | ❌ 2,85 <sub>color.orange.600 / color.neutral.200</sub> | ✅ 3,59 <sub>color.orange.500 / color.neutral.700</sub> |
| `border-on-base` | `color.border.error` | `color.background.neutral.pressed` | 3 | ✅ 3,78 <sub>color.red.600 / color.neutral.200</sub> | ❌ 2,71 <sub>color.red.500 / color.neutral.700</sub> |
| `icon-inverted-on-strong` | `color.icon.neutral.inverted` | `color.background.brand.hover` | 3 | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ❌ 2,63 <sub>color.neutral.900 / color.brand.700</sub> |
| `icon-inverted-on-strong` | `color.icon.neutral.inverted` | `color.background.brand.pressed` | 3 | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ❌ 2,03 <sub>color.neutral.900 / color.brand.800</sub> |
| `icon-inverted-on-strong` | `color.icon.neutral.inverted` | `color.background.error.hover` | 3 | ✅ 6,42 <sub>color.white / color.red.700</sub> | ❌ 2,79 <sub>color.neutral.900 / color.red.700</sub> |
| `icon-inverted-on-strong` | `color.icon.neutral.inverted` | `color.background.error.pressed` | 3 | ✅ 8,37 <sub>color.white / color.red.800</sub> | ❌ 2,13 <sub>color.neutral.900 / color.red.800</sub> |
| `icon-inverted-on-strong` | `color.icon.brand.inverted` | `color.background.neutral.inverted` | 3 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `icon-inverted-on-strong` | `color.icon.info.inverted` | `color.background.neutral.inverted` | 3 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `icon-inverted-on-strong` | `color.icon.success.inverted` | `color.background.neutral.inverted` | 3 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `icon-inverted-on-strong` | `color.icon.warning.inverted` | `color.background.neutral.inverted` | 3 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `icon-inverted-on-strong` | `color.icon.error.inverted` | `color.background.neutral.inverted` | 3 | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |

## Todas las parejas, por regla

### text-on-base

Todo texto que no sea inverted, sobre los fondos claros. Sin los disabled: un control deshabilitado no se puede usar y WCAG no le pide contraste (docs/accesibilidad.md).

Mínimo 4,5 : 1. Colores: `color.text.*`, menos `*.inverted` y `*.disabled`. Fondos: grupo `base`.

| Color | Fondo | Claro | Oscuro |
|---|---|---|---|
| `color.text.neutral` | `color.background.neutral` | ✅ 17,91 <sub>color.neutral.900 / color.white</sub> | ✅ 16,42 <sub>color.neutral.100 / color.neutral.900</sub> |
| `color.text.neutral` | `color.background.neutral.subtle` | ✅ 17,15 <sub>color.neutral.900 / color.neutral.50</sub> | ✅ 18,14 <sub>color.neutral.100 / color.neutral.950</sub> |
| `color.text.neutral` | `color.background.neutral.strong` | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> | ✅ 13,85 <sub>color.neutral.100 / color.neutral.800</sub> |
| `color.text.neutral` | `color.background.neutral.hover` | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> | ✅ 13,85 <sub>color.neutral.100 / color.neutral.800</sub> |
| `color.text.neutral` | `color.background.neutral.pressed` | ✅ 14,22 <sub>color.neutral.900 / color.neutral.200</sub> | ✅ 9,52 <sub>color.neutral.100 / color.neutral.700</sub> |
| `color.text.neutral` | `color.background.neutral.disabled` | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> | ✅ 13,85 <sub>color.neutral.100 / color.neutral.800</sub> |
| `color.text.neutral` | `color.background.brand.subtle` | ✅ 16,42 <sub>color.neutral.900 / color.brand.50</sub> | ✅ 13,45 <sub>color.neutral.100 / color.brand.950</sub> |
| `color.text.neutral` | `color.background.info.subtle` | ✅ 16,43 <sub>color.neutral.900 / color.blue.50</sub> | ✅ 13,49 <sub>color.neutral.100 / color.blue.950</sub> |
| `color.text.neutral` | `color.background.success.subtle` | ✅ 17,11 <sub>color.neutral.900 / color.green.50</sub> | ✅ 13,67 <sub>color.neutral.100 / color.green.950</sub> |
| `color.text.neutral` | `color.background.warning.subtle` | ✅ 16,88 <sub>color.neutral.900 / color.orange.50</sub> | ✅ 14,35 <sub>color.neutral.100 / color.orange.950</sub> |
| `color.text.neutral` | `color.background.error.subtle` | ✅ 16,39 <sub>color.neutral.900 / color.red.50</sub> | ✅ 14,79 <sub>color.neutral.100 / color.red.950</sub> |
| `color.text.neutral.subtle` | `color.background.neutral` | ✅ 7,80 <sub>color.neutral.600 / color.white</sub> | ✅ 6,90 <sub>color.neutral.400 / color.neutral.900</sub> |
| `color.text.neutral.subtle` | `color.background.neutral.subtle` | ✅ 7,47 <sub>color.neutral.600 / color.neutral.50</sub> | ✅ 7,63 <sub>color.neutral.400 / color.neutral.950</sub> |
| `color.text.neutral.subtle` | `color.background.neutral.strong` | ✅ 7,15 <sub>color.neutral.600 / color.neutral.100</sub> | ✅ 5,82 <sub>color.neutral.400 / color.neutral.800</sub> |
| `color.text.neutral.subtle` | `color.background.neutral.hover` | ✅ 7,15 <sub>color.neutral.600 / color.neutral.100</sub> | ✅ 5,82 <sub>color.neutral.400 / color.neutral.800</sub> |
| `color.text.neutral.subtle` | `color.background.neutral.pressed` | ✅ 6,19 <sub>color.neutral.600 / color.neutral.200</sub> | ❌ 4,00 <sub>color.neutral.400 / color.neutral.700</sub> |
| `color.text.neutral.subtle` | `color.background.neutral.disabled` | ✅ 7,15 <sub>color.neutral.600 / color.neutral.100</sub> | ✅ 5,82 <sub>color.neutral.400 / color.neutral.800</sub> |
| `color.text.neutral.subtle` | `color.background.brand.subtle` | ✅ 7,15 <sub>color.neutral.600 / color.brand.50</sub> | ✅ 5,65 <sub>color.neutral.400 / color.brand.950</sub> |
| `color.text.neutral.subtle` | `color.background.info.subtle` | ✅ 7,15 <sub>color.neutral.600 / color.blue.50</sub> | ✅ 5,67 <sub>color.neutral.400 / color.blue.950</sub> |
| `color.text.neutral.subtle` | `color.background.success.subtle` | ✅ 7,45 <sub>color.neutral.600 / color.green.50</sub> | ✅ 5,75 <sub>color.neutral.400 / color.green.950</sub> |
| `color.text.neutral.subtle` | `color.background.warning.subtle` | ✅ 7,35 <sub>color.neutral.600 / color.orange.50</sub> | ✅ 6,03 <sub>color.neutral.400 / color.orange.950</sub> |
| `color.text.neutral.subtle` | `color.background.error.subtle` | ✅ 7,14 <sub>color.neutral.600 / color.red.50</sub> | ✅ 6,22 <sub>color.neutral.400 / color.red.950</sub> |
| `color.text.brand` | `color.background.neutral` | ✅ 6,79 <sub>color.brand.700 / color.white</sub> | ✅ 6,68 <sub>color.brand.400 / color.neutral.900</sub> |
| `color.text.brand` | `color.background.neutral.subtle` | ✅ 6,50 <sub>color.brand.700 / color.neutral.50</sub> | ✅ 7,38 <sub>color.brand.400 / color.neutral.950</sub> |
| `color.text.brand` | `color.background.neutral.strong` | ✅ 6,23 <sub>color.brand.700 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.text.brand` | `color.background.neutral.hover` | ✅ 6,23 <sub>color.brand.700 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.text.brand` | `color.background.neutral.pressed` | ✅ 5,39 <sub>color.brand.700 / color.neutral.200</sub> | ❌ 3,87 <sub>color.brand.400 / color.neutral.700</sub> |
| `color.text.brand` | `color.background.neutral.disabled` | ✅ 6,23 <sub>color.brand.700 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.text.brand` | `color.background.brand.subtle` | ✅ 6,23 <sub>color.brand.700 / color.brand.50</sub> | ✅ 5,47 <sub>color.brand.400 / color.brand.950</sub> |
| `color.text.brand` | `color.background.info.subtle` | ✅ 6,23 <sub>color.brand.700 / color.blue.50</sub> | ✅ 5,49 <sub>color.brand.400 / color.blue.950</sub> |
| `color.text.brand` | `color.background.success.subtle` | ✅ 6,49 <sub>color.brand.700 / color.green.50</sub> | ✅ 5,56 <sub>color.brand.400 / color.green.950</sub> |
| `color.text.brand` | `color.background.warning.subtle` | ✅ 6,40 <sub>color.brand.700 / color.orange.50</sub> | ✅ 5,84 <sub>color.brand.400 / color.orange.950</sub> |
| `color.text.brand` | `color.background.error.subtle` | ✅ 6,22 <sub>color.brand.700 / color.red.50</sub> | ✅ 6,02 <sub>color.brand.400 / color.red.950</sub> |
| `color.text.info` | `color.background.neutral` | ✅ 6,82 <sub>color.blue.700 / color.white</sub> | ✅ 6,79 <sub>color.blue.400 / color.neutral.900</sub> |
| `color.text.info` | `color.background.neutral.subtle` | ✅ 6,53 <sub>color.blue.700 / color.neutral.50</sub> | ✅ 7,50 <sub>color.blue.400 / color.neutral.950</sub> |
| `color.text.info` | `color.background.neutral.strong` | ✅ 6,25 <sub>color.blue.700 / color.neutral.100</sub> | ✅ 5,73 <sub>color.blue.400 / color.neutral.800</sub> |
| `color.text.info` | `color.background.neutral.hover` | ✅ 6,25 <sub>color.blue.700 / color.neutral.100</sub> | ✅ 5,73 <sub>color.blue.400 / color.neutral.800</sub> |
| `color.text.info` | `color.background.neutral.pressed` | ✅ 5,41 <sub>color.blue.700 / color.neutral.200</sub> | ❌ 3,93 <sub>color.blue.400 / color.neutral.700</sub> |
| `color.text.info` | `color.background.neutral.disabled` | ✅ 6,25 <sub>color.blue.700 / color.neutral.100</sub> | ✅ 5,73 <sub>color.blue.400 / color.neutral.800</sub> |
| `color.text.info` | `color.background.brand.subtle` | ✅ 6,25 <sub>color.blue.700 / color.brand.50</sub> | ✅ 5,56 <sub>color.blue.400 / color.brand.950</sub> |
| `color.text.info` | `color.background.info.subtle` | ✅ 6,26 <sub>color.blue.700 / color.blue.50</sub> | ✅ 5,58 <sub>color.blue.400 / color.blue.950</sub> |
| `color.text.info` | `color.background.success.subtle` | ✅ 6,52 <sub>color.blue.700 / color.green.50</sub> | ✅ 5,65 <sub>color.blue.400 / color.green.950</sub> |
| `color.text.info` | `color.background.warning.subtle` | ✅ 6,43 <sub>color.blue.700 / color.orange.50</sub> | ✅ 5,93 <sub>color.blue.400 / color.orange.950</sub> |
| `color.text.info` | `color.background.error.subtle` | ✅ 6,24 <sub>color.blue.700 / color.red.50</sub> | ✅ 6,12 <sub>color.blue.400 / color.red.950</sub> |
| `color.text.success` | `color.background.neutral` | ✅ 4,94 <sub>color.green.700 / color.white</sub> | ✅ 10,08 <sub>color.green.400 / color.neutral.900</sub> |
| `color.text.success` | `color.background.neutral.subtle` | ✅ 4,73 <sub>color.green.700 / color.neutral.50</sub> | ✅ 11,14 <sub>color.green.400 / color.neutral.950</sub> |
| `color.text.success` | `color.background.neutral.strong` | ✅ 4,53 <sub>color.green.700 / color.neutral.100</sub> | ✅ 8,51 <sub>color.green.400 / color.neutral.800</sub> |
| `color.text.success` | `color.background.neutral.hover` | ✅ 4,53 <sub>color.green.700 / color.neutral.100</sub> | ✅ 8,51 <sub>color.green.400 / color.neutral.800</sub> |
| `color.text.success` | `color.background.neutral.pressed` | ❌ 3,92 <sub>color.green.700 / color.neutral.200</sub> | ✅ 5,85 <sub>color.green.400 / color.neutral.700</sub> |
| `color.text.success` | `color.background.neutral.disabled` | ✅ 4,53 <sub>color.green.700 / color.neutral.100</sub> | ✅ 8,51 <sub>color.green.400 / color.neutral.800</sub> |
| `color.text.success` | `color.background.brand.subtle` | ✅ 4,53 <sub>color.green.700 / color.brand.50</sub> | ✅ 8,26 <sub>color.green.400 / color.brand.950</sub> |
| `color.text.success` | `color.background.info.subtle` | ✅ 4,53 <sub>color.green.700 / color.blue.50</sub> | ✅ 8,29 <sub>color.green.400 / color.blue.950</sub> |
| `color.text.success` | `color.background.success.subtle` | ✅ 4,72 <sub>color.green.700 / color.green.50</sub> | ✅ 8,39 <sub>color.green.400 / color.green.950</sub> |
| `color.text.success` | `color.background.warning.subtle` | ✅ 4,65 <sub>color.green.700 / color.orange.50</sub> | ✅ 8,82 <sub>color.green.400 / color.orange.950</sub> |
| `color.text.success` | `color.background.error.subtle` | ✅ 4,52 <sub>color.green.700 / color.red.50</sub> | ✅ 9,09 <sub>color.green.400 / color.red.950</sub> |
| `color.text.warning` | `color.background.neutral` | ✅ 5,22 <sub>color.orange.700 / color.white</sub> | ✅ 7,53 <sub>color.orange.400 / color.neutral.900</sub> |
| `color.text.warning` | `color.background.neutral.subtle` | ✅ 5,00 <sub>color.orange.700 / color.neutral.50</sub> | ✅ 8,32 <sub>color.orange.400 / color.neutral.950</sub> |
| `color.text.warning` | `color.background.neutral.strong` | ✅ 4,79 <sub>color.orange.700 / color.neutral.100</sub> | ✅ 6,35 <sub>color.orange.400 / color.neutral.800</sub> |
| `color.text.warning` | `color.background.neutral.hover` | ✅ 4,79 <sub>color.orange.700 / color.neutral.100</sub> | ✅ 6,35 <sub>color.orange.400 / color.neutral.800</sub> |
| `color.text.warning` | `color.background.neutral.pressed` | ❌ 4,15 <sub>color.orange.700 / color.neutral.200</sub> | ❌ 4,36 <sub>color.orange.400 / color.neutral.700</sub> |
| `color.text.warning` | `color.background.neutral.disabled` | ✅ 4,79 <sub>color.orange.700 / color.neutral.100</sub> | ✅ 6,35 <sub>color.orange.400 / color.neutral.800</sub> |
| `color.text.warning` | `color.background.brand.subtle` | ✅ 4,79 <sub>color.orange.700 / color.brand.50</sub> | ✅ 6,16 <sub>color.orange.400 / color.brand.950</sub> |
| `color.text.warning` | `color.background.info.subtle` | ✅ 4,79 <sub>color.orange.700 / color.blue.50</sub> | ✅ 6,19 <sub>color.orange.400 / color.blue.950</sub> |
| `color.text.warning` | `color.background.success.subtle` | ✅ 4,99 <sub>color.orange.700 / color.green.50</sub> | ✅ 6,26 <sub>color.orange.400 / color.green.950</sub> |
| `color.text.warning` | `color.background.warning.subtle` | ✅ 4,92 <sub>color.orange.700 / color.orange.50</sub> | ✅ 6,58 <sub>color.orange.400 / color.orange.950</sub> |
| `color.text.warning` | `color.background.error.subtle` | ✅ 4,78 <sub>color.orange.700 / color.red.50</sub> | ✅ 6,78 <sub>color.orange.400 / color.red.950</sub> |
| `color.text.error` | `color.background.neutral` | ✅ 6,42 <sub>color.red.700 / color.white</sub> | ✅ 6,19 <sub>color.red.400 / color.neutral.900</sub> |
| `color.text.error` | `color.background.neutral.subtle` | ✅ 6,14 <sub>color.red.700 / color.neutral.50</sub> | ✅ 6,84 <sub>color.red.400 / color.neutral.950</sub> |
| `color.text.error` | `color.background.neutral.strong` | ✅ 5,88 <sub>color.red.700 / color.neutral.100</sub> | ✅ 5,22 <sub>color.red.400 / color.neutral.800</sub> |
| `color.text.error` | `color.background.neutral.hover` | ✅ 5,88 <sub>color.red.700 / color.neutral.100</sub> | ✅ 5,22 <sub>color.red.400 / color.neutral.800</sub> |
| `color.text.error` | `color.background.neutral.pressed` | ✅ 5,09 <sub>color.red.700 / color.neutral.200</sub> | ❌ 3,59 <sub>color.red.400 / color.neutral.700</sub> |
| `color.text.error` | `color.background.neutral.disabled` | ✅ 5,88 <sub>color.red.700 / color.neutral.100</sub> | ✅ 5,22 <sub>color.red.400 / color.neutral.800</sub> |
| `color.text.error` | `color.background.brand.subtle` | ✅ 5,88 <sub>color.red.700 / color.brand.50</sub> | ✅ 5,07 <sub>color.red.400 / color.brand.950</sub> |
| `color.text.error` | `color.background.info.subtle` | ✅ 5,89 <sub>color.red.700 / color.blue.50</sub> | ✅ 5,09 <sub>color.red.400 / color.blue.950</sub> |
| `color.text.error` | `color.background.success.subtle` | ✅ 6,13 <sub>color.red.700 / color.green.50</sub> | ✅ 5,15 <sub>color.red.400 / color.green.950</sub> |
| `color.text.error` | `color.background.warning.subtle` | ✅ 6,05 <sub>color.red.700 / color.orange.50</sub> | ✅ 5,41 <sub>color.red.400 / color.orange.950</sub> |
| `color.text.error` | `color.background.error.subtle` | ✅ 5,87 <sub>color.red.700 / color.red.50</sub> | ✅ 5,58 <sub>color.red.400 / color.red.950</sub> |

### text-inverted-on-strong

Todo texto inverted, sobre los fondos fuertes.

Mínimo 4,5 : 1. Colores: `color.text.*.inverted`. Fondos: grupo `strong`.

| Color | Fondo | Claro | Oscuro |
|---|---|---|---|
| `color.text.neutral.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> |
| `color.text.neutral.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ❌ 3,40 <sub>color.neutral.900 / color.brand.600</sub> |
| `color.text.neutral.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ❌ 2,63 <sub>color.neutral.900 / color.brand.700</sub> |
| `color.text.neutral.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ❌ 2,03 <sub>color.neutral.900 / color.brand.800</sub> |
| `color.text.neutral.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ❌ 3,40 <sub>color.neutral.900 / color.blue.600</sub> |
| `color.text.neutral.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ❌ 3,62 <sub>color.neutral.900 / color.green.700</sub> |
| `color.text.neutral.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ❌ 3,42 <sub>color.neutral.900 / color.orange.700</sub> |
| `color.text.neutral.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ❌ 3,75 <sub>color.neutral.900 / color.red.600</sub> |
| `color.text.neutral.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ❌ 2,79 <sub>color.neutral.900 / color.red.700</sub> |
| `color.text.neutral.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ❌ 2,13 <sub>color.neutral.900 / color.red.800</sub> |
| `color.text.brand.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.text.brand.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.text.brand.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.text.brand.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.text.brand.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.text.brand.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.text.brand.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.text.brand.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.text.brand.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.text.brand.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.text.info.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.text.info.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.text.info.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.text.info.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.text.info.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.text.info.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.text.info.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.text.info.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.text.info.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.text.info.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.text.success.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.text.success.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.text.success.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.text.success.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.text.success.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.text.success.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.text.success.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.text.success.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.text.success.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.text.success.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.text.warning.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.text.warning.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.text.warning.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.text.warning.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.text.warning.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.text.warning.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.text.warning.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.text.warning.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.text.warning.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.text.warning.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.text.error.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.text.error.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.text.error.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.text.error.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.text.error.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.text.error.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.text.error.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.text.error.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.text.error.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.text.error.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |

### border-on-base

Los bordes que identifican un control o su estado, sobre los fondos claros: el de un campo, el de un botón con contorno, el de un error, el anillo de foco. Sin color.border.neutral: es el borde de un contenedor, como una tarjeta, y es decoración (ADR-001, principio 3).

Mínimo 3 : 1. Colores: `color.border.*`, menos `color.border.neutral`. Fondos: grupo `base`.

| Color | Fondo | Claro | Oscuro |
|---|---|---|---|
| `color.border.neutral.strong` | `color.background.neutral` | ✅ 4,73 <sub>color.neutral.500 / color.white</sub> | ✅ 3,78 <sub>color.neutral.500 / color.neutral.900</sub> |
| `color.border.neutral.strong` | `color.background.neutral.subtle` | ✅ 4,53 <sub>color.neutral.500 / color.neutral.50</sub> | ✅ 4,18 <sub>color.neutral.500 / color.neutral.950</sub> |
| `color.border.neutral.strong` | `color.background.neutral.strong` | ✅ 4,33 <sub>color.neutral.500 / color.neutral.100</sub> | ✅ 3,19 <sub>color.neutral.500 / color.neutral.800</sub> |
| `color.border.neutral.strong` | `color.background.neutral.hover` | ✅ 4,33 <sub>color.neutral.500 / color.neutral.100</sub> | ✅ 3,19 <sub>color.neutral.500 / color.neutral.800</sub> |
| `color.border.neutral.strong` | `color.background.neutral.pressed` | ✅ 3,75 <sub>color.neutral.500 / color.neutral.200</sub> | ❌ 2,19 <sub>color.neutral.500 / color.neutral.700</sub> |
| `color.border.neutral.strong` | `color.background.neutral.disabled` | ✅ 4,33 <sub>color.neutral.500 / color.neutral.100</sub> | ✅ 3,19 <sub>color.neutral.500 / color.neutral.800</sub> |
| `color.border.neutral.strong` | `color.background.brand.subtle` | ✅ 4,33 <sub>color.neutral.500 / color.brand.50</sub> | ✅ 3,10 <sub>color.neutral.500 / color.brand.950</sub> |
| `color.border.neutral.strong` | `color.background.info.subtle` | ✅ 4,34 <sub>color.neutral.500 / color.blue.50</sub> | ✅ 3,11 <sub>color.neutral.500 / color.blue.950</sub> |
| `color.border.neutral.strong` | `color.background.success.subtle` | ✅ 4,52 <sub>color.neutral.500 / color.green.50</sub> | ✅ 3,15 <sub>color.neutral.500 / color.green.950</sub> |
| `color.border.neutral.strong` | `color.background.warning.subtle` | ✅ 4,46 <sub>color.neutral.500 / color.orange.50</sub> | ✅ 3,30 <sub>color.neutral.500 / color.orange.950</sub> |
| `color.border.neutral.strong` | `color.background.error.subtle` | ✅ 4,33 <sub>color.neutral.500 / color.red.50</sub> | ✅ 3,41 <sub>color.neutral.500 / color.red.950</sub> |
| `color.border.brand` | `color.background.neutral` | ✅ 5,25 <sub>color.brand.600 / color.white</sub> | ✅ 4,72 <sub>color.brand.500 / color.neutral.900</sub> |
| `color.border.brand` | `color.background.neutral.subtle` | ✅ 5,03 <sub>color.brand.600 / color.neutral.50</sub> | ✅ 5,21 <sub>color.brand.500 / color.neutral.950</sub> |
| `color.border.brand` | `color.background.neutral.strong` | ✅ 4,81 <sub>color.brand.600 / color.neutral.100</sub> | ✅ 3,98 <sub>color.brand.500 / color.neutral.800</sub> |
| `color.border.brand` | `color.background.neutral.hover` | ✅ 4,81 <sub>color.brand.600 / color.neutral.100</sub> | ✅ 3,98 <sub>color.brand.500 / color.neutral.800</sub> |
| `color.border.brand` | `color.background.neutral.pressed` | ✅ 4,17 <sub>color.brand.600 / color.neutral.200</sub> | ❌ 2,73 <sub>color.brand.500 / color.neutral.700</sub> |
| `color.border.brand` | `color.background.neutral.disabled` | ✅ 4,81 <sub>color.brand.600 / color.neutral.100</sub> | ✅ 3,98 <sub>color.brand.500 / color.neutral.800</sub> |
| `color.border.brand` | `color.background.brand.subtle` | ✅ 4,81 <sub>color.brand.600 / color.brand.50</sub> | ✅ 3,86 <sub>color.brand.500 / color.brand.950</sub> |
| `color.border.brand` | `color.background.info.subtle` | ✅ 4,82 <sub>color.brand.600 / color.blue.50</sub> | ✅ 3,88 <sub>color.brand.500 / color.blue.950</sub> |
| `color.border.brand` | `color.background.success.subtle` | ✅ 5,02 <sub>color.brand.600 / color.green.50</sub> | ✅ 3,93 <sub>color.brand.500 / color.green.950</sub> |
| `color.border.brand` | `color.background.warning.subtle` | ✅ 4,95 <sub>color.brand.600 / color.orange.50</sub> | ✅ 4,13 <sub>color.brand.500 / color.orange.950</sub> |
| `color.border.brand` | `color.background.error.subtle` | ✅ 4,81 <sub>color.brand.600 / color.red.50</sub> | ✅ 4,25 <sub>color.brand.500 / color.red.950</sub> |
| `color.border.info` | `color.background.neutral` | ✅ 5,25 <sub>color.blue.600 / color.white</sub> | ✅ 4,76 <sub>color.blue.500 / color.neutral.900</sub> |
| `color.border.info` | `color.background.neutral.subtle` | ✅ 5,03 <sub>color.blue.600 / color.neutral.50</sub> | ✅ 5,26 <sub>color.blue.500 / color.neutral.950</sub> |
| `color.border.info` | `color.background.neutral.strong` | ✅ 4,81 <sub>color.blue.600 / color.neutral.100</sub> | ✅ 4,01 <sub>color.blue.500 / color.neutral.800</sub> |
| `color.border.info` | `color.background.neutral.hover` | ✅ 4,81 <sub>color.blue.600 / color.neutral.100</sub> | ✅ 4,01 <sub>color.blue.500 / color.neutral.800</sub> |
| `color.border.info` | `color.background.neutral.pressed` | ✅ 4,17 <sub>color.blue.600 / color.neutral.200</sub> | ❌ 2,76 <sub>color.blue.500 / color.neutral.700</sub> |
| `color.border.info` | `color.background.neutral.disabled` | ✅ 4,81 <sub>color.blue.600 / color.neutral.100</sub> | ✅ 4,01 <sub>color.blue.500 / color.neutral.800</sub> |
| `color.border.info` | `color.background.brand.subtle` | ✅ 4,81 <sub>color.blue.600 / color.brand.50</sub> | ✅ 3,90 <sub>color.blue.500 / color.brand.950</sub> |
| `color.border.info` | `color.background.info.subtle` | ✅ 4,82 <sub>color.blue.600 / color.blue.50</sub> | ✅ 3,91 <sub>color.blue.500 / color.blue.950</sub> |
| `color.border.info` | `color.background.success.subtle` | ✅ 5,02 <sub>color.blue.600 / color.green.50</sub> | ✅ 3,96 <sub>color.blue.500 / color.green.950</sub> |
| `color.border.info` | `color.background.warning.subtle` | ✅ 4,95 <sub>color.blue.600 / color.orange.50</sub> | ✅ 4,16 <sub>color.blue.500 / color.orange.950</sub> |
| `color.border.info` | `color.background.error.subtle` | ✅ 4,81 <sub>color.blue.600 / color.red.50</sub> | ✅ 4,29 <sub>color.blue.500 / color.red.950</sub> |
| `color.border.success` | `color.background.neutral` | ✅ 3,21 <sub>color.green.600 / color.white</sub> | ✅ 8,05 <sub>color.green.500 / color.neutral.900</sub> |
| `color.border.success` | `color.background.neutral.subtle` | ✅ 3,08 <sub>color.green.600 / color.neutral.50</sub> | ✅ 8,90 <sub>color.green.500 / color.neutral.950</sub> |
| `color.border.success` | `color.background.neutral.strong` | ❌ 2,94 <sub>color.green.600 / color.neutral.100</sub> | ✅ 6,79 <sub>color.green.500 / color.neutral.800</sub> |
| `color.border.success` | `color.background.neutral.hover` | ❌ 2,94 <sub>color.green.600 / color.neutral.100</sub> | ✅ 6,79 <sub>color.green.500 / color.neutral.800</sub> |
| `color.border.success` | `color.background.neutral.pressed` | ❌ 2,55 <sub>color.green.600 / color.neutral.200</sub> | ✅ 4,67 <sub>color.green.500 / color.neutral.700</sub> |
| `color.border.success` | `color.background.neutral.disabled` | ❌ 2,94 <sub>color.green.600 / color.neutral.100</sub> | ✅ 6,79 <sub>color.green.500 / color.neutral.800</sub> |
| `color.border.success` | `color.background.brand.subtle` | ❌ 2,94 <sub>color.green.600 / color.brand.50</sub> | ✅ 6,59 <sub>color.green.500 / color.brand.950</sub> |
| `color.border.success` | `color.background.info.subtle` | ❌ 2,95 <sub>color.green.600 / color.blue.50</sub> | ✅ 6,62 <sub>color.green.500 / color.blue.950</sub> |
| `color.border.success` | `color.background.success.subtle` | ✅ 3,07 <sub>color.green.600 / color.green.50</sub> | ✅ 6,70 <sub>color.green.500 / color.green.950</sub> |
| `color.border.success` | `color.background.warning.subtle` | ✅ 3,03 <sub>color.green.600 / color.orange.50</sub> | ✅ 7,04 <sub>color.green.500 / color.orange.950</sub> |
| `color.border.success` | `color.background.error.subtle` | ❌ 2,94 <sub>color.green.600 / color.red.50</sub> | ✅ 7,26 <sub>color.green.500 / color.red.950</sub> |
| `color.border.warning` | `color.background.neutral` | ✅ 3,59 <sub>color.orange.600 / color.white</sub> | ✅ 6,19 <sub>color.orange.500 / color.neutral.900</sub> |
| `color.border.warning` | `color.background.neutral.subtle` | ✅ 3,43 <sub>color.orange.600 / color.neutral.50</sub> | ✅ 6,84 <sub>color.orange.500 / color.neutral.950</sub> |
| `color.border.warning` | `color.background.neutral.strong` | ✅ 3,29 <sub>color.orange.600 / color.neutral.100</sub> | ✅ 5,22 <sub>color.orange.500 / color.neutral.800</sub> |
| `color.border.warning` | `color.background.neutral.hover` | ✅ 3,29 <sub>color.orange.600 / color.neutral.100</sub> | ✅ 5,22 <sub>color.orange.500 / color.neutral.800</sub> |
| `color.border.warning` | `color.background.neutral.pressed` | ❌ 2,85 <sub>color.orange.600 / color.neutral.200</sub> | ✅ 3,59 <sub>color.orange.500 / color.neutral.700</sub> |
| `color.border.warning` | `color.background.neutral.disabled` | ✅ 3,29 <sub>color.orange.600 / color.neutral.100</sub> | ✅ 5,22 <sub>color.orange.500 / color.neutral.800</sub> |
| `color.border.warning` | `color.background.brand.subtle` | ✅ 3,29 <sub>color.orange.600 / color.brand.50</sub> | ✅ 5,07 <sub>color.orange.500 / color.brand.950</sub> |
| `color.border.warning` | `color.background.info.subtle` | ✅ 3,29 <sub>color.orange.600 / color.blue.50</sub> | ✅ 5,09 <sub>color.orange.500 / color.blue.950</sub> |
| `color.border.warning` | `color.background.success.subtle` | ✅ 3,43 <sub>color.orange.600 / color.green.50</sub> | ✅ 5,15 <sub>color.orange.500 / color.green.950</sub> |
| `color.border.warning` | `color.background.warning.subtle` | ✅ 3,38 <sub>color.orange.600 / color.orange.50</sub> | ✅ 5,41 <sub>color.orange.500 / color.orange.950</sub> |
| `color.border.warning` | `color.background.error.subtle` | ✅ 3,28 <sub>color.orange.600 / color.red.50</sub> | ✅ 5,58 <sub>color.orange.500 / color.red.950</sub> |
| `color.border.error` | `color.background.neutral` | ✅ 4,76 <sub>color.red.600 / color.white</sub> | ✅ 4,68 <sub>color.red.500 / color.neutral.900</sub> |
| `color.border.error` | `color.background.neutral.subtle` | ✅ 4,56 <sub>color.red.600 / color.neutral.50</sub> | ✅ 5,18 <sub>color.red.500 / color.neutral.950</sub> |
| `color.border.error` | `color.background.neutral.strong` | ✅ 4,36 <sub>color.red.600 / color.neutral.100</sub> | ✅ 3,95 <sub>color.red.500 / color.neutral.800</sub> |
| `color.border.error` | `color.background.neutral.hover` | ✅ 4,36 <sub>color.red.600 / color.neutral.100</sub> | ✅ 3,95 <sub>color.red.500 / color.neutral.800</sub> |
| `color.border.error` | `color.background.neutral.pressed` | ✅ 3,78 <sub>color.red.600 / color.neutral.200</sub> | ❌ 2,71 <sub>color.red.500 / color.neutral.700</sub> |
| `color.border.error` | `color.background.neutral.disabled` | ✅ 4,36 <sub>color.red.600 / color.neutral.100</sub> | ✅ 3,95 <sub>color.red.500 / color.neutral.800</sub> |
| `color.border.error` | `color.background.brand.subtle` | ✅ 4,36 <sub>color.red.600 / color.brand.50</sub> | ✅ 3,84 <sub>color.red.500 / color.brand.950</sub> |
| `color.border.error` | `color.background.info.subtle` | ✅ 4,37 <sub>color.red.600 / color.blue.50</sub> | ✅ 3,85 <sub>color.red.500 / color.blue.950</sub> |
| `color.border.error` | `color.background.success.subtle` | ✅ 4,55 <sub>color.red.600 / color.green.50</sub> | ✅ 3,90 <sub>color.red.500 / color.green.950</sub> |
| `color.border.error` | `color.background.warning.subtle` | ✅ 4,49 <sub>color.red.600 / color.orange.50</sub> | ✅ 4,10 <sub>color.red.500 / color.orange.950</sub> |
| `color.border.error` | `color.background.error.subtle` | ✅ 4,36 <sub>color.red.600 / color.red.50</sub> | ✅ 4,22 <sub>color.red.500 / color.red.950</sub> |
| `color.border.focus` | `color.background.neutral` | ✅ 5,25 <sub>color.brand.600 / color.white</sub> | ✅ 6,68 <sub>color.brand.400 / color.neutral.900</sub> |
| `color.border.focus` | `color.background.neutral.subtle` | ✅ 5,03 <sub>color.brand.600 / color.neutral.50</sub> | ✅ 7,38 <sub>color.brand.400 / color.neutral.950</sub> |
| `color.border.focus` | `color.background.neutral.strong` | ✅ 4,81 <sub>color.brand.600 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.border.focus` | `color.background.neutral.hover` | ✅ 4,81 <sub>color.brand.600 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.border.focus` | `color.background.neutral.pressed` | ✅ 4,17 <sub>color.brand.600 / color.neutral.200</sub> | ✅ 3,87 <sub>color.brand.400 / color.neutral.700</sub> |
| `color.border.focus` | `color.background.neutral.disabled` | ✅ 4,81 <sub>color.brand.600 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.border.focus` | `color.background.brand.subtle` | ✅ 4,81 <sub>color.brand.600 / color.brand.50</sub> | ✅ 5,47 <sub>color.brand.400 / color.brand.950</sub> |
| `color.border.focus` | `color.background.info.subtle` | ✅ 4,82 <sub>color.brand.600 / color.blue.50</sub> | ✅ 5,49 <sub>color.brand.400 / color.blue.950</sub> |
| `color.border.focus` | `color.background.success.subtle` | ✅ 5,02 <sub>color.brand.600 / color.green.50</sub> | ✅ 5,56 <sub>color.brand.400 / color.green.950</sub> |
| `color.border.focus` | `color.background.warning.subtle` | ✅ 4,95 <sub>color.brand.600 / color.orange.50</sub> | ✅ 5,84 <sub>color.brand.400 / color.orange.950</sub> |
| `color.border.focus` | `color.background.error.subtle` | ✅ 4,81 <sub>color.brand.600 / color.red.50</sub> | ✅ 6,02 <sub>color.brand.400 / color.red.950</sub> |

### icon-on-base

Todo icono que no sea inverted, sobre los fondos claros, igual que el texto. Sin los disabled, por lo mismo.

Mínimo 3 : 1. Colores: `color.icon.*`, menos `*.inverted` y `*.disabled`. Fondos: grupo `base`.

| Color | Fondo | Claro | Oscuro |
|---|---|---|---|
| `color.icon.neutral` | `color.background.neutral` | ✅ 17,91 <sub>color.neutral.900 / color.white</sub> | ✅ 16,42 <sub>color.neutral.100 / color.neutral.900</sub> |
| `color.icon.neutral` | `color.background.neutral.subtle` | ✅ 17,15 <sub>color.neutral.900 / color.neutral.50</sub> | ✅ 18,14 <sub>color.neutral.100 / color.neutral.950</sub> |
| `color.icon.neutral` | `color.background.neutral.strong` | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> | ✅ 13,85 <sub>color.neutral.100 / color.neutral.800</sub> |
| `color.icon.neutral` | `color.background.neutral.hover` | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> | ✅ 13,85 <sub>color.neutral.100 / color.neutral.800</sub> |
| `color.icon.neutral` | `color.background.neutral.pressed` | ✅ 14,22 <sub>color.neutral.900 / color.neutral.200</sub> | ✅ 9,52 <sub>color.neutral.100 / color.neutral.700</sub> |
| `color.icon.neutral` | `color.background.neutral.disabled` | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> | ✅ 13,85 <sub>color.neutral.100 / color.neutral.800</sub> |
| `color.icon.neutral` | `color.background.brand.subtle` | ✅ 16,42 <sub>color.neutral.900 / color.brand.50</sub> | ✅ 13,45 <sub>color.neutral.100 / color.brand.950</sub> |
| `color.icon.neutral` | `color.background.info.subtle` | ✅ 16,43 <sub>color.neutral.900 / color.blue.50</sub> | ✅ 13,49 <sub>color.neutral.100 / color.blue.950</sub> |
| `color.icon.neutral` | `color.background.success.subtle` | ✅ 17,11 <sub>color.neutral.900 / color.green.50</sub> | ✅ 13,67 <sub>color.neutral.100 / color.green.950</sub> |
| `color.icon.neutral` | `color.background.warning.subtle` | ✅ 16,88 <sub>color.neutral.900 / color.orange.50</sub> | ✅ 14,35 <sub>color.neutral.100 / color.orange.950</sub> |
| `color.icon.neutral` | `color.background.error.subtle` | ✅ 16,39 <sub>color.neutral.900 / color.red.50</sub> | ✅ 14,79 <sub>color.neutral.100 / color.red.950</sub> |
| `color.icon.neutral.subtle` | `color.background.neutral` | ✅ 7,80 <sub>color.neutral.600 / color.white</sub> | ✅ 6,90 <sub>color.neutral.400 / color.neutral.900</sub> |
| `color.icon.neutral.subtle` | `color.background.neutral.subtle` | ✅ 7,47 <sub>color.neutral.600 / color.neutral.50</sub> | ✅ 7,63 <sub>color.neutral.400 / color.neutral.950</sub> |
| `color.icon.neutral.subtle` | `color.background.neutral.strong` | ✅ 7,15 <sub>color.neutral.600 / color.neutral.100</sub> | ✅ 5,82 <sub>color.neutral.400 / color.neutral.800</sub> |
| `color.icon.neutral.subtle` | `color.background.neutral.hover` | ✅ 7,15 <sub>color.neutral.600 / color.neutral.100</sub> | ✅ 5,82 <sub>color.neutral.400 / color.neutral.800</sub> |
| `color.icon.neutral.subtle` | `color.background.neutral.pressed` | ✅ 6,19 <sub>color.neutral.600 / color.neutral.200</sub> | ✅ 4,00 <sub>color.neutral.400 / color.neutral.700</sub> |
| `color.icon.neutral.subtle` | `color.background.neutral.disabled` | ✅ 7,15 <sub>color.neutral.600 / color.neutral.100</sub> | ✅ 5,82 <sub>color.neutral.400 / color.neutral.800</sub> |
| `color.icon.neutral.subtle` | `color.background.brand.subtle` | ✅ 7,15 <sub>color.neutral.600 / color.brand.50</sub> | ✅ 5,65 <sub>color.neutral.400 / color.brand.950</sub> |
| `color.icon.neutral.subtle` | `color.background.info.subtle` | ✅ 7,15 <sub>color.neutral.600 / color.blue.50</sub> | ✅ 5,67 <sub>color.neutral.400 / color.blue.950</sub> |
| `color.icon.neutral.subtle` | `color.background.success.subtle` | ✅ 7,45 <sub>color.neutral.600 / color.green.50</sub> | ✅ 5,75 <sub>color.neutral.400 / color.green.950</sub> |
| `color.icon.neutral.subtle` | `color.background.warning.subtle` | ✅ 7,35 <sub>color.neutral.600 / color.orange.50</sub> | ✅ 6,03 <sub>color.neutral.400 / color.orange.950</sub> |
| `color.icon.neutral.subtle` | `color.background.error.subtle` | ✅ 7,14 <sub>color.neutral.600 / color.red.50</sub> | ✅ 6,22 <sub>color.neutral.400 / color.red.950</sub> |
| `color.icon.brand` | `color.background.neutral` | ✅ 6,79 <sub>color.brand.700 / color.white</sub> | ✅ 6,68 <sub>color.brand.400 / color.neutral.900</sub> |
| `color.icon.brand` | `color.background.neutral.subtle` | ✅ 6,50 <sub>color.brand.700 / color.neutral.50</sub> | ✅ 7,38 <sub>color.brand.400 / color.neutral.950</sub> |
| `color.icon.brand` | `color.background.neutral.strong` | ✅ 6,23 <sub>color.brand.700 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.icon.brand` | `color.background.neutral.hover` | ✅ 6,23 <sub>color.brand.700 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.icon.brand` | `color.background.neutral.pressed` | ✅ 5,39 <sub>color.brand.700 / color.neutral.200</sub> | ✅ 3,87 <sub>color.brand.400 / color.neutral.700</sub> |
| `color.icon.brand` | `color.background.neutral.disabled` | ✅ 6,23 <sub>color.brand.700 / color.neutral.100</sub> | ✅ 5,64 <sub>color.brand.400 / color.neutral.800</sub> |
| `color.icon.brand` | `color.background.brand.subtle` | ✅ 6,23 <sub>color.brand.700 / color.brand.50</sub> | ✅ 5,47 <sub>color.brand.400 / color.brand.950</sub> |
| `color.icon.brand` | `color.background.info.subtle` | ✅ 6,23 <sub>color.brand.700 / color.blue.50</sub> | ✅ 5,49 <sub>color.brand.400 / color.blue.950</sub> |
| `color.icon.brand` | `color.background.success.subtle` | ✅ 6,49 <sub>color.brand.700 / color.green.50</sub> | ✅ 5,56 <sub>color.brand.400 / color.green.950</sub> |
| `color.icon.brand` | `color.background.warning.subtle` | ✅ 6,40 <sub>color.brand.700 / color.orange.50</sub> | ✅ 5,84 <sub>color.brand.400 / color.orange.950</sub> |
| `color.icon.brand` | `color.background.error.subtle` | ✅ 6,22 <sub>color.brand.700 / color.red.50</sub> | ✅ 6,02 <sub>color.brand.400 / color.red.950</sub> |
| `color.icon.info` | `color.background.neutral` | ✅ 6,82 <sub>color.blue.700 / color.white</sub> | ✅ 6,79 <sub>color.blue.400 / color.neutral.900</sub> |
| `color.icon.info` | `color.background.neutral.subtle` | ✅ 6,53 <sub>color.blue.700 / color.neutral.50</sub> | ✅ 7,50 <sub>color.blue.400 / color.neutral.950</sub> |
| `color.icon.info` | `color.background.neutral.strong` | ✅ 6,25 <sub>color.blue.700 / color.neutral.100</sub> | ✅ 5,73 <sub>color.blue.400 / color.neutral.800</sub> |
| `color.icon.info` | `color.background.neutral.hover` | ✅ 6,25 <sub>color.blue.700 / color.neutral.100</sub> | ✅ 5,73 <sub>color.blue.400 / color.neutral.800</sub> |
| `color.icon.info` | `color.background.neutral.pressed` | ✅ 5,41 <sub>color.blue.700 / color.neutral.200</sub> | ✅ 3,93 <sub>color.blue.400 / color.neutral.700</sub> |
| `color.icon.info` | `color.background.neutral.disabled` | ✅ 6,25 <sub>color.blue.700 / color.neutral.100</sub> | ✅ 5,73 <sub>color.blue.400 / color.neutral.800</sub> |
| `color.icon.info` | `color.background.brand.subtle` | ✅ 6,25 <sub>color.blue.700 / color.brand.50</sub> | ✅ 5,56 <sub>color.blue.400 / color.brand.950</sub> |
| `color.icon.info` | `color.background.info.subtle` | ✅ 6,26 <sub>color.blue.700 / color.blue.50</sub> | ✅ 5,58 <sub>color.blue.400 / color.blue.950</sub> |
| `color.icon.info` | `color.background.success.subtle` | ✅ 6,52 <sub>color.blue.700 / color.green.50</sub> | ✅ 5,65 <sub>color.blue.400 / color.green.950</sub> |
| `color.icon.info` | `color.background.warning.subtle` | ✅ 6,43 <sub>color.blue.700 / color.orange.50</sub> | ✅ 5,93 <sub>color.blue.400 / color.orange.950</sub> |
| `color.icon.info` | `color.background.error.subtle` | ✅ 6,24 <sub>color.blue.700 / color.red.50</sub> | ✅ 6,12 <sub>color.blue.400 / color.red.950</sub> |
| `color.icon.success` | `color.background.neutral` | ✅ 4,94 <sub>color.green.700 / color.white</sub> | ✅ 10,08 <sub>color.green.400 / color.neutral.900</sub> |
| `color.icon.success` | `color.background.neutral.subtle` | ✅ 4,73 <sub>color.green.700 / color.neutral.50</sub> | ✅ 11,14 <sub>color.green.400 / color.neutral.950</sub> |
| `color.icon.success` | `color.background.neutral.strong` | ✅ 4,53 <sub>color.green.700 / color.neutral.100</sub> | ✅ 8,51 <sub>color.green.400 / color.neutral.800</sub> |
| `color.icon.success` | `color.background.neutral.hover` | ✅ 4,53 <sub>color.green.700 / color.neutral.100</sub> | ✅ 8,51 <sub>color.green.400 / color.neutral.800</sub> |
| `color.icon.success` | `color.background.neutral.pressed` | ✅ 3,92 <sub>color.green.700 / color.neutral.200</sub> | ✅ 5,85 <sub>color.green.400 / color.neutral.700</sub> |
| `color.icon.success` | `color.background.neutral.disabled` | ✅ 4,53 <sub>color.green.700 / color.neutral.100</sub> | ✅ 8,51 <sub>color.green.400 / color.neutral.800</sub> |
| `color.icon.success` | `color.background.brand.subtle` | ✅ 4,53 <sub>color.green.700 / color.brand.50</sub> | ✅ 8,26 <sub>color.green.400 / color.brand.950</sub> |
| `color.icon.success` | `color.background.info.subtle` | ✅ 4,53 <sub>color.green.700 / color.blue.50</sub> | ✅ 8,29 <sub>color.green.400 / color.blue.950</sub> |
| `color.icon.success` | `color.background.success.subtle` | ✅ 4,72 <sub>color.green.700 / color.green.50</sub> | ✅ 8,39 <sub>color.green.400 / color.green.950</sub> |
| `color.icon.success` | `color.background.warning.subtle` | ✅ 4,65 <sub>color.green.700 / color.orange.50</sub> | ✅ 8,82 <sub>color.green.400 / color.orange.950</sub> |
| `color.icon.success` | `color.background.error.subtle` | ✅ 4,52 <sub>color.green.700 / color.red.50</sub> | ✅ 9,09 <sub>color.green.400 / color.red.950</sub> |
| `color.icon.warning` | `color.background.neutral` | ✅ 5,22 <sub>color.orange.700 / color.white</sub> | ✅ 7,53 <sub>color.orange.400 / color.neutral.900</sub> |
| `color.icon.warning` | `color.background.neutral.subtle` | ✅ 5,00 <sub>color.orange.700 / color.neutral.50</sub> | ✅ 8,32 <sub>color.orange.400 / color.neutral.950</sub> |
| `color.icon.warning` | `color.background.neutral.strong` | ✅ 4,79 <sub>color.orange.700 / color.neutral.100</sub> | ✅ 6,35 <sub>color.orange.400 / color.neutral.800</sub> |
| `color.icon.warning` | `color.background.neutral.hover` | ✅ 4,79 <sub>color.orange.700 / color.neutral.100</sub> | ✅ 6,35 <sub>color.orange.400 / color.neutral.800</sub> |
| `color.icon.warning` | `color.background.neutral.pressed` | ✅ 4,15 <sub>color.orange.700 / color.neutral.200</sub> | ✅ 4,36 <sub>color.orange.400 / color.neutral.700</sub> |
| `color.icon.warning` | `color.background.neutral.disabled` | ✅ 4,79 <sub>color.orange.700 / color.neutral.100</sub> | ✅ 6,35 <sub>color.orange.400 / color.neutral.800</sub> |
| `color.icon.warning` | `color.background.brand.subtle` | ✅ 4,79 <sub>color.orange.700 / color.brand.50</sub> | ✅ 6,16 <sub>color.orange.400 / color.brand.950</sub> |
| `color.icon.warning` | `color.background.info.subtle` | ✅ 4,79 <sub>color.orange.700 / color.blue.50</sub> | ✅ 6,19 <sub>color.orange.400 / color.blue.950</sub> |
| `color.icon.warning` | `color.background.success.subtle` | ✅ 4,99 <sub>color.orange.700 / color.green.50</sub> | ✅ 6,26 <sub>color.orange.400 / color.green.950</sub> |
| `color.icon.warning` | `color.background.warning.subtle` | ✅ 4,92 <sub>color.orange.700 / color.orange.50</sub> | ✅ 6,58 <sub>color.orange.400 / color.orange.950</sub> |
| `color.icon.warning` | `color.background.error.subtle` | ✅ 4,78 <sub>color.orange.700 / color.red.50</sub> | ✅ 6,78 <sub>color.orange.400 / color.red.950</sub> |
| `color.icon.error` | `color.background.neutral` | ✅ 6,42 <sub>color.red.700 / color.white</sub> | ✅ 6,19 <sub>color.red.400 / color.neutral.900</sub> |
| `color.icon.error` | `color.background.neutral.subtle` | ✅ 6,14 <sub>color.red.700 / color.neutral.50</sub> | ✅ 6,84 <sub>color.red.400 / color.neutral.950</sub> |
| `color.icon.error` | `color.background.neutral.strong` | ✅ 5,88 <sub>color.red.700 / color.neutral.100</sub> | ✅ 5,22 <sub>color.red.400 / color.neutral.800</sub> |
| `color.icon.error` | `color.background.neutral.hover` | ✅ 5,88 <sub>color.red.700 / color.neutral.100</sub> | ✅ 5,22 <sub>color.red.400 / color.neutral.800</sub> |
| `color.icon.error` | `color.background.neutral.pressed` | ✅ 5,09 <sub>color.red.700 / color.neutral.200</sub> | ✅ 3,59 <sub>color.red.400 / color.neutral.700</sub> |
| `color.icon.error` | `color.background.neutral.disabled` | ✅ 5,88 <sub>color.red.700 / color.neutral.100</sub> | ✅ 5,22 <sub>color.red.400 / color.neutral.800</sub> |
| `color.icon.error` | `color.background.brand.subtle` | ✅ 5,88 <sub>color.red.700 / color.brand.50</sub> | ✅ 5,07 <sub>color.red.400 / color.brand.950</sub> |
| `color.icon.error` | `color.background.info.subtle` | ✅ 5,89 <sub>color.red.700 / color.blue.50</sub> | ✅ 5,09 <sub>color.red.400 / color.blue.950</sub> |
| `color.icon.error` | `color.background.success.subtle` | ✅ 6,13 <sub>color.red.700 / color.green.50</sub> | ✅ 5,15 <sub>color.red.400 / color.green.950</sub> |
| `color.icon.error` | `color.background.warning.subtle` | ✅ 6,05 <sub>color.red.700 / color.orange.50</sub> | ✅ 5,41 <sub>color.red.400 / color.orange.950</sub> |
| `color.icon.error` | `color.background.error.subtle` | ✅ 5,87 <sub>color.red.700 / color.red.50</sub> | ✅ 5,58 <sub>color.red.400 / color.red.950</sub> |

### icon-inverted-on-strong

Todo icono inverted, sobre los fondos fuertes.

Mínimo 3 : 1. Colores: `color.icon.*.inverted`. Fondos: grupo `strong`.

| Color | Fondo | Claro | Oscuro |
|---|---|---|---|
| `color.icon.neutral.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ✅ 16,42 <sub>color.neutral.900 / color.neutral.100</sub> |
| `color.icon.neutral.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 3,40 <sub>color.neutral.900 / color.brand.600</sub> |
| `color.icon.neutral.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ❌ 2,63 <sub>color.neutral.900 / color.brand.700</sub> |
| `color.icon.neutral.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ❌ 2,03 <sub>color.neutral.900 / color.brand.800</sub> |
| `color.icon.neutral.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 3,40 <sub>color.neutral.900 / color.blue.600</sub> |
| `color.icon.neutral.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 3,62 <sub>color.neutral.900 / color.green.700</sub> |
| `color.icon.neutral.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 3,42 <sub>color.neutral.900 / color.orange.700</sub> |
| `color.icon.neutral.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 3,75 <sub>color.neutral.900 / color.red.600</sub> |
| `color.icon.neutral.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ❌ 2,79 <sub>color.neutral.900 / color.red.700</sub> |
| `color.icon.neutral.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ❌ 2,13 <sub>color.neutral.900 / color.red.800</sub> |
| `color.icon.brand.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.icon.brand.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.icon.brand.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.icon.brand.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.icon.brand.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.icon.brand.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.icon.brand.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.icon.brand.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.icon.brand.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.icon.brand.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.icon.info.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.icon.info.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.icon.info.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.icon.info.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.icon.info.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.icon.info.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.icon.info.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.icon.info.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.icon.info.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.icon.info.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.icon.success.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.icon.success.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.icon.success.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.icon.success.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.icon.success.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.icon.success.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.icon.success.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.icon.success.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.icon.success.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.icon.success.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.icon.warning.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.icon.warning.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.icon.warning.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.icon.warning.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.icon.warning.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.icon.warning.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.icon.warning.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.icon.warning.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.icon.warning.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.icon.warning.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
| `color.icon.error.inverted` | `color.background.neutral.inverted` | ✅ 17,91 <sub>color.white / color.neutral.900</sub> | ❌ 1,09 <sub>color.white / color.neutral.100</sub> |
| `color.icon.error.inverted` | `color.background.brand` | ✅ 5,25 <sub>color.white / color.brand.600</sub> | ✅ 5,25 <sub>color.white / color.brand.600</sub> |
| `color.icon.error.inverted` | `color.background.brand.hover` | ✅ 6,79 <sub>color.white / color.brand.700</sub> | ✅ 6,79 <sub>color.white / color.brand.700</sub> |
| `color.icon.error.inverted` | `color.background.brand.pressed` | ✅ 8,78 <sub>color.white / color.brand.800</sub> | ✅ 8,78 <sub>color.white / color.brand.800</sub> |
| `color.icon.error.inverted` | `color.background.info` | ✅ 5,25 <sub>color.white / color.blue.600</sub> | ✅ 5,25 <sub>color.white / color.blue.600</sub> |
| `color.icon.error.inverted` | `color.background.success` | ✅ 4,94 <sub>color.white / color.green.700</sub> | ✅ 4,94 <sub>color.white / color.green.700</sub> |
| `color.icon.error.inverted` | `color.background.warning` | ✅ 5,22 <sub>color.white / color.orange.700</sub> | ✅ 5,22 <sub>color.white / color.orange.700</sub> |
| `color.icon.error.inverted` | `color.background.error` | ✅ 4,76 <sub>color.white / color.red.600</sub> | ✅ 4,76 <sub>color.white / color.red.600</sub> |
| `color.icon.error.inverted` | `color.background.error.hover` | ✅ 6,42 <sub>color.white / color.red.700</sub> | ✅ 6,42 <sub>color.white / color.red.700</sub> |
| `color.icon.error.inverted` | `color.background.error.pressed` | ✅ 8,37 <sub>color.white / color.red.800</sub> | ✅ 8,37 <sub>color.white / color.red.800</sub> |
