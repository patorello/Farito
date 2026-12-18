import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendarEvent, IconPill } from '@tabler/icons-react'
import { Badge } from './Badge'
import { Button } from './Button'
import { tabThrough } from '../stories/keyboard'
import { Card } from './Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
    iconStart: { control: false },
    action: { control: false },
    footer: { control: false },
  },
  args: {
    title: 'Enalapril 10 mg',
    description: '1 comprimido por la mañana',
    children: 'Receta emitida el 14 de octubre. Quedan 12 comprimidos.',
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

/** Play with every prop from the controls panel. */
export const Playground: Story = {}

/** Header, body and footer, all three filled in. */
export const Complete: Story = {
  render: () => (
    <Card
      title="Enalapril 10 mg"
      description="1 comprimido por la mañana"
      iconStart={IconPill}
      action={
        <Badge variant="success" dot>
          Activa
        </Badge>
      }
      footer={
        <div className="flex gap-2">
          <Button size="sm">Marcar como tomada</Button>
          <Button size="sm" variant="ghost">
            Ver receta
          </Button>
        </div>
      }
    >
      Receta emitida el 14 de octubre. Quedan 12 comprimidos.
    </Card>
  ),
}

/** Every part is optional: a card can be as bare as a box with text. */
export const Parts: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Card title="Solo título y contenido">
        Una tarjeta no necesita icono, ni acción, ni pie.
      </Card>
      <Card>Y esta no tiene ni título: solo contenido dentro de una caja.</Card>
      <Card
        title="Título con icono"
        description="Y una descripción debajo"
        iconStart={IconCalendarEvent}
      />
      <Card
        title="Con pie, sin cuerpo"
        footer={
          <Button size="sm" variant="secondary" fullWidth>
            Añadir al calendario
          </Button>
        }
      />
    </div>
  ),
}

/**
 * headingLevel keeps the page's heading order coherent for anyone navigating
 * with a screen reader. Inside a section that already has an h2, the card's
 * heading should be an h3.
 */
export const HeadingLevels: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Card title="Soy un h2" headingLevel={2} />
      <Card title="Soy un h3 (por defecto)" headingLevel={3} />
      <Card title="Soy un h4" headingLevel={4} />
    </div>
  ),
}

/**
 * Keyboard test (docs/accesibilidad.md, rule 2). The card itself never takes
 * the focus; Tab goes through what it holds in reading order: the header
 * action, then the body, then the footer.
 */
export const Keyboard: Story = {
  render: () => (
    <Card
      title="Turno con el dentista"
      description="Martes 14, 10:30"
      iconStart={IconCalendarEvent}
      action={
        <Button size="sm" variant="ghost">
          Editar
        </Button>
      }
      footer={
        <div className="flex gap-space-sm">
          <Button size="sm">Confirmar</Button>
          <Button size="sm" variant="secondary">
            Cambiar fecha
          </Button>
        </div>
      }
    >
      <div className="flex flex-col items-start gap-space-sm">
        Llevá la orden de la obra social.
        <Button size="sm" variant="secondary">
          Ver la orden
        </Button>
      </div>
    </Card>
  ),
  play: async ({ canvas }) => {
    await tabThrough(
      ['Editar', 'Ver la orden', 'Confirmar', 'Cambiar fecha'].map((name) =>
        canvas.getByRole('button', { name }),
      ),
      'button',
    )
  },
}
