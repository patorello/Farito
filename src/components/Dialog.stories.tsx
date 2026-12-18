import { useState, type ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, waitFor, within } from 'storybook/test'
import { expectFocusRing } from '../stories/keyboard'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { Input } from './Input'
import { Textarea } from './Textarea'

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    open: false,
    onClose: fn(),
    title: '¿Cancelar el turno?',
    description: 'Clínica médica con la Dra. López, jueves 12 a las 10:30.',
  },
  argTypes: {
    open: { control: false },
    title: { control: 'text' },
    description: { control: 'text' },
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

/**
 * A button that opens the window, as on a real screen. The window is closed
 * until someone asks for it, and the screen keeps open in its own state.
 */
function WithTrigger({
  trigger,
  title,
  description,
  onClose,
  footer,
  children,
}: {
  trigger: string
  title: ReactNode
  description?: ReactNode
  onClose?: () => void
  footer?: (close: () => void) => ReactNode
  children?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>{trigger}</Button>
      <Dialog
        open={open}
        onClose={() => {
          close()
          onClose?.()
        }}
        title={title}
        description={description}
        footer={footer?.(close)}
      >
        {children}
      </Dialog>
    </>
  )
}

/** A decision that cannot be undone: the destructive action goes last. */
export const Confirmation: Story = {
  render: (args) => (
    <WithTrigger
      trigger="Cancelar turno"
      title={args.title}
      description={args.description}
      onClose={() => args.onClose({} as never)}
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Volver
          </Button>
          <Button variant="error" onClick={close}>
            Cancelar turno
          </Button>
        </>
      )}
    >
      Si lo cancelás, el horario queda libre para otra persona.
    </WithTrigger>
  ),
}

/** A window that asks for data, with Farito's own fields. */
export const WithForm: Story = {
  render: () => (
    <WithTrigger
      trigger="Agregar nota"
      title="Nueva nota"
      description="Queda guardada en tu historial, junto a la consulta."
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Descartar
          </Button>
          <Button onClick={close}>Guardar nota</Button>
        </>
      )}
    >
      <div className="flex flex-col gap-space-md">
        <Input label="Título" placeholder="Control con el cardiólogo" />
        <Textarea label="Nota" placeholder="Qué te dijo, qué tenés que hacer" />
      </div>
    </WithTrigger>
  ),
}

/**
 * Keyboard test (docs/accesibilidad.md, rule 2). Enter on the trigger opens
 * the window and the focus moves inside, to the close button. Tab goes through
 * the window's buttons, each with the double focus ring. Closing it gives the
 * focus back to the trigger, so the person does not lose their place.
 *
 * Esc also closes it, but that is the browser's own <dialog> behaviour and the
 * simulated keyboard of a play function cannot press it: it is checked with a
 * real keyboard outside Storybook.
 */
export const Keyboard: Story = {
  render: Confirmation.render,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Cancelar turno' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')

    const dialog = await canvas.findByRole('dialog', { name: '¿Cancelar el turno?' })
    await waitFor(() => expect(dialog).toHaveAttribute('open'))
    const inside = within(dialog)
    const close = inside.getByRole('button', { name: 'Cerrar' })
    await expect(close).toHaveFocus()

    for (const name of ['Volver', 'Cancelar turno']) {
      await userEvent.tab()
      const button = inside.getByRole('button', { name })
      await expect(button).toHaveFocus()
      await expectFocusRing(button, 'button')
    }

    close.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'))
    // The browser fires the close event right after, not in the same instant.
    await waitFor(() => expect(args.onClose).toHaveBeenCalled())
    await expect(trigger).toHaveFocus()
  },
}
