#!/usr/bin/env node
/**
 * Measures the contrast of every pair of semantic colours that
 * tokens/contrast-pairs.json asks for, in light and in dark mode, and writes
 * the result to docs/contraste.md.
 *
 *   npm run contrast               writes docs/contraste.md
 *   npm run contrast -- --check    writes nothing; fails if docs/contraste.md
 *                                  is out of date
 *
 * The rules file never lists pairs one by one. Each rule takes the semantic
 * colours whose name matches a pattern (`*` stands for any run of characters,
 * dots included), minus the ones in `except`, and pairs each of them with
 * every token of a background group. So a new text token joins its rule by its
 * name alone, and a new background only has to be added to its group.
 *
 * Tokens matching a pattern in `ignore` (the disabled states) are left out
 * everywhere, as colours and as backgrounds.
 *
 * It exits with an error when a pair is below its minimum, when a rule or a
 * group names a token that does not exist, or when a semantic colour is left
 * out of every rule and every group (so nothing new goes unmeasured by
 * accident).
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const TOKENS = 'tokens/tokens.json'
const RULES = 'tokens/contrast-pairs.json'
const OUTPUT = 'docs/contraste.md'
const MODES = { light: 'Claro', dark: 'Oscuro' }

// ---------------------------------------------------------------------------
// Reading the tokens
// ---------------------------------------------------------------------------

/** The node at a dotted path, or undefined. */
function nodeAt(tree, dotted) {
  return dotted.split('.').reduce((node, key) => node?.[key], tree)
}

/** A token's own fields: its node, or its $root when it also has variants. */
function tokenAt(tree, dotted) {
  const node = nodeAt(tree, dotted)
  if (node && '$value' in node) return node
  if (node?.$root && '$value' in node.$root) return node.$root
  return undefined
}

/** Every semantic colour, by its name without the `semantic.` prefix. */
function semanticColours(tree) {
  const found = []
  const walk = (node, trail) => {
    for (const [key, child] of Object.entries(node)) {
      if (typeof child !== 'object' || child === null) continue
      if (key.startsWith('$') && key !== '$root') continue
      const here = key === '$root' ? trail : [...trail, key]
      if ('$value' in child) found.push(here.join('.'))
      else walk(child, here)
    }
  }
  walk(tree.semantic.color, ['color'])
  return found
}

/** Follows aliases down to a literal colour value. */
function resolve(tree, value, seen = []) {
  if (typeof value !== 'string') return value
  const target = value.slice(1, -1)
  if (seen.includes(target)) throw new Error(`Alias circular: ${[...seen, target].join(' → ')}`)
  const token = tokenAt(tree, target)
  if (!token) throw new Error(`El alias ${value} apunta a un token que no existe`)
  return resolve(tree, token.$value, [...seen, target])
}

/** The primitive a semantic colour points to in a mode, and its value. */
function colourIn(tree, name, mode) {
  const token = tokenAt(tree, `semantic.${name}`)
  const alias = mode === 'dark' ? (token.$extensions?.mode?.dark ?? token.$value) : token.$value
  return { primitive: alias.slice(1, -1), value: resolve(tree, alias) }
}

// ---------------------------------------------------------------------------
// Colour maths (WCAG 2 relative luminance)
// ---------------------------------------------------------------------------

/** Linear-light sRGB channels of a DTCG colour, clipped to the sRGB gamut. */
function linearRgb(colour) {
  if (colour.alpha !== undefined && colour.alpha < 1) {
    throw new Error('No se puede medir el contraste de un color transparente sin saber qué tiene detrás')
  }
  const clip = (channel) => Math.min(1, Math.max(0, channel))
  if (colour.colorSpace === 'srgb') {
    return colour.components.map((channel) =>
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    )
  }
  if (colour.colorSpace === 'oklch') {
    const [lightness, chroma, hue] = colour.components.map((part) => (part === 'none' ? 0 : part))
    const a = chroma * Math.cos((hue * Math.PI) / 180)
    const b = chroma * Math.sin((hue * Math.PI) / 180)
    const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ].map(clip)
  }
  throw new Error(`Espacio de color no soportado: ${colour.colorSpace}`)
}

