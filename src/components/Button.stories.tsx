import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconDownload, IconPlus, IconSearch, IconTrash } from '@tabler/icons-react'
import { Button } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconPosition: { control: 'inline-radio', options: ['left', 'right'] },
    icon: { control: false },
  },
  args: { children: 'Guardar' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Play with every prop from the controls panel. */
export const Playground: Story = {}

/** The four weights. Primary is the main action, danger is destructive. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Guardar</Button>
      <Button variant="secondary">Cancelar</Button>
      <Button variant="ghost">Ver más</Button>
      <Button variant="danger" icon={IconTrash}>
        Eliminar
      </Button>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" icon={IconPlus}>
        Pequeño
      </Button>
      <Button size="md" icon={IconPlus}>
        Mediano
      </Button>
      <Button size="lg" icon={IconPlus}>
        Grande
      </Button>
    </div>
  ),
}

/** An icon-only button needs aria-label so a screen reader can name it. */
export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button icon={IconDownload}>Icono a la izquierda</Button>
      <Button icon={IconDownload} iconPosition="right" variant="secondary">
        Icono a la derecha
      </Button>
      <Button variant="secondary" icon={IconSearch} aria-label="Buscar" />
    </div>
  ),
}

/** While loading, the button is blocked: nobody can submit twice by mistake. */
export const States: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Normal</Button>
      <Button loading>Guardando</Button>
      <Button disabled>Bloqueado</Button>
    </div>
  ),
}

export const FullWidth: Story = {
  render: () => (
    <div className="w-80">
      <Button fullWidth icon={IconPlus}>
        Ocupa todo el ancho
      </Button>
    </div>
  ),
}
