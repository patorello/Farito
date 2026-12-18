import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { tabThrough } from '../stories/keyboard'
import { Textarea } from '@/components'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { label: 'Notas de la consulta', placeholder: 'Qué te dijo el médico, qué tenés que hacer' },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
// Typed from the component, not from meta: like Input, Textarea's props are a
// union (a label, an aria-label or an aria-labelledby), which Storybook's
// helper for meta's args cannot split.
type Story = StoryObj<typeof Textarea>

/** Play with every prop from the controls panel. */
export const Playground: Story = {}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-space-lg">
      <Textarea label="Pequeño" size="sm" rows={2} placeholder="size=sm" />
      <Textarea label="Mediano" size="md" rows={3} placeholder="size=md" />
      <Textarea label="Grande" size="lg" rows={3} placeholder="size=lg" />
    </div>
  ),
}

/**
 * Same states as Input. The error is not signalled by red alone: the text
 * below changes, a warning icon appears, and the field is flagged for screen
 * readers.
 */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-space-lg">
      <Textarea label="Normal" placeholder="Sin estado especial" />
      <Textarea
        label="Cómo te sentiste esta semana"
        hint="Lo lee solo tu equipo médico."
        placeholder="Dormí mal el martes…"
      />
      <Textarea
        label="Motivo de la consulta"
        defaultValue="Dolor"
        invalid
        errorMessage="Contá un poco más: dónde y desde cuándo."
      />
      <Textarea label="Obligatorio" required placeholder="Este campo hace falta" />
      <Textarea
        label="Bloqueado"
        disabled
        defaultValue="Control anual sin novedades."
        hint="Lo escribió tu médico."
      />
    </div>
  ),
}

/**
 * When the design has no room for a visible label, the field still needs a
 * name: aria-label (docs/accesibilidad.md, rule 3).
 */
export const WithoutVisibleLabel: Story = {
  render: () => <Textarea aria-label="Nota rápida" placeholder="Escribí una nota" rows={2} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Nota rápida' })).toBeInTheDocument()
  },
}

/**
 * Keyboard test (docs/accesibilidad.md, rule 2). Tab goes through the fields in
 * reading order and skips the disabled one; each shows the double focus ring;
 * Enter starts a new line instead of leaving the field.
 */
export const Keyboard: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <Textarea label="Notas" rows={2} />
      <Textarea label="Síntomas" rows={2} defaultValue="Tos" invalid errorMessage="Contá desde cuándo." />
      <Textarea label="Bloqueado" rows={2} disabled />
      <Textarea label="Preguntas para el médico" rows={2} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const fields = canvas.getAllByRole('textbox') as HTMLTextAreaElement[]
    await tabThrough(
      fields.filter((field) => !field.disabled),
      'textarea',
    )

    const notes = canvas.getByLabelText('Notas')
    notes.focus()
    await userEvent.keyboard('Tomar ibuprofeno{Enter}cada 8 horas')
    await expect(notes).toHaveValue('Tomar ibuprofeno\ncada 8 horas')
    await expect(notes).toHaveFocus()
  },
}
