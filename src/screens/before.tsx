import { useState, type FormEvent } from 'react'
import {
  IconLock,
  IconMessageCircle,
  IconMoodSmile,
  IconPill,
  IconSend,
  IconStethoscope,
  IconTrash,
} from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components'

/** Shown in the index menu. */
export const title = 'Asistente'

/**
 * Assistant screen: message history, empty state and a composer at the bottom.
 *
 * There is no agent behind this. Sending a message appends the message and a
 * fixed placeholder reply. The screen exists to try the components in a real
 * layout, not to answer anything.
 *
 * The visible copy stays in Spanish: it is product content, not code.
 */

type Author = 'person' | 'assistant'

interface Message {
  id: number
  author: Author
  text: string
  at: string
}

const SAMPLE_CONVERSATION: Message[] = [
  {
    id: 1,
    author: 'person',
    text: 'Hola. Estos días me levanto bastante cansado y no sé si tiene que ver con la medicación nueva.',
    at: '09:41',
  },
  {
    id: 2,
    author: 'assistant',
    text: 'Gracias por contármelo. Puedo ayudarte a dejarlo anotado y a prepararlo para tu próxima consulta. ¿Desde qué día lo notás?',
    at: '09:41',
  },
  {
    id: 3,
    author: 'person',
    text: 'Desde el lunes más o menos. Empecé el enalapril hace dos semanas.',
    at: '09:43',
  },
  {
    id: 4,
    author: 'assistant',
    text: 'Anotado: cansancio al despertar desde el lunes, con enalapril iniciado hace dos semanas. Lo vas a tener a mano en tu próxima cita. Si el cansancio se vuelve fuerte o aparece algo más, habla con tu médico antes de la cita.',
    at: '09:43',
  },
]

const SUGGESTIONS = [
  'Quiero anotar cómo me siento hoy',
  'Repasemos mi medicación',
  '¿Qué chequeos me faltan este año?',
]

const PLACEHOLDER_REPLY =
  'Esta pantalla todavía no está conectada a ningún asistente: es una maqueta para probar los componentes. Tu mensaje quedó anotado igual.'

function nowLabel() {
  return new Date().toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function Bubble({ message }: { message: Message }) {
  const fromPerson = message.author === 'person'
  return (
    <div className={fromPerson ? 'flex justify-end' : 'flex justify-start'}>
      <div className="max-w-[78%]">
        <div
          className={
            fromPerson
              ? 'rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2.5 text-sm text-white'
              : 'rounded-2xl rounded-bl-sm bg-neutral-100 px-4 py-2.5 text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100'
          }
        >
          {message.text}
        </div>
        <p
          className={
            fromPerson
              ? 'mt-1 text-right text-xs text-neutral-500 dark:text-neutral-400'
              : 'mt-1 text-xs text-neutral-500 dark:text-neutral-400'
          }
        >
          {fromPerson ? 'Vos' : 'Asistente'} · {message.at}
        </p>
      </div>
    </div>
  )
}

function EmptyState({ onPick }: { onPick: (text: string) => void }) {
  return (
    <Card
      title="Contame cómo te sentís"
      description="Podés escribir con tus palabras: no hace falta que uses términos médicos."
      iconStart={IconMoodSmile}
      headingLevel={3}
    >
      <p className="mb-4">Si no sabés por dónde empezar, probá con una de estas:</p>
      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <Button
            key={suggestion}
            variant="secondary"
            size="sm"
            onClick={() => onPick(suggestion)}
          >
            {suggestion}
          </Button>
        ))}
      </div>
    </Card>
  )
}

export default function AssistantScreen() {
  const [messages, setMessages] = useState<Message[]>(SAMPLE_CONVERSATION)
  const [draft, setDraft] = useState('')

  const isEmpty = messages.length === 0

  function send(text: string) {
    const clean = text.trim()
    if (!clean) return
    const at = nowLabel()
    setMessages((current) => [
      ...current,
      { id: Date.now(), author: 'person', text: clean, at },
      { id: Date.now() + 1, author: 'assistant', text: PLACEHOLDER_REPLY, at },
    ])
    setDraft('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  return (
    <>
      <header>
        <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase dark:text-neutral-400">
          Farito
        </p>

        {/* The clear button shares this row with the heading so the two line
            up. items-center and not items-baseline: the button's first child
            is its icon, so the browser takes the icon's bottom edge as the
            button's baseline, which left the label sitting 6px high. */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h1 className="flex items-baseline gap-3 text-3xl font-bold tracking-tight">
            Asistente
            <Badge variant="warning" size="sm">
              Maqueta
            </Badge>
          </h1>
          {!isEmpty && (
            <Button
              variant="ghost"
              size="sm"
              iconStart={IconTrash}
              onClick={() => setMessages([])}
            >
              Vaciar conversación
            </Button>
          )}
        </div>

        <p className="mt-3 max-w-xl text-neutral-600 dark:text-neutral-400">
          Un espacio para contar cómo te sentís. Lo que escribas queda
          anotado y podés llevarlo a tu próxima consulta.
        </p>
      </header>

      <section
        aria-label="Historial de mensajes"
        className="mt-8 min-h-80 rounded-xl border border-neutral-200 bg-neutral-50/60 p-5 dark:border-neutral-800 dark:bg-neutral-900/40"
      >
        {isEmpty ? (
          <EmptyState onPick={send} />
        ) : (
          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="flex flex-col gap-4"
          >
            {messages.map((message) => (
              <Bubble key={message.id} message={message} />
            ))}
          </div>
        )}
      </section>

      {/* items-end lines the button up with the bottom of the field. The
          field's note lives further down instead of inside the Input: while
          it sat there, the block measured label + field + note, and the
          button lined up with the bottom of the note rather than the field. */}
      <form onSubmit={handleSubmit} className="mt-4 flex items-end gap-3">
        <div className="grow">
          <Input
            label="Tu mensaje"
            placeholder="Contame cómo te sentís hoy"
            iconStart={IconMessageCircle}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
        </div>
        <Button type="submit" iconStart={IconSend} disabled={draft.trim() === ''}>
          Enviar
        </Button>
      </form>

      <div className="mt-4 flex items-start gap-2 text-xs text-neutral-500 dark:text-neutral-400">
        <IconLock size={14} stroke={2} aria-hidden="true" className="mt-px shrink-0" />
        <p>Nadie más lee esto. Lo compartís vos cuando quieras.</p>
      </div>

      <div className="mt-2 flex items-start gap-2 text-xs text-neutral-500 dark:text-neutral-400">
        <IconStethoscope size={14} stroke={2} aria-hidden="true" className="mt-px shrink-0" />
        <p>
          El asistente no da diagnósticos ni cambia tu tratamiento. Ante
          cualquier síntoma que te preocupe, hablá con tu médico.
        </p>
      </div>

      <div className="mt-2 flex items-start gap-2 text-xs text-neutral-500 dark:text-neutral-400">
        <IconPill size={14} stroke={2} aria-hidden="true" className="mt-px shrink-0" />
        <p>
          Lo que anotes acá no modifica tus recetas ni tus turnos.
        </p>
      </div>
    </>
  )
}
