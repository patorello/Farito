#!/usr/bin/env node
/**
 * Builds the files that come out of tokens/tokens.json:
 *
 *   src/styles/tokens.css  one CSS variable per token, every level, plus the
 *                          dark-mode values (tokens/README.md)
 *   src/styles/theme.css   a Tailwind @theme block that turns the semantic and
 *                          component tokens into utility classes
 *   docs/tokens.md         the table token -> Tailwind class
 *
 *   npm run tokens               writes the three files
 *   npm run tokens -- --check    writes nothing; fails if any file is out of date
 *
 * Before writing, it checks the rules the classes must follow and stops with
 * an error if one breaks:
 *   - no class may already exist in Tailwind,
 *   - no theme variable may already exist in Tailwind's theme (its scales stay
 *     as they are),
 *   - every class must really produce CSS once the theme is loaded,
 *   - no two tokens may end up with the same CSS variable or the same class.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'tailwindcss'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = 'tokens/tokens.json'
const OUTPUTS = {
  variables: 'src/styles/tokens.css',
  theme: 'src/styles/theme.css',
  docs: 'docs/tokens.md',
}
/** Every CSS variable of ours starts with this, so none can clash with Tailwind's. */
const PREFIX = '--farito-'
const GENERATED_NOTE = `Generado por scripts/build-tokens.mjs desde ${SOURCE}. No se edita a mano: se cambia ${SOURCE} y se corre npm run tokens.`

// ---------------------------------------------------------------------------
// Reading the tokens
// ---------------------------------------------------------------------------

/**
 * Every token in the file, in file order, with its path (without $root, which
 * is only how DTCG stores a token that also has variants) and its $type,
 * inherited from the nearest group that declares one.
 */
function collectTokens(node, trail = [], inheritedType) {
  const type = node.$type ?? inheritedType
  return Object.entries(node).flatMap(([key, child]) => {
    if (key.startsWith('$') && key !== '$root') return []
    if (typeof child !== 'object' || child === null) return []
    const here = key === '$root' ? trail : [...trail, key]
    if ('$value' in child) {
      const dark = child.$extensions?.mode?.dark
      return [{ path: here, value: child.$value, dark, type: child.$type ?? type, description: child.$description ?? '' }]
    }
    return collectTokens(child, here, type)
  })
}

const levelOf = (token) => (token.path[0] === 'semantic' ? 'semantic' : token.path[0] === 'component' ? 'component' : 'primitive')

/** The token's name as the team writes it: without the semantic. or component. prefix. */
const shortName = (token) => (levelOf(token) === 'primitive' ? token.path : token.path.slice(1)).join('.')

const variableOf = (tokenPath) => PREFIX + tokenPath.join('-')

const isAlias = (value) => typeof value === 'string' && /^\{[^{}]+\}$/.test(value)

/** "{semantic.color.background.brand.$root}" -> "var(--farito-semantic-color-background-brand)" */
function aliasToVar(alias) {
  const parts = alias.slice(1, -1).split('.').filter((part) => part !== '$root')
  return `var(${variableOf(parts)})`
}

// ---------------------------------------------------------------------------
// tokens.css: token values in CSS
// ---------------------------------------------------------------------------

