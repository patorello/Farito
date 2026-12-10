import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconDownload, IconPlus, IconSearch, IconTrash } from '@tabler/icons-react'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import { tabThrough } from '../stories/keyboard'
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

/**
 * While loading, the button is blocked: nobody can submit twice by mistake.
 * It keeps its label: the spinner tells sighted people it is working, and a
 * screen reader hears "Guardar (cargando)".
 */
export const States: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Normal</Button>
      <Button loading>Guardar</Button>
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

/**
 * Keyboard test (docs/accesibilidad.md, rule 2). Tab reaches every enabled
 * button in reading order and skips the disabled one; each shows the double
 * focus ring, also on a brand fill; Enter and Space press the button.
 */
export const Keyboard: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      <div className="flex flex-wrap items-center gap-space-sm">
        <Button onClick={args.onClick}>Guardar</Button>
        <Button variant="secondary">Cancelar</Button>
        <Button variant="ghost">Ver más</Button>
        <Button variant="danger" icon={IconTrash}>
          Eliminar
        </Button>
        <Button variant="secondary" icon={IconSearch} aria-label="Buscar" />
        <Button disabled>Bloqueado</Button>
      </div>
      <div className="flex flex-wrap items-center gap-space-sm rounded-radius-md bg-background-brand p-space-md">
        <Button>Principal sobre marca</Button>
        <Button variant="secondary">Secundario sobre marca</Button>
      </div>
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const buttons = canvas.getAllByRole('button')
    await tabThrough(
      buttons.filter((button) => !(button as HTMLButtonElement).disabled),
      'button',
    )

    const save = canvas.getByRole('button', { name: 'Guardar' })
    save.focus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledTimes(1)
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledTimes(2)
  },
}

/** Saving with the keyboard: the button goes into loading and keeps the focus. */
function SaveWithLoading({ onClick }: { onClick: () => void }) {
  const [loading, setLoading] = useState(false)
  return (
    <Button
      loading={loading}
      onClick={() => {
        onClick()
        setLoading(true)
      }}
    >
      Guardar
    </Button>
  )
}

/**
 * Keyboard test. While loading, the button stays focusable: whoever pressed it
 * keeps their place, and pressing again does nothing.
 */
export const KeyboardWhileLoading: Story = {
  args: { onClick: fn() },
  render: (args) => <SaveWithLoading onClick={args.onClick as () => void} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button')
    await tabThrough([button], 'button')
    button.focus()
    await userEvent.keyboard('{Enter}')
    await expect(button).toHaveAttribute('aria-busy', 'true')
    // The spinner is not the only sign: the name says it too (rule 4).
    await expect(button).toHaveAccessibleName('Guardar (cargando)')
    // The browser moves the focus away from a disabled element when it next
    // paints, so check after two frames.
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}
