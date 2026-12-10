/**
 * Helpers for the keyboard stories (docs/accesibilidad.md, rule 2).
 *
 * Each component has a `Keyboard` story whose play function tabs through its
 * interactive parts, in order, and checks that each one shows the double focus
 * ring: the focus colour inside and the white ring outside, with at least one
 * of the two at 3:1 against whatever is behind the component.
 */
import { expect, userEvent } from 'storybook/test'

/** Which component's tokens draw the ring: the button's or the input's. */
export type RingOwner = 'button' | 'input'

/** Minimum contrast for something that is not text, like a focus ring. */
const MIN_CONTRAST = 3

/** Starts from the top of the page, as if the story had just loaded. */
export function resetFocus() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
}

/**
 * Presses Tab once per element and checks that the focus lands on each, in
 * that order, with its focus ring visible. Then one more Tab must leave the
 * last one: nothing keeps the focus trapped.
 */
export async function tabThrough(elements: HTMLElement[], owner: RingOwner) {
  resetFocus()
  for (const element of elements) {
    await userEvent.tab()
    await expect(element).toHaveFocus()
    await expectFocusRing(element, owner)
  }
  await userEvent.tab()
  await expect(elements.at(-1)).not.toHaveFocus()
}

/** The element shows the double focus ring, and it can be seen. */
export async function expectFocusRing(element: HTMLElement, owner: RingOwner) {
  // The ring appears only for keyboard focus, never for a mouse click.
  await expect(element.matches(':focus-visible')).toBe(true)
  // Colour transitions would otherwise be read halfway.
  await Promise.all(element.getAnimations().map((animation) => animation.finished))

  const style = getComputedStyle(element)
  const ring = tokenColour(`--farito-component-${owner}-border-focus`)
  const outer = tokenColour(`--farito-component-${owner}-border-focus-inverted`)

  // Inner ring: the outline, in the focus token.
  await expect(style.outlineStyle).toBe('solid')
  await expect(parseFloat(style.outlineWidth)).toBeGreaterThanOrEqual(
    parseFloat(tokenValue(`--farito-component-${owner}-border-width-focus`)),
  )
  await expect(rgb(style.outlineColor)).toEqual(rgb(ring))

  // Outer ring: the last layer of the shadow, in the white token.
  const layers = shadowColours(style.boxShadow)
  await expect(layers.at(-1)).toEqual(rgb(outer))

  // Visible: one of the two rings reaches 3:1 against what is behind.
  const behind = backgroundBehind(element)
  const best = Math.max(contrast(rgb(ring), behind), contrast(rgb(outer), behind))
  await expect(best).toBeGreaterThanOrEqual(MIN_CONTRAST)
}

// ---------------------------------------------------------------------------

type Rgba = [number, number, number, number]

/** A CSS variable's value as the page resolves it. */
function tokenValue(variable: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim()
}

/** A colour token as the browser computes it, read through a probe element. */
function tokenColour(variable: string) {
  const probe = document.createElement('span')
  probe.style.color = `var(${variable})`
  document.body.append(probe)
  const colour = getComputedStyle(probe).color
  probe.remove()
  return colour
}

/** Any CSS colour as sRGB 0–255 plus alpha, by painting it on a canvas. */
function rgb(colour: string): Rgba {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.fillStyle = colour
  context.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
  return [r, g, b, a / 255]
}

/** The colour of each layer of a computed box-shadow. */
function shadowColours(boxShadow: string): Rgba[] {
  if (boxShadow === 'none') return []
  // Split on the commas between layers, not the ones inside a colour function.
  const layers = boxShadow.split(/,(?![^(]*\))/)
  return layers.map((layer) => rgb(layer.match(/(?:rgba?|oklch|oklab|lab|lch|color)\([^)]*\)|#[0-9a-f]+/i)![0]))
}

/** The solid colour behind an element: its ancestors' backgrounds, stacked. */
function backgroundBehind(element: HTMLElement): Rgba {
  const layers: Rgba[] = []
  for (let node = element.parentElement; node; node = node.parentElement) {
    const colour = rgb(getComputedStyle(node).backgroundColor)
    if (colour[3] > 0) layers.push(colour)
  }
  let result: Rgba = [255, 255, 255, 1]
  for (const layer of layers.reverse()) {
    const alpha = layer[3]
    result = [0, 1, 2].map((i) => layer[i] * alpha + result[i] * (1 - alpha)).concat(1) as Rgba
  }
  return result
}

/** WCAG 2 contrast ratio between two opaque colours. */
function contrast(a: Rgba, b: Rgba) {
  const luminance = ([r, g, b]: Rgba) => {
    const linear = (channel: number) => {
      const c = channel / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
  }
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}
