import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendarCheck } from '@tabler/icons-react'
import { expect, fn } from 'storybook/test'
import { tabThrough } from '../stories/keyboard'
import { Toast } from '@/components'

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    iconStart: { control: false },
  },
  args: { children: 'Guardamos tu turno del jueves 12 a las 10:30.', variant: 'success' },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

/** Play with every prop from the controls panel. */
export const Playground: Story = { args: { onClose: fn() } }

/**
 * One per kind of news. The message is in neutral text in all four: the colour
 * and a different icon shape mark the kind, and the words say what happened.
 */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <Toast variant="info">Tus resultados de laboratorio estarán el lunes.</Toast>
      <Toast variant="success">Guardamos tu turno del jueves 12 a las 10:30.</Toast>
      <Toast variant="warning">Tu control anual vence en 15 días.</Toast>
      <Toast variant="error">No pudimos subir el análisis. Probá de nuevo en un rato.</Toast>
    </div>
  ),
  play: async ({ canvas }) => {
    // error interrupts the screen reader; the rest wait for a pause.
    await expect(canvas.getAllByRole('status')).toHaveLength(3)
    await expect(canvas.getByRole('alert')).toHaveTextContent('No pudimos subir el análisis')
  },
}

/** With onClose, a close button appears. It never closes by itself. */
export const WithClose: Story = {
  args: { onClose: fn() },
}

/** Any Tabler icon can replace the variant's own. */
export const CustomIcon: Story = {
  args: { iconStart: IconCalendarCheck, children: 'Te recordamos el turno un día antes.', variant: 'info' },
}

function Dismissable() {
  const [shown, setShown] = useState(['Guardamos tu turno.', 'Subimos tu receta.'])
  return (
    <div className="flex flex-col gap-space-md">
      {shown.map((message) => (
        <Toast key={message} variant="success" onClose={() => setShown((all) => all.filter((m) => m !== message))}>
          {message}
        </Toast>
      ))}
    </div>
  )
}

/**
 * Keyboard test (docs/accesibilidad.md, rule 2). Tab reaches each close
 * button, with the double focus ring, and Enter closes its toast. The toast
 * itself does not take the focus: it is announced where the person already is.
 */
export const Keyboard: Story = {
  render: () => <Dismissable />,
  play: async ({ canvas, userEvent }) => {
    const closes = canvas.getAllByRole('button', { name: 'Cerrar aviso' })
    await tabThrough(closes, 'button')

    closes[0].focus()
    await userEvent.keyboard('{Enter}')
    await expect(canvas.queryByText('Guardamos tu turno.')).not.toBeInTheDocument()
    await expect(canvas.getByText('Subimos tu receta.')).toBeInTheDocument()
  },
}
