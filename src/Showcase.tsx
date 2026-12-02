import { useState } from 'react'
import {
  IconCalendarEvent,
  IconCheck,
  IconDownload,
  IconMail,
  IconPill,
  IconPlus,
  IconSearch,
  IconTrash,
} from '@tabler/icons-react'
import { Badge, Button, Card, Input } from './components'

/**
 * Showcase for the Farito DS components.
 *
 * A scratch page so we can look at them: it is not part of the design system
 * itself and can be deleted without breaking anything.
 *
 * The visible copy stays in Spanish on purpose. It is sample content for a
 * Spanish-language product, not code.
 */

function Group({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="mb-8">
      <h3 className="mb-3 font-mono text-xs tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
        {title}
      </h3>
      {children}
    </div>
  )
}

export function Showcase() {
  const [email, setEmail] = useState('pato@')

  return (
    <section className="border-t border-neutral-200 py-10 dark:border-neutral-800">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        Componentes
      </h2>
      <p className="mt-1 mb-8 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
        Los primeros cuatro componentes de Farito DS, hechos desde cero.
      </p>

      <h3 className="mb-4 text-lg font-semibold">Button</h3>

      <Group title="Variantes">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Guardar</Button>
          <Button variant="secondary">Cancelar</Button>
          <Button variant="ghost">Ver más</Button>
          <Button variant="danger" icon={IconTrash}>
            Eliminar
          </Button>
        </div>
      </Group>

      <Group title="Tamaños">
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
      </Group>

      <Group title="Con icono, cargando y bloqueado">
        <div className="flex flex-wrap items-center gap-3">
          <Button icon={IconDownload}>Icono a la izquierda</Button>
          <Button icon={IconDownload} iconPosition="right" variant="secondary">
            Icono a la derecha
          </Button>
          <Button loading>Guardando</Button>
          <Button disabled>Bloqueado</Button>
          <Button variant="secondary" icon={IconSearch} aria-label="Buscar" />
        </div>
      </Group>

      <h3 className="mt-10 mb-4 text-lg font-semibold">Input</h3>

      <div className="grid max-w-3xl gap-5 sm:grid-cols-2">
        <Input
          label="Nombre"
          placeholder="Cómo te llamás"
          hint="Como aparece en tu documento."
        />
        <Input
          label="Email"
          type="email"
          icon={IconMail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error="Falta lo que va después de la arroba."
        />
        <Input label="Buscar" icon={IconSearch} placeholder="Buscar receta" />
        <Input
          label="Obra social"
          placeholder="No editable"
          disabled
          hint="Lo gestiona tu centro de salud."
        />
        <Input label="Pequeño" size="sm" placeholder="size=sm" />
        <Input label="Grande" size="lg" placeholder="size=lg" required />
      </div>

      <h3 className="mt-10 mb-4 text-lg font-semibold">Badge</h3>

      <Group title="Tonos">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">Borrador</Badge>
          <Badge tone="info">Programado</Badge>
          <Badge tone="success">Al día</Badge>
          <Badge tone="warning">Por vencer</Badge>
          <Badge tone="danger">Vencido</Badge>
        </div>
      </Group>

      <Group title="Con punto, con icono y pequeñas">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="success" dot>
            Activa
          </Badge>
          <Badge tone="info" icon={IconCalendarEvent}>
            Turno confirmado
          </Badge>
          <Badge tone="success" icon={IconCheck} size="sm">
            Hecho
          </Badge>
          <Badge tone="warning" size="sm" dot>
            Pendiente
          </Badge>
        </div>
      </Group>

      <h3 className="mt-10 mb-4 text-lg font-semibold">Card</h3>

      <div className="grid gap-5 md:grid-cols-2">
        <Card
          title="Enalapril 10 mg"
          description="1 comprimido por la mañana"
          icon={IconPill}
          action={<Badge tone="success" dot>Activa</Badge>}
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

        <Card
          title="Control odontológico"
          description="Dra. Beltrán · Clínica Norte"
          icon={IconCalendarEvent}
          action={<Badge tone="info">En 3 días</Badge>}
          footer={
            <Button size="sm" variant="secondary" fullWidth>
              Añadir al calendario
            </Button>
          }
        >
          Jueves 12 de marzo, 16:30.
        </Card>

        <Card title="Solo título y contenido">
          Una tarjeta no necesita icono, ni acción, ni pie. Todas esas partes
          son opcionales.
        </Card>

        <Card>
          Y esta no tiene ni título: solo contenido dentro de una caja.
        </Card>
      </div>
    </section>
  )
}
