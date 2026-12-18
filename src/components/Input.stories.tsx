import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconMail, IconSearch } from '@tabler/icons-react'
import { expect } from 'storybook/test'
import { tabThrough } from '../stories/keyboard'
import { Input } from '@/components'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconStart: { control: false },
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
// Typed from the component, not from meta: Input's props are a union (a field
// needs a label, an aria-label or an aria-labelledby), and Storybook's helper
// that makes meta's args optional cannot split a union.
type Story = StoryObj<typeof Input>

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
      <Input label="Email" type="email" iconStart={IconMail} placeholder="tu@email.com" />
      <Input label="Buscar" iconStart={IconSearch} placeholder="Buscar receta" />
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
        iconStart={IconMail}
        defaultValue="pato@"
        invalid
        errorMessage="Falta lo que va después de la arroba."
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

/**
 * When the design has no room for a visible label, the field still needs a
 * name: aria-label. The placeholder alone is not enough, and TypeScript does
 * not allow a field without one or the other (docs/accesibilidad.md, rule 3).
 */
export const WithoutVisibleLabel: Story = {
  render: () => <Input aria-label="Buscar receta" iconStart={IconSearch} placeholder="Buscar receta" />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Buscar receta' })).toBeInTheDocument()
  },
}

/**
 * Keyboard test (docs/accesibilidad.md, rule 2). Tab goes through the fields in
 * reading order, with or without an error, and skips the disabled one; each
 * shows the double focus ring; what is typed goes into the field.
 */
export const Keyboard: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <Input label="Nombre" placeholder="Cómo te llamás" />
      <Input label="Email" type="email" iconStart={IconMail} placeholder="tu@email.com" />
      <Input label="Teléfono" defaultValue="11 555" invalid errorMessage="Faltan números." />
      <Input label="Bloqueado" disabled placeholder="No editable" />
      <Input label="Buscar" iconStart={IconSearch} placeholder="Buscar receta" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const fields = canvas.getAllByRole('textbox') as HTMLInputElement[]
    await tabThrough(
      fields.filter((field) => !field.disabled),
      'input',
    )

    const name = canvas.getByLabelText('Nombre')
    name.focus()
    await userEvent.keyboard('Ana')
    await expect(name).toHaveValue('Ana')
  },
}
