import type { ComponentType } from 'react'
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconFileText,
  IconInfoCircle,
  IconStar,
  type IconProps,
} from '@tabler/icons-react'
import { NameLabel, Section, ValueLabel } from '../primitivos/Muestras'
import {
  aliasPath,
  isAlias,
  isNumber,
  isShadow,
  resolve,
  resolvedColorToCss,
  resolvedDimensionToCss,
  shadowToCss,
  tokenAt,
  tokens,
  tokensIn,
  type TokenEntry,
  type TokenValue,
} from '../primitivos/tokens'
import { classOf } from './tailwindClasses'

/**
 * The samples of the Fundamentos/Semánticos page. Each semantic token is shown
 * the way it is meant to be used, with its name and the primitive it points
 * to. Every value is read from tokens/tokens.json and resolved through its
 * alias; nothing here defines a design value of its own.
 *
 * The visible copy stays in Spanish: it is product content, not code.
 */

const semantic = tokens.semantic
const color = semantic.color

/** The Tailwind class of a token, as docs/tokens.md lists it. */
export function ClassLabel({ token }: { token: string }) {
  return (
    <code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, color: 'var(--farito-semantic-color-text-brand)' }}>{classOf(token)}</code>
  )
}

/** The primitive an alias points to, ready to show: "→ color.neutral.900" */
function Target({ value }: { value: TokenValue }) {
  return <ValueLabel>→ {isAlias(value) ? aliasPath(value) : 'valor propio'}</ValueLabel>
}

/** The dark-mode value of a colour: a small swatch and the primitive it points to. */
function DarkTarget({ value }: { value: TokenValue }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <span style={{ width: 10, height: 10, borderRadius: 2, background: resolvedColorToCss(value), border: '1px solid rgba(0,0,0,.15)' }} />
      <ValueLabel>oscuro → {isAlias(value) ? aliasPath(value) : 'valor propio'}</ValueLabel>
    </div>
  )
}

function TokenCaption({ entry, extra }: { entry: TokenEntry; extra?: string }) {
  return (
    <div style={{ marginTop: 6, lineHeight: 1.35 }}>
      <div><NameLabel>{entry.name}</NameLabel></div>
      <div><ClassLabel token={entry.name} /></div>
      <div><Target value={entry.value} />{extra && <ValueLabel> · {extra}</ValueLabel>}</div>
      {entry.dark !== undefined && <DarkTarget value={entry.dark} />}
    </div>
  )
}

const ROLE_ICONS: Record<string, ComponentType<IconProps>> = {
  neutral: IconFileText,
  brand: IconStar,
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  error: IconAlertCircle,
}

/** "text.brand.inverted" -> "brand" */
const roleOf = (name: string) => name.split('.')[1]

/**
 * Which text goes on a background. It follows the rule the token descriptions
 * state: a filled background takes its role's inverted text, a subtle one takes
 * the role's text, and the neutral surfaces take neutral text.
 */
function textOn(background: string): string {
  const [, role, variant] = background.split('.')
  if (role === 'neutral') {
    if (variant === 'inverted') return 'text.neutral.inverted'
    if (variant === 'disabled') return 'text.neutral.disabled'
    return 'text.neutral'
  }
  return variant === 'subtle' ? `text.${role}` : `text.${role}.inverted`
}

/** And the reverse: which background a text or icon is shown on. */
function backgroundUnder(name: string): string {
  const [, role, variant] = name.split('.')
  if (variant === 'inverted') return role === 'neutral' ? 'background.neutral.inverted' : `background.${role}`
  if (variant === 'disabled') return 'background.neutral.disabled'
  return 'background.neutral'
}

const paint = (path: string) => resolvedColorToCss(tokenAt(`semantic.color.${path}`).value)

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '20px 16px' } as const

export function BackgroundColorSamples() {
  return (
    <Section title="Color · Fondos" note="Cada fondo, con el texto que le corresponde encima.">
      <div style={grid}>
        {tokensIn(color.background, 'background').map((entry) => (
          <div key={entry.name}>
            <div style={{
              height: 72, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: resolvedColorToCss(entry.value), border: '1px solid rgba(0,0,0,.08)',
              color: paint(textOn(entry.name)), fontSize: 15, fontWeight: 500,
            }}>
              Texto de ejemplo
            </div>
            <TokenCaption entry={{ ...entry, name: `color.${entry.name}` }} />
          </div>
        ))}
      </div>
    </Section>
  )
}

