import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendarEvent, IconCheck } from '@tabler/icons-react'
import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'inline-radio',
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: false },
  },
  args: { children: 'Al día', tone: 'success' },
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
      <Badge tone="neutral">Borrador</Badge>
      <Badge tone="info">Programado</Badge>
      <Badge tone="success">Al día</Badge>
      <Badge tone="warning">Por vencer</Badge>
      <Badge tone="danger">Vencido</Badge>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge size="sm" tone="info">
        Pequeña
      </Badge>
      <Badge size="md" tone="info">
        Mediana
      </Badge>
    </div>
  ),
}

/** A dot or an icon, never both at once. */
export const WithDotAndIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone="success" dot>
        Activa
      </Badge>
      <Badge tone="warning" dot>
        Pendiente
      </Badge>
      <Badge tone="info" icon={IconCalendarEvent}>
        Turno confirmado
      </Badge>
      <Badge tone="success" icon={IconCheck} size="sm">
        Hecho
      </Badge>
    </div>
  ),
}
