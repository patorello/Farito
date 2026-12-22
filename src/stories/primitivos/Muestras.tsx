import type { ReactNode } from 'react'
import { Unstyled } from '@storybook/addon-docs/blocks'
import {
  colorToCss,
  dimensionToCss,
  isColor,
  isDimension,
  isFontStack,
  isNumber,
  stepsOf,
  tokens,
} from './tokens'

/**
 * The samples that draw each primitive group on the Fundamentos/Primitivos
 * pages. Every value comes from tokens/tokens.json through ./tokens; nothing
 * here defines a design value of its own.
 *
 * The styles are inline on purpose: this page documents the tokens, so it must
 * not depend on the Tailwind classes the tokens are meant to replace.
 *
 * The visible copy stays in Spanish: it is product content, not code.
 */

const COLOR_FAMILIES = ['brand', 'blue', 'red', 'orange', 'green', 'neutral'] as const
const SHADOW_PIECES = ['offset', 'blur'] as const

export function NameLabel({ children }: { children: ReactNode }) {
  return (
    <code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, color: 'var(--farito-semantic-color-text-neutral-subtle)' }}>{children}</code>
  )
}

export function ValueLabel({ children }: { children: ReactNode }) {
  return (
    <code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, color: 'var(--farito-semantic-color-text-neutral-subtle)' }}>{children}</code>
  )
}

/** Props every sample group accepts. */
interface SamplesProps {
  /**
   * Show the group's own heading. Turn it off on a page that holds a single
   * group: the page title already names it, and repeating it adds nothing.
   */
  heading?: boolean
}

export function Section({ title, note, heading = true, children }: {
  title: string
  note?: string
  heading?: boolean
  children: ReactNode
}) {
  return (
    <section style={heading ? { marginBottom: 48, paddingTop: 24, borderTop: '1px solid var(--farito-semantic-color-border-neutral)' } : { marginBottom: 48 }}>
      {heading && <h2 style={{ fontSize: 20, fontWeight: 600, margin: 0 }}>{title}</h2>}
      {note && <p style={{ fontSize: 14, color: 'var(--farito-semantic-color-text-neutral-subtle)', margin: '4px 0 20px' }}>{note}</p>}
      {children}
    </section>
  )
}

/**
 * Wraps a whole page of samples. Unstyled keeps Storybook's documentation
 * styles off the samples, so they show the token and nothing else.
 */
export function SamplesPage({ children }: { children: ReactNode }) {
  return (
    <Unstyled>
      <div style={{ fontFamily: 'system-ui, sans-serif', color: 'var(--farito-semantic-color-text-neutral)' }}>{children}</div>
    </Unstyled>
  )
}

export function ColorSamples({ heading = true }: SamplesProps) {
  return (
    <Section heading={heading} title="Color" note={tokens.color.$description}>
      {COLOR_FAMILIES.map((family) => (
        <div key={family} style={{ marginBottom: 20 }}>
          <div style={{ marginBottom: 6 }}><NameLabel>color.{family}</NameLabel></div>
          <div style={{ display: 'flex', gap: 4 }}>
            {stepsOf(tokens.color[family], isColor).map(({ name, value }) => (
              <div key={name} style={{ flex: 1, minWidth: 0 }}>
                <div
                  title={colorToCss(value)}
                  style={{
                    height: 56, borderRadius: 4, background: colorToCss(value),
                    border: '1px solid rgba(0,0,0,.06)',
                  }}
                />
                <div style={{ marginTop: 4, textAlign: 'center' }}>
                  <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11 }}>{name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ marginBottom: 20 }}>
        <div style={{ marginBottom: 6 }}><NameLabel>color.white</NameLabel></div>
        <div style={{ display: 'flex', gap: 4 }}>
          <div style={{ flex: '0 0 calc((100% - 40px) / 11)', minWidth: 0 }}>
            <div
              title={colorToCss(tokens.color.white.$value)}
              style={{
                height: 56, borderRadius: 4, background: colorToCss(tokens.color.white.$value),
                border: '1px solid rgba(0,0,0,.06)',
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: 'var(--farito-semantic-color-text-neutral-subtle)', marginTop: 16 }}>
        <p>
          La escala de marca comparte un único tono en todos sus escalones. La de Tailwind
          no: su tono se desvía según el escalón. El <strong>600</strong> de las dos coincide,
          porque es el color de marca.
        </p>
      </div>
      <details style={{ marginTop: 12, fontSize: 13 }}>
        <summary style={{ cursor: 'pointer', color: 'var(--farito-semantic-color-text-neutral-subtle)' }}>Ver los valores</summary>
        <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '4px 16px' }}>
          {COLOR_FAMILIES.flatMap((family) =>
            stepsOf(tokens.color[family], isColor).map(({ name, value }) => (
              <div key={family + name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 14, height: 14, borderRadius: 3, background: colorToCss(value), border: '1px solid rgba(0,0,0,.08)', flexShrink: 0 }} />
                <NameLabel>{family}.{name}</NameLabel>
                <ValueLabel>{colorToCss(value)}</ValueLabel>
              </div>
            )),
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 14, height: 14, borderRadius: 3, background: colorToCss(tokens.color.white.$value), border: '1px solid rgba(0,0,0,.08)', flexShrink: 0 }} />
            <NameLabel>white</NameLabel>
            <ValueLabel>{colorToCss(tokens.color.white.$value)}</ValueLabel>
          </div>
        </div>
      </details>
    </Section>
  )
}

