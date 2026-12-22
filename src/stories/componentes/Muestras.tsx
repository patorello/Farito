import { IconCircleCheck } from '@tabler/icons-react'
import { NameLabel, Section, ValueLabel } from '../primitivos/Muestras'
import {
  aliasPath,
  isAlias,
  isNumber,
  resolve,
  resolvedColorToCss,
  resolvedDimensionToCss,
  tokenAt,
  tokens,
  tokensIn,
  type TokenEntry,
  type TokenValue,
} from '../primitivos/tokens'
import { ClassLabel } from '../semanticos/Muestras'

/**
 * The component-token section of the Fundamentos/Semánticos page. Each token of
 * the component layer is shown with a small sample of what it paints and the
 * semantic token it points to. Every value is read from tokens/tokens.json and
 * resolved through its aliases; nothing here defines a design value of its own.
 *
 * The visible copy stays in Spanish: it is product content, not code.
 */

const component = tokens.component

/** The components of the layer, in file order: ['button', 'input', …] */
const COMPONENTS = Object.keys(component).filter((key) => !key.startsWith('$')) as Array<
  Exclude<keyof typeof component, `$${string}`>
>

/**
 * "{semantic.color.background.brand.$root}" -> "color.background.brand"
 * The semantic token as the team names it: without the layer prefix and
 * without $root, which is only how DTCG stores a token that has variants.
 */
function semanticName(value: TokenValue): string {
  if (!isAlias(value)) throw new Error(`Component token ${String(value)} is not an alias`)
  const path = aliasPath(value)
  if (!path.startsWith('semantic.')) throw new Error(`Component token points outside the semantic layer: ${path}`)
  return path.replace(/^semantic\./, '').replace(/\.\$root$/, '')
}

const paint = (path: string) => resolvedColorToCss(tokenAt(`semantic.color.${path}`).value)
const size = (path: string) => resolvedDimensionToCss(tokenAt(`semantic.${path}`).value)

/**
 * The background a text or icon colour is shown on, following the rule of the
 * semantic layer: inverted goes on its role's fill, disabled on the disabled
 * surface, and everything else on the base surface.
 */
function stageFor(target: string): string {
  const [, , role, variant] = target.split('.')
  if (variant === 'inverted') return paint(role === 'neutral' ? 'background.neutral.inverted' : `background.${role}`)
  if (variant === 'disabled') return paint('background.neutral.disabled')
  return paint('background.neutral')
}

const box = {
  width: 56, height: 40, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
  border: '1px solid rgba(0,0,0,.08)',
} as const

/** A small drawing of what the token paints, chosen by the semantic token it points to. */
function Preview({ entry, target }: { entry: TokenEntry; target: string }) {
  const value = entry.value
  if (target.startsWith('color.background.')) {
    return <div style={{ ...box, background: resolvedColorToCss(value) }} />
  }
  if (target.startsWith('color.text.')) {
    return (
      <div style={{ ...box, background: stageFor(target), color: resolvedColorToCss(value), fontSize: 15, fontWeight: 600 }}>
        Aa
      </div>
    )
  }
  if (target.startsWith('color.icon.')) {
    return (
      <div style={{ ...box, background: stageFor(target) }}>
        <IconCircleCheck size={20} stroke={2} color={resolvedColorToCss(value)} aria-hidden="true" />
      </div>
    )
  }
  if (target === 'color.border.focus') {
    return (
      <div style={{
        ...box, background: paint('background.neutral'), border: `${size('border-width.default')} solid ${paint('border.neutral.strong')}`,
        outline: `${size('border-width.focus')} solid ${resolvedColorToCss(value)}`, outlineOffset: size('space.2xs'),
      }} />
    )
  }
  if (target.startsWith('color.border.')) {
    return <div style={{ ...box, background: paint('background.neutral'), border: `${size('border-width.default')} solid ${resolvedColorToCss(value)}` }} />
  }
  if (target.startsWith('space.')) {
    return <div style={{ height: 12, borderRadius: 2, background: paint('background.brand'), width: resolvedDimensionToCss(value) }} />
  }
  if (target.startsWith('size.')) {
    const side = resolvedDimensionToCss(value)
    return <div style={{ width: side, height: side, borderRadius: 2, background: paint('background.brand.subtle'), border: `1px solid ${paint('border.brand')}` }} />
  }
  if (target.startsWith('radius.')) {
    return (
      <div style={{
        ...box, borderRadius: resolvedDimensionToCss(value),
        background: paint('background.brand.subtle'), border: `2px solid ${paint('border.brand')}`,
      }} />
    )
  }
  if (target.startsWith('border-width.')) {
    return <div style={{ ...box, background: paint('background.neutral'), border: `${resolvedDimensionToCss(value)} solid ${paint('border.neutral.strong')}` }} />
  }
  if (target.endsWith('.font-size')) {
    return <span style={{ fontSize: resolvedDimensionToCss(value), lineHeight: 1 }}>Aa</span>
  }
  if (target.endsWith('.line-height')) {
    return (
      <div style={{
        width: 56, height: resolvedDimensionToCss(value), display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: paint('background.brand.subtle'), fontSize: 12,
      }}>
        Aa
      </div>
    )
  }
  if (target.endsWith('.font-weight')) {
    const weight = resolve(value)
    if (!isNumber(weight)) throw new Error(`${entry.name} is not a font weight`)
    return <span style={{ fontSize: 18, fontWeight: weight }}>Aa</span>
  }
  throw new Error(`No preview for ${entry.name} -> ${target}`)
}

function Row({ entry }: { entry: TokenEntry }) {
  const target = semanticName(entry.value)
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '72px minmax(0, 1fr) 290px', gap: 16, alignItems: 'center',
      padding: '10px 0', borderTop: '1px solid var(--farito-semantic-color-border-neutral)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', minHeight: 40 }}>
        <Preview entry={entry} target={target} />
      </div>
      <div>
        <div><NameLabel>{entry.name}</NameLabel> <ClassLabel token={entry.name} /></div>
        <div style={{ fontSize: 13, color: 'var(--farito-semantic-color-text-neutral-subtle)', marginTop: 2, lineHeight: 1.4 }}>{entry.description}</div>
      </div>
      <div style={{ whiteSpace: 'nowrap' }}><ValueLabel>→ </ValueLabel><NameLabel>{target}</NameLabel></div>
    </div>
  )
}

/** "button" -> "Button", the component's name in src/components. */
const componentName = (key: string) => key.charAt(0).toUpperCase() + key.slice(1)

function ComponentBlock({ name }: { name: (typeof COMPONENTS)[number] }) {
  const group = component[name]
  const entries = tokensIn(group, name)
  return (
    <div style={{ marginBottom: 40 }}>
      <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px' }}>
        {componentName(name)} <ValueLabel>· {entries.length} tokens</ValueLabel>
      </h3>
      <p style={{ fontSize: 14, color: 'var(--farito-semantic-color-text-neutral-subtle)', margin: '0 0 12px' }}>{group.$description}</p>
      {entries.map((entry) => <Row key={entry.name} entry={entry} />)}
    </div>
  )
}

export function ComponentTokenSamples() {
  return (
    <Section title="Tokens de componente" note={component.$description}>
      {COMPONENTS.map((key) => (
        <ComponentBlock key={key} name={key} />
      ))}
    </Section>
  )
}
