import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendarEvent, IconCheck } from '@tabler/icons-react'
import { tabThrough } from '../stories/keyboard'
import { Badge } from './Badge'
import { Button } from './Button'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['secondary', 'info', 'success', 'warning', 'error'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    iconStart: { control: false },
  },
  args: { children: 'Al día', variant: 'success' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Play with every prop from the controls panel. */
export const Playground: Story = {}

/**
 * Colour never travels alone: every badge carries text. Plenty of people
 * cannot tell colours apart, and mixing up "al día" with "vencido" in a
 * health app is not a cosmetic detail.
 */
export const Tones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">Borrador</Badge>
      <Badge variant="info">Programado</Badge>
      <Badge variant="success">Al día</Badge>
      <Badge variant="warning">Por vencer</Badge>
      <Badge variant="error">Vencido</Badge>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge size="sm" variant="info">
        Pequeña
      </Badge>
      <Badge size="md" variant="info">
        Mediana
      </Badge>
    </div>
  ),
}

/** A dot or an icon, never both at once. */
export const WithDotAndIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success" dot>
        Activa
      </Badge>
      <Badge variant="warning" dot>
        Pendiente
      </Badge>
      <Badge variant="info" iconStart={IconCalendarEvent}>
        Turno confirmado
      </Badge>
      <Badge variant="success" iconStart={IconCheck} size="sm">
        Hecho
      </Badge>
    </div>
  ),
}

/**
 * Keyboard test (docs/accesibilidad.md, rule 2). A badge only informs: it is
 * not interactive, so Tab goes straight past it, from the button before to the
 * button after.
 */
export const Keyboard: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <Button variant="secondary">Antes</Button>
      <Badge variant="success">Al día</Badge>
      <Badge variant="warning" dot>
        Por vencer
      </Badge>
      <Badge variant="info" iconStart={IconCalendarEvent}>
        Turno confirmado
      </Badge>
      <Button variant="secondary">Después</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await tabThrough(
      [canvas.getByRole('button', { name: 'Antes' }), canvas.getByRole('button', { name: 'Después' })],
      'button',
    )
  },
}
