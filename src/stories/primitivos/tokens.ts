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

/** DTCG colour: a colour space plus its components, and an optional alpha. */
export interface ColorValue {
  colorSpace: string
  components: number[]
  alpha?: number
}

/** DTCG dimension: a number plus its unit (px or rem). */
export interface DimensionValue {
  value: number
  unit: string
}

/** Every shape a token value takes in tokens/tokens.json. */
export type TokenValue = ColorValue | DimensionValue | number | string | string[]

interface Token {
  $value: TokenValue
  $description?: string
}

function isToken(node: unknown): node is Token {
  return typeof node === 'object' && node !== null && '$value' in node
}

function isPlainObject(value: TokenValue): value is ColorValue | DimensionValue {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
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
