import tokens from '../../../tokens/tokens.json'

/**
 * Bridge between tokens/tokens.json and the Storybook pages.
 *
 * The JSON is the single source of truth (ADR-001, principle 1). This file
 * holds no values of its own: it only reads the tokens and turns DTCG values
 * into something CSS understands. Any page that shows tokens imports from
 * here instead of re-implementing the conversion.
 */
export { tokens }

/**
 * DTCG colour: a colour space plus its components, and an optional alpha.
 * A component can be the keyword 'none': greys have no hue, so Tailwind writes
 * their hue as none and the token keeps it as is.
 */
export interface ColorValue {
  colorSpace: string
  components: Array<number | string>
  alpha?: number
}

/** DTCG shadow: each piece is an alias to a primitive token. */
export interface ShadowValue {
  color: string
  offsetX: string
  offsetY: string
  blur: string
  spread: string
}

/** DTCG dimension: a number plus its unit (px or rem). */
export interface DimensionValue {
  value: number
  unit: string
}

/** Every shape a token value takes in tokens/tokens.json. */
export type TokenValue = ColorValue | DimensionValue | ShadowValue | number | string | string[]

interface Token {
  $value: TokenValue
  $description?: string
  /** The dark-mode value of a semantic colour (tokens/README.md). */
  $extensions?: { mode?: { dark?: TokenValue } }
}

function isToken(node: unknown): node is Token {
  return typeof node === 'object' && node !== null && '$value' in node
}

function isPlainObject(value: TokenValue): value is ColorValue | DimensionValue | ShadowValue {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isAlias(value: TokenValue): value is string {
  return typeof value === 'string' && /^\{[^{}]+\}$/.test(value)
}

export function isShadow(value: TokenValue): value is ShadowValue {
  return isPlainObject(value) && 'offsetX' in value
}

export function isColor(value: TokenValue): value is ColorValue {
  return isPlainObject(value) && 'colorSpace' in value
}

export function isDimension(value: TokenValue): value is DimensionValue {
  return isPlainObject(value) && 'unit' in value
}

export function isNumber(value: TokenValue): value is number {
  return typeof value === 'number'
}

export function isFontStack(value: TokenValue): value is string[] {
  return Array.isArray(value)
}

/**
 * { colorSpace: 'oklch', components: [L, C, H], alpha? } -> "oklch(L C H / alpha)"
 * Any other colour space                                  -> "color(space a b c / alpha)"
 */
export function colorToCss(color: ColorValue): string {
  const [a, b, c] = color.components
  const alpha = color.alpha !== undefined && color.alpha !== 1 ? ` / ${color.alpha}` : ''
  return color.colorSpace === 'oklch'
    ? `oklch(${a} ${b} ${c}${alpha})`
    : `color(${color.colorSpace} ${a} ${b} ${c}${alpha})`
}

/** { value: 0.25, unit: 'rem' } -> "0.25rem" */
export function dimensionToCss(dimension: DimensionValue): string {
  return `${dimension.value}${dimension.unit}`
}

/**
 * The tokens of a group, in file order, skipping the group's own $type and
 * $description.
 *
 * The guard says which kind of value the group must hold. If a token does not
 * match, this throws instead of quietly leaving it out: a token that silently
 * disappears from the page is worse than a page that fails loudly.
 */
export function stepsOf<T extends TokenValue>(
  group: object,
  guard: (value: TokenValue) => value is T,
): Array<{ name: string; value: T }> {
  return Object.entries(group).flatMap(([name, node]) => {
    if (name.startsWith('$') || !isToken(node)) return []
    const value = node.$value
    if (!guard(value)) {
      throw new Error(`Token "${name}" does not have the value type this group expects`)
    }
    return [{ name, value }]
  })
}

/** "{color.neutral.900}" -> "color.neutral.900" */
export function aliasPath(alias: string): string {
  return alias.slice(1, -1)
}

/**
 * Follows an alias to the token it names and returns that token's value. If the
 * target is itself an alias, keeps following, so the result is always a real
 * value. Throws on a path that does not exist or on a loop, instead of
 * painting nothing.
 */
export function resolve(value: TokenValue, seen: string[] = []): TokenValue {
  if (!isAlias(value)) return value
  const path = aliasPath(value)
  if (seen.includes(path)) throw new Error(`Alias loop: ${[...seen, path].join(' -> ')}`)
  let node: unknown = tokens
  for (const part of path.split('.')) {
    node = typeof node === 'object' && node !== null ? (node as Record<string, unknown>)[part] : undefined
  }
  if (!isToken(node)) throw new Error(`Alias ${value} does not point to a token`)
  return resolve(node.$value, [...seen, path])
}

/** Resolves an alias that must end in a colour, and returns it as CSS. */
export function resolvedColorToCss(value: TokenValue): string {
  const color = resolve(value)
  if (!isColor(color)) throw new Error(`${String(value)} is not a colour`)
  return colorToCss(color)
}

/** Resolves an alias that must end in a dimension, and returns it as CSS. */
export function resolvedDimensionToCss(value: TokenValue): string {
  const dimension = resolve(value)
  if (!isDimension(dimension)) throw new Error(`${String(value)} is not a dimension`)
  return dimensionToCss(dimension)
}

/** A DTCG shadow, with every piece resolved -> "x y blur spread color" */
export function shadowToCss(shadow: ShadowValue): string {
  return [shadow.offsetX, shadow.offsetY, shadow.blur, shadow.spread]
    .map(resolvedDimensionToCss)
    .concat(resolvedColorToCss(shadow.color))
    .join(' ')
}

/** One token found while walking a group, with its full dotted name. */
export interface TokenEntry {
  name: string
  value: TokenValue
  description: string
  /** Its dark-mode value, if it has one. */
  dark?: TokenValue
}

/**
 * Every token inside a group, at any depth, in file order. A group's "$root"
 * is the group's own token, so it takes the group's name: walking
 * background.brand gives "background.brand" for $root and
 * "background.brand.hover" for its variant.
 */
export function tokensIn(group: object, prefix: string): TokenEntry[] {
  return Object.entries(group).flatMap(([key, node]): TokenEntry[] => {
    if (key.startsWith('$') && key !== '$root') return []
    const name = key === '$root' ? prefix : `${prefix}.${key}`
    if (isToken(node)) return [{ name, value: node.$value, description: node.$description ?? '', dark: node.$extensions?.mode?.dark }]
    return typeof node === 'object' && node !== null ? tokensIn(node, name) : []
  })
}

/**
 * The token at a dotted path, such as "semantic.color.text.brand". If the path
 * names a group with a "$root", returns that root token.
 */
export function tokenAt(path: string): TokenEntry {
  let node: unknown = tokens
  for (const part of path.split('.')) {
    node = typeof node === 'object' && node !== null ? (node as Record<string, unknown>)[part] : undefined
  }
  if (!isToken(node) && typeof node === 'object' && node !== null && '$root' in node) {
    node = (node as Record<string, unknown>).$root
  }
  if (!isToken(node)) throw new Error(`No token at ${path}`)
  return { name: path, value: node.$value, description: node.$description ?? '', dark: node.$extensions?.mode?.dark }
}
