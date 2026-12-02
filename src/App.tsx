import {
  IconCalendarEvent,
  IconChartLine,
  IconDental,
  IconEye,
  IconMicrophone,
  IconNotes,
  IconPill,
  IconStethoscope,
} from '@tabler/icons-react'
import { Componentes } from './Componentes'

/**
 * Página de referencia de los valores por defecto de Tailwind.
 *
 * Importante: todo lo que se ve acá viene de Tailwind, no de Farito DS.
 * Los colores se pintan leyendo las variables CSS que publica Tailwind
 * (por ejemplo var(--color-red-500)), así que la página muestra siempre
 * lo que Tailwind trae de verdad, sin valores copiados a mano.
 */

const COLORES = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink',
  'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive',
  'mist', 'taupe',
] as const

const ESCALONES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

// Tailwind genera el espaciado multiplicando --spacing (0.25rem) por el número.
const ESPACIADOS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64] as const

const RADIOS = [
  { nombre: 'xs', valor: '0.125rem' },
  { nombre: 'sm', valor: '0.25rem' },
  { nombre: 'md', valor: '0.375rem' },
  { nombre: 'lg', valor: '0.5rem' },
  { nombre: 'xl', valor: '0.75rem' },
  { nombre: '2xl', valor: '1rem' },
  { nombre: '3xl', valor: '1.5rem' },
  { nombre: '4xl', valor: '2rem' },
] as const

const TEXTOS = [
  { nombre: 'xs', valor: '0.75rem' },
  { nombre: 'sm', valor: '0.875rem' },
  { nombre: 'base', valor: '1rem' },
  { nombre: 'lg', valor: '1.125rem' },
  { nombre: 'xl', valor: '1.25rem' },
  { nombre: '2xl', valor: '1.5rem' },
  { nombre: '3xl', valor: '1.875rem' },
  { nombre: '4xl', valor: '2.25rem' },
  { nombre: '5xl', valor: '3rem' },
  { nombre: '6xl', valor: '3.75rem' },
  { nombre: '7xl', valor: '4.5rem' },
  { nombre: '8xl', valor: '6rem' },
  { nombre: '9xl', valor: '8rem' },
] as const

const ICONOS = [
  { nombre: 'IconPill', Icono: IconPill },
  { nombre: 'IconStethoscope', Icono: IconStethoscope },
  { nombre: 'IconCalendarEvent', Icono: IconCalendarEvent },
  { nombre: 'IconMicrophone', Icono: IconMicrophone },
  { nombre: 'IconNotes', Icono: IconNotes },
  { nombre: 'IconChartLine', Icono: IconChartLine },
  { nombre: 'IconEye', Icono: IconEye },
  { nombre: 'IconDental', Icono: IconDental },
] as const

function Seccion({
  titulo,
  descripcion,
  children,
}: {
  titulo: string
  descripcion: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-neutral-200 py-10 dark:border-neutral-800">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        {titulo}
      </h2>
      <p className="mt-1 mb-6 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
        {descripcion}
      </p>
      {children}
    </section>
  )
}

function Etiqueta({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
      {children}
    </code>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto max-w-5xl px-6 py-12">
        <header>
          <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase dark:text-neutral-400">
            Farito DS
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Tailwind</h1>
          <p className="mt-4 max-w-2xl text-neutral-600 dark:text-neutral-400">
            Esta página muestra los valores que Tailwind trae por defecto: su
            paleta, su escala de espaciado, sus radios y sus tamaños de texto.
          </p>
          <div className="mt-6 max-w-2xl rounded-r-md border-l-4 border-amber-400 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-500 dark:bg-amber-950/40 dark:text-amber-100">
            <strong className="font-semibold">Ojo:</strong> nada de esto es
            Farito DS todavía. Son los valores de fábrica de Tailwind, puestos
            acá para verlos. Nuestro design system se va a construir eligiendo
            entre ellos y dándoles nombres propios.
          </div>
        </header>

        <Seccion
          titulo="Paleta de color"
          descripcion={`${COLORES.length} colores, cada uno con ${ESCALONES.length} escalones del 50 (el más claro) al 950 (el más oscuro).`}
        >
          <div className="space-y-3">
            {COLORES.map((color) => (
              <div key={color} className="flex items-center gap-4">
                <div className="w-20 shrink-0">
                  <Etiqueta>{color}</Etiqueta>
                </div>
                <div className="flex grow gap-1">
                  {ESCALONES.map((escalon) => (
                    <div key={escalon} className="flex-1">
                      <div
                        className="h-10 rounded-sm border border-black/5 dark:border-white/10"
                        style={{ background: `var(--color-${color}-${escalon})` }}
                        title={`${color}-${escalon}`}
                      />
                      <div className="mt-1 text-center font-mono text-[10px] text-neutral-400">
                        {escalon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion
          titulo="Espaciado"
          descripcion="Tailwind parte de una unidad base de 0.25rem (4px) y multiplica. El número de la clase es el multiplicador: p-4 son 4 × 0.25rem = 1rem."
        >
          <div className="space-y-2">
            {ESPACIADOS.map((paso) => (
              <div key={paso} className="flex items-center gap-4">
                <div className="w-16 shrink-0">
                  <Etiqueta>{paso}</Etiqueta>
                </div>
                <div className="w-20 shrink-0 font-mono text-xs text-neutral-400">
                  {paso * 0.25}rem
                </div>
                <div
                  className="h-4 rounded-xs"
                  style={{
                    width: `calc(var(--spacing) * ${paso})`,
                    background: 'var(--color-sky-500)',
                  }}
                />
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion
          titulo="Radios"
          descripcion="El redondeo de las esquinas, de xs a 4xl."
        >
          <div className="flex flex-wrap gap-6">
            {RADIOS.map(({ nombre, valor }) => (
              <div key={nombre} className="text-center">
                <div
                  className="size-20 border-2 border-dashed"
                  style={{
                    borderRadius: `var(--radius-${nombre})`,
                    borderColor: 'var(--color-violet-400)',
                    background: 'var(--color-violet-100)',
                  }}
                />
                <div className="mt-2">
                  <Etiqueta>{nombre}</Etiqueta>
                </div>
                <div className="font-mono text-[10px] text-neutral-400">
                  {valor}
                </div>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion
          titulo="Tamaños de texto"
          descripcion="De xs a 9xl. Cada tamaño viene con su altura de línea por defecto."
        >
          <div className="space-y-4">
            {TEXTOS.map(({ nombre, valor }) => (
              <div key={nombre} className="flex items-baseline gap-4">
                <div className="w-16 shrink-0">
                  <Etiqueta>{nombre}</Etiqueta>
                </div>
                <div className="w-20 shrink-0 font-mono text-xs text-neutral-400">
                  {valor}
                </div>
                <div
                  className="truncate"
                  style={{ fontSize: `var(--text-${nombre})` }}
                >
                  Farito DS
                </div>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion
          titulo="Iconos"
          descripcion="Ocho iconos de Tabler Icons, la librería que usamos. Tiene más de 6.600."
        >
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {ICONOS.map(({ nombre, Icono }) => (
              <div
                key={nombre}
                className="flex flex-col items-center gap-2 rounded-lg border border-neutral-200 p-3 text-center dark:border-neutral-800"
              >
                <Icono size={28} stroke={1.5} aria-hidden="true" />
                <code className="font-mono text-[9px] leading-tight break-all text-neutral-500 dark:text-neutral-400">
                  {nombre}
                </code>
              </div>
            ))}
          </div>
        </Seccion>

        <Componentes />
      </main>
    </div>
  )
}