export function SpacingSamples({ heading = true }: SamplesProps) {
  const bar = colorToCss(tokens.color.brand['500'].$value)
  return (
    <Section heading={heading} title="Espaciado" note={tokens.spacing.$description}>
      {stepsOf(tokens.spacing, isDimension).map(({ name, value }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6 }}>
          <div style={{ width: 56 }}><NameLabel>{name}</NameLabel></div>
          <div style={{ width: 80 }}><ValueLabel>{dimensionToCss(value)}</ValueLabel></div>
          <div style={{ height: 16, borderRadius: 2, background: bar, width: dimensionToCss(value) }} />
        </div>
      ))}
    </Section>
  )
}

export function RadiusSamples({ heading = true }: SamplesProps) {
  return (
    <Section heading={heading} title="Radios" note={tokens.radius.$description}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {stepsOf(tokens.radius, isDimension).map(({ name, value }) => (
          <div key={name} style={{ textAlign: 'center' }}>
            <div style={{
              width: 72, height: 72, borderRadius: dimensionToCss(value),
              background: colorToCss(tokens.color.brand['100'].$value),
              border: `2px dashed ${colorToCss(tokens.color.brand['400'].$value)}`,
            }} />
            <div style={{ marginTop: 6 }}><NameLabel>{name}</NameLabel></div>
            <ValueLabel>{dimensionToCss(value)}</ValueLabel>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function BorderWidthSamples({ heading = true }: SamplesProps) {
  return (
    <Section heading={heading} title="Grosores de borde" note={tokens['border-width'].$description}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {stepsOf(tokens['border-width'], isDimension).map(({ name, value }) => (
          <div key={name} style={{ textAlign: 'center' }}>
            <div style={{
              width: 72, height: 72, borderRadius: 8,
              border: `${dimensionToCss(value)} solid ${colorToCss(tokens.color.brand['600'].$value)}`,
            }} />
            <div style={{ marginTop: 6 }}><NameLabel>{name}</NameLabel></div>
            <ValueLabel>{dimensionToCss(value)}</ValueLabel>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function FontFamilySamples({ heading = true }: SamplesProps) {
  return (
    <Section heading={heading} title="Familias tipográficas" note={tokens['font-family'].$description}>
      {stepsOf(tokens['font-family'], isFontStack).map(({ name, value }) => (
        <div key={name} style={{ marginBottom: 16 }}>
          <NameLabel>{name}</NameLabel>
          <div style={{ fontFamily: value.join(', '), fontSize: 24, marginTop: 4 }}>
            Farito DS · 0123456789
          </div>
          <ValueLabel>{value.slice(0, 4).join(', ')}…</ValueLabel>
        </div>
      ))}
    </Section>
  )
}

export function FontSizeSamples({ heading = true }: SamplesProps) {
  return (
    <Section heading={heading} title="Tamaños de texto">
      {stepsOf(tokens['font-size'], isDimension).map(({ name, value }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 8 }}>
          <div style={{ width: 56 }}><NameLabel>{name}</NameLabel></div>
          <div style={{ width: 80 }}><ValueLabel>{dimensionToCss(value)}</ValueLabel></div>
          <div style={{ fontSize: dimensionToCss(value) }}>Farito DS</div>
        </div>
      ))}
    </Section>
  )
}

export function FontWeightSamples({ heading = true }: SamplesProps) {
  return (
    <Section heading={heading} title="Pesos de texto">
      {stepsOf(tokens['font-weight'], isNumber).map(({ name, value }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 8 }}>
          <div style={{ width: 56 }}><NameLabel>{name}</NameLabel></div>
          <div style={{ fontSize: 20, fontWeight: value }}>Farito DS</div>
        </div>
      ))}
    </Section>
  )
}

export function LineHeightSamples({ heading = true }: SamplesProps) {
  const stripe = colorToCss(tokens.color.brand['50'].$value)
  return (
    <Section heading={heading} title="Interlineados" note={tokens['line-height'].$description}>
      {stepsOf(tokens['line-height'], isDimension).map(({ name, value }) => {
        const lineHeight = dimensionToCss(value)
        return (
          <div key={name} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 10 }}>
            <div style={{ width: 56, paddingTop: 2 }}><NameLabel>{name}</NameLabel></div>
            <div style={{ width: 80, paddingTop: 2 }}><ValueLabel>{lineHeight}</ValueLabel></div>
            <div style={{
              maxWidth: 420, fontSize: 14,
              lineHeight,
              background: `repeating-linear-gradient(to bottom, ${stripe} 0, ${stripe} ${lineHeight}, transparent ${lineHeight}, transparent calc(${lineHeight} * 2))`,
            }}>
              Dos renglones para ver cómo respira el texto con este interlineado y
              cuánto se separa una línea de la siguiente.
            </div>
          </div>
        )
      })}
    </Section>
  )
}

export function ShadowSamples({ heading = true }: SamplesProps) {
  const shadowColor = colorToCss(tokens.shadow.color['25'].$value)
  return (
    <Section heading={heading} title="Piezas de sombra" note={tokens.shadow.$description}>
      {SHADOW_PIECES.map((piece) => (
        <div key={piece} style={{ marginBottom: 24 }}>
          <div style={{ marginBottom: 8 }}><NameLabel>shadow.{piece}</NameLabel> <ValueLabel>{tokens.shadow[piece].$description}</ValueLabel></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {stepsOf(tokens.shadow[piece], isDimension).map(({ name, value }) => (
              <div key={name} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 8, background: 'var(--farito-semantic-color-background-neutral)',
                  border: '1px solid var(--farito-semantic-color-border-neutral)',
                  boxShadow: piece === 'offset'
                    ? `0 ${dimensionToCss(value)} 0 ${shadowColor}`
                    : `0 2px ${dimensionToCss(value)} ${shadowColor}`,
                }} />
                <div style={{ marginTop: 10 }}><NameLabel>{name}</NameLabel></div>
                <ValueLabel>{dimensionToCss(value)}</ValueLabel>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div>
        <div style={{ marginBottom: 8 }}><NameLabel>shadow.color</NameLabel> <ValueLabel>{tokens.shadow.color.$description}</ValueLabel></div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {stepsOf(tokens.shadow.color, isColor).map(({ name, value }) => (
            <div key={name} style={{ textAlign: 'center' }}>
              <div style={{
                width: 72, height: 72, borderRadius: 8,
                background: colorToCss(value),
                border: '1px solid var(--farito-semantic-color-border-neutral)',
              }} />
              <div style={{ marginTop: 6 }}><NameLabel>{name}</NameLabel></div>
              <ValueLabel>{colorToCss(value)}</ValueLabel>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function BreakpointSamples({ heading = true }: SamplesProps) {
  return (
    <Section heading={heading} title="Breakpoints">
      {stepsOf(tokens.breakpoint, isDimension).map(({ name, value }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6 }}>
          <div style={{ width: 56 }}><NameLabel>{name}</NameLabel></div>
          <div style={{ width: 80 }}><ValueLabel>{dimensionToCss(value)}</ValueLabel></div>
          <div style={{
            height: 20, borderRadius: 2, background: colorToCss(tokens.color.brand['200'].$value),
            borderRight: `3px solid ${colorToCss(tokens.color.brand['600'].$value)}`,
            width: `calc(${dimensionToCss(value)} / 2)`, maxWidth: '100%',
          }} />
        </div>
      ))}
      <div style={{ fontSize: 13, color: 'var(--farito-semantic-color-text-neutral-subtle)', marginTop: 12 }}>
        <p>Las barras están a media escala para que quepan: la de 1536px mide 768px en pantalla.</p>
      </div>
    </Section>
  )
}
