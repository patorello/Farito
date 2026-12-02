import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconMail, IconSearch } from '@tabler/icons-react'
import { Input } from './Input'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: false },
  },
  args: { label: 'Nombre', placeholder: 'Cómo te llamás' },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Play with every prop from the controls panel. */
export const Playground: Story = {}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Input label="Pequeño" size="sm" placeholder="size=sm" />
      <Input label="Mediano" size="md" placeholder="size=md" />
      <Input label="Grande" size="lg" placeholder="size=lg" />
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Input label="Email" type="email" icon={IconMail} placeholder="tu@email.com" />
      <Input label="Buscar" icon={IconSearch} placeholder="Buscar receta" />
    </div>
  ),
}

/**
 * The error is not signalled by red alone: the text below changes, a warning
 * icon appears, and the field is flagged for screen readers. Someone who
 * cannot tell red apart still finds out that something is wrong.
 */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Input label="Normal" placeholder="Sin estado especial" />
      <Input
        label="Con aclaración"
        placeholder="Cómo te llamás"
        hint="Como aparece en tu documento."
      />
      <Input
        label="Con error"
        type="email"
        icon={IconMail}
        defaultValue="pato@"
        error="Falta lo que va después de la arroba."
      />
      <Input
        label="Obligatorio"
        required
        placeholder="Este campo hace falta"
      />
      <Input
        label="Bloqueado"
        disabled
        placeholder="No editable"
        hint="Lo gestiona tu centro de salud."
      />
    </div>
  ),
}