function luminance(colour) {
  const [r, g, b] = linearRgb(colour)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

// ---------------------------------------------------------------------------
// From rules to pairs
// ---------------------------------------------------------------------------

/** `color.text.*.inverted` → a regular expression over the whole name. */
function patternToRegExp(pattern) {
  const escaped = pattern.split('*').map((piece) => piece.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
  return new RegExp(`^${escaped.join('.*')}$`)
}

function buildPairs(tree, config) {
  const ignorePatterns = (config.ignore?.tokens ?? []).map(patternToRegExp)
  const ignored = semanticColours(tree).filter((name) => ignorePatterns.some((re) => re.test(name)))
  const colours = semanticColours(tree).filter((name) => !ignored.includes(name))
  const problems = []

  for (const [group, { tokens }] of Object.entries(config.backgrounds)) {
    for (const name of tokens) {
      if (ignored.includes(name)) problems.push(`El grupo de fondos "${group}" nombra ${name}, que está en "ignore"`)
      else if (!colours.includes(name)) problems.push(`El grupo de fondos "${group}" nombra ${name}, que no existe`)
    }
  }

  const pairs = []
  const covered = new Set(Object.values(config.backgrounds).flatMap((group) => group.tokens))
  for (const rule of config.rules) {
    const kind = config.kinds[rule.kind]
    const backgrounds = config.backgrounds[rule.background]
    if (!kind) problems.push(`La regla ${rule.id} usa el tipo "${rule.kind}", que no existe`)
    if (!backgrounds) problems.push(`La regla ${rule.id} usa el grupo de fondos "${rule.background}", que no existe`)
    if (!kind || !backgrounds) continue

    const include = patternToRegExp(rule.foreground)
    const exclude = (rule.except ?? []).map(patternToRegExp)
    const excluded = colours.filter((name) => include.test(name) && exclude.some((re) => re.test(name)))
    const foregrounds = colours.filter((name) => include.test(name) && !excluded.includes(name))
    if (foregrounds.length === 0) problems.push(`La regla ${rule.id} no encuentra ningún color con "${rule.foreground}"`)
    excluded.forEach((name) => covered.add(name))

    for (const foreground of foregrounds) {
      covered.add(foreground)
      for (const background of backgrounds.tokens) {
        const modes = Object.fromEntries(
          Object.keys(MODES).map((mode) => {
            const fg = colourIn(tree, foreground, mode)
            const bg = colourIn(tree, background, mode)
            const ratio = contrast(fg.value, bg.value)
            return [mode, { fg: fg.primitive, bg: bg.primitive, ratio, passes: ratio >= kind.min }]
          }),
        )
        pairs.push({ rule: rule.id, kind: rule.kind, min: kind.min, foreground, background, modes })
      }
    }
  }

  const orphans = colours.filter((name) => !covered.has(name))
  for (const name of orphans) {
    problems.push(`${name} no está en ninguna regla ni en ningún grupo de fondos. Si es un fondo, añadilo a su grupo; si es un color, hace falta una regla que lo mida`)
  }
  return { pairs, problems }
}

// ---------------------------------------------------------------------------
// docs/contraste.md
// ---------------------------------------------------------------------------

const number = (ratio) => (Math.floor(ratio * 100) / 100).toFixed(2).replace('.', ',')
const minimum = (min) => String(min).replace('.', ',')
const cell = ({ ratio, passes, fg, bg }) => `${passes ? '✅' : '❌'} ${number(ratio)} <sub>${fg} / ${bg}</sub>`
const fails = (pair) => Object.values(pair.modes).some((mode) => !mode.passes)

function renderDocs(config, pairs) {
  const failing = pairs.filter(fails)
  const lines = [
    '# Contraste',
    '',
    `<!-- Generado por scripts/contrast.mjs desde ${RULES} y ${TOKENS}. No se edita a mano: se cambian las reglas o los tokens y se corre npm run contrast. -->`,
    '',
    `Cada pareja de color y fondo que piden las reglas de [\`${RULES}\`](../${RULES}), medida en modo claro y en modo oscuro. Una pareja pasa si llega al mínimo en los dos modos.`,
    '',
    'Debajo de cada número, los dos primitivos que se compararon: color / fondo. Los números se cortan, no se redondean: un 4,499 se escribe 4,49 y no pasa.',
    '',
    ...(config.ignore?.tokens?.length
      ? [`Quedan fuera de todas las reglas: ${config.ignore.tokens.map((p) => `\`${p}\``).join(', ')}. ${config.ignore.$description}`, '']
      : []),
    '## Resumen',
    '',
    '| Regla | Tipo | Mínimo | Parejas | Pasan | No pasan |',
    '|---|---|---|---|---|---|',
  ]
  for (const rule of config.rules) {
    const own = pairs.filter((pair) => pair.rule === rule.id)
    const bad = own.filter(fails).length
    lines.push(`| [\`${rule.id}\`](#${rule.id}) | ${rule.kind} | ${minimum(config.kinds[rule.kind].min)} : 1 | ${own.length} | ${own.length - bad} | ${bad} |`)
  }
  lines.push(`| **Total** | | | **${pairs.length}** | **${pairs.length - failing.length}** | **${failing.length}** |`, '')

  if (failing.length) {
    lines.push('## Las que no pasan', '', '| Regla | Color | Fondo | Mínimo | Claro | Oscuro |', '|---|---|---|---|---|---|')
    for (const pair of failing) {
      lines.push(`| \`${pair.rule}\` | \`${pair.foreground}\` | \`${pair.background}\` | ${minimum(pair.min)} | ${cell(pair.modes.light)} | ${cell(pair.modes.dark)} |`)
    }
    lines.push('')
  }

  lines.push('## Todas las parejas, por regla', '')
  for (const rule of config.rules) {
    lines.push(
      `### ${rule.id}`,
      '',
      rule.$description,
      '',
      `Mínimo ${minimum(config.kinds[rule.kind].min)} : 1. Colores: \`${rule.foreground}\`${rule.except?.length ? `, menos ${rule.except.map((p) => `\`${p}\``).join(' y ')}` : ''}. Fondos: grupo \`${rule.background}\`.`,
      '',
      '| Color | Fondo | Claro | Oscuro |',
      '|---|---|---|---|',
    )
    for (const pair of pairs.filter((p) => p.rule === rule.id)) {
      lines.push(`| \`${pair.foreground}\` | \`${pair.background}\` | ${cell(pair.modes.light)} | ${cell(pair.modes.dark)} |`)
    }
    lines.push('')
  }
  return lines.join('\n')
}

// ---------------------------------------------------------------------------

async function main() {
  const check = process.argv.includes('--check')
  const tree = JSON.parse(await readFile(path.join(ROOT, TOKENS), 'utf8'))
  const config = JSON.parse(await readFile(path.join(ROOT, RULES), 'utf8'))

  const { pairs, problems } = buildPairs(tree, config)
  if (problems.length) {
    console.error(`${RULES} tiene problemas:\n${problems.map((p) => `  - ${p}`).join('\n')}`)
    process.exit(1)
  }

  const docs = renderDocs(config, pairs)
  const target = path.join(ROOT, OUTPUT)
  if (check) {
    const current = await readFile(target, 'utf8').catch(() => '')
    if (current !== docs) {
      console.error(`${OUTPUT} no está al día con ${RULES} y ${TOKENS}. Corré npm run contrast.`)
      process.exit(1)
    }
  } else {
    await writeFile(target, docs)
  }

  const failing = pairs.filter(fails)
  console.log(`${pairs.length} parejas medidas en los dos modos. Pasan ${pairs.length - failing.length}, no pasan ${failing.length}.`)
  for (const pair of failing) {
    const where = Object.entries(pair.modes)
      .filter(([, mode]) => !mode.passes)
      .map(([mode, { ratio }]) => `${MODES[mode].toLowerCase()} ${number(ratio)}`)
      .join(', ')
    console.log(`  ✗ ${pair.foreground} sobre ${pair.background}: ${where} (mínimo ${minimum(pair.min)})`)
  }
  if (failing.length) process.exit(1)
}

await main()