function toCss(value, type) {
  if (isAlias(value)) return aliasToVar(value)
  switch (type) {
    case 'color': {
      const [a, b, c] = value.components
      const alpha = value.alpha !== undefined && value.alpha !== 1 ? ` / ${value.alpha}` : ''
      return value.colorSpace === 'oklch' ? `oklch(${a} ${b} ${c}${alpha})` : `color(${value.colorSpace} ${a} ${b} ${c}${alpha})`
    }
    case 'dimension':
      return `${value.value}${value.unit}`
    case 'fontFamily':
      return value.map((family) => (/[\s"]/.test(family) ? `"${family}"` : family)).join(', ')
    case 'fontWeight':
      return String(value)
    case 'shadow':
      return ['offsetX', 'offsetY', 'blur', 'spread', 'color']
        .map((piece) => toCss(value[piece], piece === 'color' ? 'color' : 'dimension'))
        .join(' ')
    default:
      throw new Error(`No sé convertir a CSS un token de tipo "${type}"`)
  }
}

const LEVEL_TITLES = {
  primitive: 'Primitivos: los valores en crudo',
  semantic: 'Semánticos: alias a primitivos',
  component: 'De componente: alias a semánticos',
}

function buildVariables(tokens) {
  const lines = [`/* ${GENERATED_NOTE} */`, '', ':root {']
  for (const level of ['primitive', 'semantic', 'component']) {
    lines.push(`  /* ${LEVEL_TITLES[level]} */`)
    for (const token of tokens.filter((t) => levelOf(t) === level)) {
      lines.push(`  ${variableOf(token.path)}: ${toCss(token.value, token.type)};`)
    }
    lines.push('')
  }
  lines[lines.length - 1] = '}'

  // Dark mode (tokens/README.md): only the semantic colours change. Component tokens
  // point to them, so they follow without a dark value of their own.
  const dark = tokens.filter((token) => token.dark !== undefined)
  if (dark.length) {
    lines.push(
      '',
      '/* Modo oscuro: sigue la preferencia del sistema, igual que las clases dark: de Tailwind. */',
      '@media (prefers-color-scheme: dark) {',
      '  :root {',
      ...dark.map((token) => `    ${variableOf(token.path)}: ${toCss(token.dark, token.type)};`),
      '  }',
      '}',
    )
  }
  return lines.join('\n') + '\n'
}

// ---------------------------------------------------------------------------
// theme.css: which Tailwind class each semantic and component token becomes
// ---------------------------------------------------------------------------

/**
 * For each token, the Tailwind theme variables it creates and the class people
 * write. A theme variable is Tailwind's namespace plus a name: --color-* makes
 * bg-*, text-*, border-*…; --spacing-* makes p-*, gap-*…; and so on.
 */
function classify(token) {
  const own = `var(${variableOf(token.path)})`
  const level = levelOf(token)
  const p = token.path.slice(1)

  if (level === 'semantic') {
    const [group, ...rest] = p
    const key = rest.join('-')
    if (group === 'color') {
      const element = rest[0]
      const utility = element === 'background' ? 'bg' : element === 'border' ? (rest[1] === 'focus' ? 'outline' : 'border') : 'text'
      return { theme: [[`--color-${key}`, own]], className: `${utility}-${key}` }
    }
    if (group === 'typography') {
      const [style, property] = rest
      if (property === 'font-size') {
        // The whole text style in one class: size, line height and weight.
        const sibling = (name) => `var(${variableOf(['semantic', 'typography', style, name])})`
        return {
          theme: [[`--text-${style}`, own], [`--text-${style}--line-height`, sibling('line-height')], [`--text-${style}--font-weight`, sibling('font-weight')]],
          className: `text-${style}`,
        }
      }
      if (property === 'line-height') return { theme: [[`--leading-${style}`, own]], className: `leading-${style}` }
      if (property === 'font-weight') return { theme: [[`--font-weight-${style}`, own]], className: `font-${style}` }
    }
    if (group === 'space') return { theme: [[`--spacing-space-${key}`, own]], className: `p-space-${key}` }
    if (group === 'size') return { theme: [[`--spacing-size-${key}`, own]], className: `size-size-${key}` }
    if (group === 'radius') return { theme: [[`--radius-radius-${key}`, own]], className: `rounded-radius-${key}` }
    // Tailwind's border utility reads --border-width-*; the extra "width" is what
    // makes the class read border-width-default.
    if (group === 'border-width') return { theme: [[`--border-width-width-${key}`, own]], className: `border-width-${key}` }
    if (group === 'elevation') return { theme: [[`--shadow-elevation-${key}`, own]], className: `shadow-elevation-${key}` }
    // Tailwind's max-w-* and w-* read --container-*.
    if (group === 'width') return { theme: [[`--container-width-${key}`, own]], className: `max-w-width-${key}` }
  }

  if (level === 'component') {
    const name = p.join('-')
    if (token.type === 'color') {
      const element = p.find((part) => ['background', 'text', 'icon', 'border'].includes(part))
      // The badge dot is a filled circle, so its icon colour paints a background.
      const utility = element === 'background' || p[1] === 'dot'
        ? 'bg'
        : element === 'border' ? (p.at(-1) === 'focus' ? 'outline' : 'border') : 'text'
      return { theme: [[`--color-${name}`, own]], className: `${utility}-${name}` }
    }
    const property = p.find((part) => PROPERTIES[part]) ?? ''
    const isFocusWidth = property === 'border-width' && p.at(-1) === 'focus'
    const rule = isFocusWidth ? { namespace: 'outline-width', utility: 'outline' } : PROPERTIES[property]
    if (rule) return { theme: [[`--${rule.namespace}-${name}`, own]], className: `${rule.utility}-${name}` }
  }

  throw new Error(`No sé qué clase de Tailwind le toca a ${token.path.join('.')}`)
}

/** Component token property -> the Tailwind namespace and utility that use it. */
const PROPERTIES = {
  padding: { namespace: 'spacing', utility: 'p' },
  'padding-x': { namespace: 'spacing', utility: 'px' },
  'padding-y': { namespace: 'spacing', utility: 'py' },
  gap: { namespace: 'spacing', utility: 'gap' },
  'margin-top': { namespace: 'spacing', utility: 'mt' },
  'margin-left': { namespace: 'spacing', utility: 'ml' },
  height: { namespace: 'spacing', utility: 'h' },
  size: { namespace: 'spacing', utility: 'size' },
  'focus-offset': { namespace: 'outline-offset', utility: 'outline-offset' },
  radius: { namespace: 'radius', utility: 'rounded' },
  'border-width': { namespace: 'border-width', utility: 'border' },
  'font-size': { namespace: 'text', utility: 'text' },
  'line-height': { namespace: 'leading', utility: 'leading' },
  'font-weight': { namespace: 'font-weight', utility: 'font' },
  shadow: { namespace: 'shadow', utility: 'shadow' },
  'max-width': { namespace: 'container', utility: 'max-w' },
}

function buildTheme(mapped) {
  const lines = [
    `/* ${GENERATED_NOTE}`,
    '',
    '   Each variable here creates Tailwind classes: --color-background-brand',
    '   makes bg-background-brand, --spacing-space-md makes p-space-md, and so on.',
    '   "inline" makes the classes read the token variable directly, so the day',
    '   the tokens get a dark mode, overriding the variable is enough. */',
    '',
    '@theme inline {',
  ]
  let level
  for (const { token, theme } of mapped) {
    if (levelOf(token) !== level) {
      if (level) lines.push('')
      level = levelOf(token)
      lines.push(`  /* ${level === 'semantic' ? 'Semánticos' : 'De componente'} */`)
    }
    for (const [variable, value] of theme) lines.push(`  ${variable}: ${value};`)
  }
  lines.push('}')
  return lines.join('\n') + '\n'
}

// ---------------------------------------------------------------------------
// docs/tokens.md
// ---------------------------------------------------------------------------

const SEMANTIC_GROUPS = {
  color: 'Color',
  typography: 'Tipografía',
  space: 'Espaciado',
  size: 'Tamaños',
  radius: 'Radios',
  'border-width': 'Grosores de borde',
  elevation: 'Elevación',
  width: 'Anchos',
}

const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1)

/**
 * The token a token points to, as the team names it: "color.brand.600",
 * "color.background.brand". An elevation points to several shadow pieces.
 */
function targetsOf(token) {
  const aliases = isAlias(token.value)
    ? [token.value]
    : ['offsetX', 'offsetY', 'blur', 'spread', 'color'].map((piece) => token.value[piece]).filter(isAlias)
  return [...new Set(aliases)].map((alias) => alias.slice(1, -1).replace(/^semantic\./, '').replace(/\.\$root$/, ''))
}

const code = (targets) => targets.map((target) => `\`${target}\``).join(' · ')

function table(rows) {
  const withDark = rows.some(({ token }) => token.dark !== undefined)
  return [
    withDark ? '| Token | Clase de Tailwind | Apunta a | En modo oscuro |' : '| Token | Clase de Tailwind | Apunta a |',
    withDark ? '|---|---|---|---|' : '|---|---|---|',
    ...rows.map(({ token, className }) => {
      const cells = [`\`${shortName(token)}\``, `\`${className}\``, code(targetsOf(token))]
      if (withDark) cells.push(token.dark === undefined ? '—' : code(targetsOf({ value: token.dark })))
      return `| ${cells.join(' | ')} |`
    }),
  ].join('\n')
}

function buildDocs(mapped, primitiveCount) {
  const semantic = mapped.filter(({ token }) => levelOf(token) === 'semantic')
  const component = mapped.filter(({ token }) => levelOf(token) === 'component')
  const sections = [
    '# Tokens y clases de Tailwind',
    '',
    `> ${GENERATED_NOTE}`,
    '',
    'Cada token semántico y de componente tiene una clase de Tailwind. Esta tabla dice cuál. Los componentes usan las clases de **sus tokens de componente**; las de los semánticos quedan para lo que todavía no es un componente.',
    '',
    '## Cómo se forma el nombre de una clase',
    '',
    'Es la utilidad de Tailwind seguida del nombre del token, con guiones en vez de puntos.',
    '',
    '| Token | Clase | Ejemplo |',
    '|---|---|---|',
    '| `color.background.*` | `bg-` + el nombre sin `color.` | `color.background.brand` → `bg-background-brand` |',
    '| `color.text.*` y `color.icon.*` | `text-` + el nombre sin `color.` | `color.icon.neutral` → `text-icon-neutral` |',
    '| `color.border.*` | `border-` + el nombre sin `color.`; el de foco, `outline-` | `color.border.neutral` → `border-border-neutral` |',
    '| `typography.*` | `text-` + el estilo: pone tamaño, interlineado y peso a la vez. Por separado, `leading-` y `font-` | `typography.heading` → `text-heading` |',
    '| `space.*` | Cualquier utilidad de espacio + el nombre: `p-`, `px-`, `m-`, `gap-`… | `space.md` → `p-space-md`, `gap-space-md` |',
    '| `size.*` | `size-` (ancho y alto), `h-` o `w-` + el nombre | `size.md` → `size-size-md`, `h-size-md` |',
    '| `radius.*` | `rounded-` + el nombre | `radius.md` → `rounded-radius-md` |',
    '| `border-width.*` | `border-width-` + la talla | `border-width.default` → `border-width-default` |',
    '| `elevation.*` | `shadow-` + el nombre | `elevation.md` → `shadow-elevation-md` |',
    '| `width.*` | `max-w-` (o `w-`) + el nombre | `width.md` → `max-w-width-md` |',
    '| De componente | La utilidad de lo que decide + el nombre entero del token | `button.background.brand` → `bg-button-background-brand` |',
    '',
    'En los de componente, la utilidad sale de la propiedad: `padding-x` → `px-`, `gap` → `gap-`, `margin-left` → `ml-`, `height` → `h-`, `size` → `size-`, `radius` → `rounded-`, `focus-offset` → `outline-offset-`, `font-size` → `text-`, `line-height` → `leading-`, `font-weight` → `font-`, `shadow` → `shadow-`, `max-width` → `max-w-`, el grosor de borde → `border-` y el del contorno de foco → `outline-`. Los colores, por el elemento: fondo → `bg-` (también el fondo de detrás de una ventana modal, con la variante `backdrop:`), texto e icono → `text-`, borde → `border-` y foco → `outline-`. El punto de la etiqueta es un círculo relleno, así que usa `bg-`.',
    '',
    '"Apunta a" es el token del nivel de abajo: un semántico apunta a un primitivo y uno de componente, a un semántico. Una elevación junta varias piezas de sombra, así que apunta a todas.',
    '',
    '**Modo oscuro.** Los colores semánticos tienen un segundo primitivo para el modo oscuro: la columna "En modo oscuro". La clase es la misma en los dos modos; lo que cambia es el valor de la variable, según la preferencia del sistema. Los tokens de componente no tienen valor oscuro propio: apuntan a un semántico y lo siguen (cómo funciona, en `tokens/README.md`).',
    '',
    `Además, cada token tiene su variable CSS en \`${OUTPUTS.variables}\`: \`${PREFIX}\` seguido de la ruta del token con guiones. \`semantic.color.background.brand\` es \`${PREFIX}semantic-color-background-brand\`.`,
    '',
    'La tabla da una clase por token, pero las variantes de Tailwind funcionan con todas: `hover:bg-button-background-brand-hover`, `placeholder:text-input-placeholder-text-neutral-subtle`, `border-t-card-footer-border-width-default`.',
    '',
    '**Dos reglas que comprueba el generador cada vez que corre:** ninguna clase se llama igual que una que ya trae Tailwind, y ninguna toca sus escalas: `bg-blue-600`, `p-4` o `rounded-lg` siguen siendo exactamente lo que eran.',
    '',
    '## Semánticos',
    '',
  ]
  for (const [group, title] of Object.entries(SEMANTIC_GROUPS)) {
    const rows = semantic.filter(({ token }) => token.path[1] === group)
    if (rows.length) sections.push(`### ${title}`, '', table(rows), '')
  }
  sections.push('## De componente', '')
  for (const name of [...new Set(component.map(({ token }) => token.path[1]))]) {
    sections.push(`### ${capitalize(name)}`, '', table(component.filter(({ token }) => token.path[1] === name)), '')
  }
  sections.push(
    '## Primitivos',
    '',
    `Los ${primitiveCount} primitivos tienen su variable CSS en \`${OUTPUTS.variables}\` (\`${PREFIX}color-brand-600\`, \`${PREFIX}spacing-300\`…) pero **ninguna clase**, a propósito: un componente nunca usa un primitivo, y sin clase no hay forma de hacerlo sin darse cuenta.`,
    '',
  )
  return sections.join('\n')
}

// ---------------------------------------------------------------------------
// Checks against Tailwind itself
// ---------------------------------------------------------------------------

const require = createRequire(import.meta.url)

async function loadStylesheet(id, base) {
  const file = id === 'tailwindcss' ? require.resolve('tailwindcss/index.css') : require.resolve(id, { paths: [base] })
  return { path: file, base: path.dirname(file), content: await readFile(file, 'utf8') }
}

async function tailwindCss(css, classes) {
  const compiler = await compile(css, { base: ROOT, loadStylesheet })
  return compiler.build(classes)
}

const producesRule = (css, className) => new RegExp(`\\.${className}\\s*\\{`).test(css)

async function checkAgainstTailwind(mapped, themeCss) {
  const problems = []
  const classes = mapped.map(({ className }) => className)

  const plain = await tailwindCss('@import "tailwindcss";', classes)
  for (const name of classes) if (producesRule(plain, name)) problems.push(`La clase ${name} ya existe en Tailwind`)

  const tailwindTheme = await readFile(require.resolve('tailwindcss/theme.css'), 'utf8')
  const tailwindVariables = new Set(tailwindTheme.match(/--[a-z0-9-]+(?=\s*:)/g))
  for (const { theme } of mapped) {
    for (const [variable] of theme) if (tailwindVariables.has(variable)) problems.push(`${variable} cambiaría una escala de Tailwind`)
  }

  const withTheme = await tailwindCss(`@import "tailwindcss";\n${themeCss}`, classes)
  for (const name of classes) if (!producesRule(withTheme, name)) problems.push(`La clase ${name} no genera CSS`)

  return problems
}

function findDuplicates(values, what) {
  const seen = new Set()
  return values.filter((value) => (seen.has(value) ? true : (seen.add(value), false))).map((value) => `${what} repetida: ${value}`)
}

// ---------------------------------------------------------------------------

async function main() {
  const checkOnly = process.argv.includes('--check')
  const tokens = collectTokens(JSON.parse(await readFile(path.join(ROOT, SOURCE), 'utf8')))
  const mapped = tokens.filter((token) => levelOf(token) !== 'primitive').map((token) => ({ token, ...classify(token) }))

  const files = {
    [OUTPUTS.variables]: buildVariables(tokens),
    [OUTPUTS.theme]: buildTheme(mapped),
    [OUTPUTS.docs]: buildDocs(mapped, tokens.filter((token) => levelOf(token) === 'primitive').length),
  }

  const problems = [
    ...findDuplicates(tokens.map((token) => variableOf(token.path)), 'Variable CSS'),
    ...findDuplicates(mapped.map(({ className }) => className), 'Clase'),
    ...(await checkAgainstTailwind(mapped, files[OUTPUTS.theme])),
  ]
  if (problems.length) {
    console.error(`Los tokens no cumplen las reglas de las clases:\n  ${problems.join('\n  ')}`)
    process.exit(1)
  }

  if (checkOnly) {
    const stale = []
    for (const [file, content] of Object.entries(files)) {
      const current = await readFile(path.join(ROOT, file), 'utf8').catch(() => null)
      if (current !== content) stale.push(file)
    }
    if (stale.length) {
      console.error(`Desactualizados respecto a ${SOURCE}:\n  ${stale.join('\n  ')}\nCorré npm run tokens para regenerarlos.`)
      process.exit(1)
    }
    console.log(`Al día: los ${Object.keys(files).length} archivos generados coinciden con ${SOURCE}.`)
    return
  }

  for (const [file, content] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(ROOT, file)), { recursive: true })
    await writeFile(path.join(ROOT, file), content)
  }
  console.log(`Generados desde ${SOURCE}: ${tokens.length} variables CSS, ${mapped.length} clases de Tailwind.\n  ${Object.keys(files).join('\n  ')}`)
}

await main()