export function TextColorSamples() {
  return (
    <Section title="Color · Textos" note="Cada texto, sobre el fondo en el que se usa.">
      <div style={grid}>
        {tokensIn(color.text, 'text').map((entry) => (
          <div key={entry.name}>
            <div style={{
              height: 72, borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 14px',
              background: paint(backgroundUnder(entry.name)), border: '1px solid rgba(0,0,0,.08)',
              color: resolvedColorToCss(entry.value), fontSize: 15, fontWeight: 500,
            }}>
              Tu próximo control es el 14 de marzo
            </div>
            <TokenCaption entry={{ ...entry, name: `color.${entry.name}` }} />
          </div>
        ))}
      </div>
    </Section>
  )
}

export function IconColorSamples() {
  return (
    <Section title="Color · Iconos" note="Cada icono, sobre el fondo en el que se usa.">
      <div style={grid}>
        {tokensIn(color.icon, 'icon').map((entry) => {
          const Icon = ROLE_ICONS[roleOf(entry.name)]
          return (
            <div key={entry.name}>
              <div style={{
                height: 72, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: paint(backgroundUnder(entry.name)), border: '1px solid rgba(0,0,0,.08)',
              }}>
                <Icon size={28} stroke={2} color={resolvedColorToCss(entry.value)} aria-hidden="true" />
              </div>
              <TokenCaption entry={{ ...entry, name: `color.${entry.name}` }} />
            </div>
          )
        })}
      </div>
    </Section>
  )
}

export function BorderColorSamples() {
  const width = resolvedDimensionToCss(semantic['border-width'].default.$value)
  const focusWidth = resolvedDimensionToCss(semantic['border-width'].focus.$value)
  return (
    <Section title="Color · Bordes" note="Cada borde, sobre el fondo base. El de foco se dibuja como contorno, que es como se usa.">
      <div style={grid}>
        {tokensIn(color.border, 'border').map((entry) => {
          const isFocus = entry.name === 'border.focus'
          const line = resolvedColorToCss(entry.value)
          return (
            <div key={entry.name}>
              <div style={{
                height: 72, borderRadius: 8, background: paint('background.neutral'),
                ...(isFocus
                  ? { border: `${width} solid ${paint('border.neutral.strong')}`, outline: `${focusWidth} solid ${line}`, outlineOffset: 2 }
                  : { border: `${width} solid ${line}` }),
              }} />
              <TokenCaption entry={{ ...entry, name: `color.${entry.name}` }} />
            </div>
          )
        })}
      </div>
    </Section>
  )
}

export function TypographySamples() {
  const styles = Object.entries(semantic.typography).filter(([key]) => !key.startsWith('$'))
  return (
    <Section title="Tipografía" note={semantic.typography.$description}>
      {styles.map(([style, group]) => {
        const size = tokenAt(`semantic.typography.${style}.font-size`)
        const lineHeight = tokenAt(`semantic.typography.${style}.line-height`)
        const weight = tokenAt(`semantic.typography.${style}.font-weight`)
        const weightValue = resolvedWeight(weight.value)
        return (
          <div key={style} style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24, padding: '16px 0', borderTop: '1px solid var(--farito-semantic-color-border-neutral)' }}>
            <div>
              <NameLabel>typography.{style}</NameLabel>
              <div><ClassLabel token={`typography.${style}.font-size`} /> <ValueLabel>· tamaño, interlineado y peso</ValueLabel></div>
              <div style={{ fontSize: 12, color: 'var(--farito-semantic-color-text-neutral-subtle)', marginTop: 4 }}>{typeof group === 'object' && group !== null && '$description' in group ? String(group.$description) : ''}</div>
              <div style={{ marginTop: 8, lineHeight: 1.5 }}>
                <div><ValueLabel>font-size → {aliasPath(String(size.value))}</ValueLabel></div>
                <div><ValueLabel>line-height → {aliasPath(String(lineHeight.value))} · </ValueLabel><ClassLabel token={`typography.${style}.line-height`} /></div>
                <div><ValueLabel>font-weight → {aliasPath(String(weight.value))} · </ValueLabel><ClassLabel token={`typography.${style}.font-weight`} /></div>
              </div>
            </div>
            <div style={{
              fontSize: resolvedDimensionToCss(size.value),
              lineHeight: resolvedDimensionToCss(lineHeight.value),
              fontWeight: weightValue,
            }}>
              Tu próximo control es el 14 de marzo, con la Dra. Beltrán
            </div>
          </div>
        )
      })}
    </Section>
  )
}

/** Follows a font weight alias to its number. */
function resolvedWeight(value: TokenValue): number {
  const weight = resolve(value)
  if (!isNumber(weight)) throw new Error(`${String(value)} is not a font weight`)
  return weight
}

export function SpaceSamples() {
  const bar = paint('background.brand')
  return (
    <Section title="Espaciado" note={semantic.space.$description}>
      {tokensIn(semantic.space, 'space').map((entry) => (
        <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8 }}>
          <div style={{ width: 230 }}>
            <NameLabel>{entry.name}</NameLabel> <Target value={entry.value} />
          </div>
          <div style={{ width: 120 }}><ClassLabel token={entry.name} /></div>
          <div style={{ width: 64 }}><ValueLabel>{resolvedDimensionToCss(entry.value)}</ValueLabel></div>
          <div style={{ height: 16, borderRadius: 2, background: bar, width: resolvedDimensionToCss(entry.value) }} />
        </div>
      ))}
    </Section>
  )
}

export function SizeSamples() {
  return (
    <Section title="Tamaños" note={semantic.size.$description}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '20px 24px' }}>
        {tokensIn(semantic.size, 'size').map((entry) => (
          <div key={entry.name} style={{ minWidth: 110 }}>
            <div style={{ height: 52, display: 'flex', alignItems: 'flex-end' }}>
              <div style={{
                width: resolvedDimensionToCss(entry.value), height: resolvedDimensionToCss(entry.value),
                borderRadius: 2, background: paint('background.brand.subtle'), border: `1px solid ${paint('border.brand')}`,
              }} />
            </div>
            <TokenCaption entry={entry} extra={resolvedDimensionToCss(entry.value)} />
          </div>
        ))}
      </div>
    </Section>
  )
}

export function RadiusSamples() {
  return (
    <Section title="Radios" note={semantic.radius.$description}>
      <div style={grid}>
        {tokensIn(semantic.radius, 'radius').map((entry) => (
          <div key={entry.name}>
            <div style={{
              width: 88, height: 72, borderRadius: resolvedDimensionToCss(entry.value),
              background: paint('background.brand.subtle'), border: `2px solid ${paint('border.brand')}`,
            }} />
            <TokenCaption entry={entry} extra={resolvedDimensionToCss(entry.value)} />
          </div>
        ))}
      </div>
    </Section>
  )
}

export function BorderWidthSamples() {
  return (
    <Section title="Grosores de borde" note={semantic['border-width'].$description}>
      <div style={grid}>
        {tokensIn(semantic['border-width'], 'border-width').map((entry) => (
          <div key={entry.name}>
            <div style={{
              width: 88, height: 72, borderRadius: 8, background: paint('background.neutral'),
              border: `${resolvedDimensionToCss(entry.value)} solid ${paint('border.neutral.strong')}`,
            }} />
            <TokenCaption entry={entry} extra={resolvedDimensionToCss(entry.value)} />
          </div>
        ))}
      </div>
    </Section>
  )
}

export function ElevationSamples() {
  return (
    <Section title="Elevación" note={semantic.elevation.$description}>
      <div style={{ ...grid, padding: '8px 4px 16px', background: paint('background.neutral.subtle'), borderRadius: 12 }}>
        {tokensIn(semantic.elevation, 'elevation').map((entry) => {
          if (!isShadow(entry.value)) throw new Error(`${entry.name} is not a shadow`)
          const { offsetY, blur, color: shadowColor } = entry.value
          return (
            <div key={entry.name} style={{ padding: 12 }}>
              <div style={{
                height: 88, borderRadius: 12, background: paint('background.neutral'),
                boxShadow: shadowToCss(entry.value),
              }} />
              <div style={{ marginTop: 10, lineHeight: 1.35 }}>
                <div><NameLabel>{entry.name}</NameLabel></div>
                <div><ClassLabel token={entry.name} /></div>
                <div><ValueLabel>offsetY → {aliasPath(offsetY)}</ValueLabel></div>
                <div><ValueLabel>blur → {aliasPath(blur)}</ValueLabel></div>
                <div><ValueLabel>color → {aliasPath(shadowColor)}</ValueLabel></div>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
