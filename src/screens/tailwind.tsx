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

/** Shown in the index menu. */
export const title = 'Tailwind'

/**
 * Reference page for Tailwind's default values.
 *
 * Important: everything shown here comes from Tailwind, not from Farito DS.
 * Colours are painted by reading the CSS variables Tailwind publishes
 * (var(--color-red-500) and friends), so the page always shows what Tailwind
 * actually ships, with no values copied by hand.
 *
 * The visible copy stays in Spanish on purpose: it is product content, not code.
 */

const COLORS = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink',
  'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive',
  'mist', 'taupe',
] as const

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

// Tailwind builds spacing by multiplying --spacing (0.25rem) by the number.
const SPACING_STEPS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64] as const

const RADII = [
  { name: 'xs', value: '0.125rem' },
  { name: 'sm', value: '0.25rem' },
  { name: 'md', value: '0.375rem' },
  { name: 'lg', value: '0.5rem' },
  { name: 'xl', value: '0.75rem' },
  { name: '2xl', value: '1rem' },
  { name: '3xl', value: '1.5rem' },
  { name: '4xl', value: '2rem' },
] as const

const TEXT_SIZES = [
  { name: 'xs', value: '0.75rem' },
  { name: 'sm', value: '0.875rem' },
  { name: 'base', value: '1rem' },
  { name: 'lg', value: '1.125rem' },
  { name: 'xl', value: '1.25rem' },
  { name: '2xl', value: '1.5rem' },
  { name: '3xl', value: '1.875rem' },
  { name: '4xl', value: '2.25rem' },
  { name: '5xl', value: '3rem' },
  { name: '6xl', value: '3.75rem' },
  { name: '7xl', value: '4.5rem' },
  { name: '8xl', value: '6rem' },
  { name: '9xl', value: '8rem' },
] as const

// Each icon is a sample, the content of its section, not decoration: it gets a
// description in Spanish for screen readers (docs/accesibilidad.md, rule 4).
// The code name below it says which component it is, not what it shows.
const ICONS = [
  { name: 'IconPill', Icon: IconPill, alt: 'Pastilla' },
  { name: 'IconStethoscope', Icon: IconStethoscope, alt: 'Estetoscopio' },
  { name: 'IconCalendarEvent', Icon: IconCalendarEvent, alt: 'Calendario con un evento marcado' },
  { name: 'IconMicrophone', Icon: IconMicrophone, alt: 'Micrófono' },
  { name: 'IconNotes', Icon: IconNotes, alt: 'Notas' },
  { name: 'IconChartLine', Icon: IconChartLine, alt: 'Gráfico de líneas' },
  { name: 'IconEye', Icon: IconEye, alt: 'Ojo' },
  { name: 'IconDental', Icon: IconDental, alt: 'Diente' },
] as const

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-neutral-200 py-10 dark:border-neutral-800">
      <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        {title}
      </h2>
      <p className="mt-1 mb-6 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
        {description}
      </p>
      {children}
    </section>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
      {children}
    </code>
  )
}

export default function TailwindScreen() {
  return (
    <>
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

        <Section
          title="Paleta de color"
          description={`${COLORS.length} colores, cada uno con ${SHADES.length} escalones del 50 (el más claro) al 950 (el más oscuro).`}
        >
          <div className="space-y-3">
            {COLORS.map((color) => (
              <div key={color} className="flex items-center gap-4">
                <div className="w-20 shrink-0">
                  <Label>{color}</Label>
                </div>
                <div className="flex grow gap-1">
                  {SHADES.map((shade) => (
                    <div key={shade} className="flex-1">
                      <div
                        className="h-10 rounded-sm border border-black/5 dark:border-white/10"
                        style={{ background: `var(--color-${color}-${shade})` }}
                        title={`${color}-${shade}`}
                      />
                      <div className="mt-1 text-center font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
                        {shade}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Espaciado"
          description="Tailwind parte de una unidad base de 0.25rem (4px) y multiplica. El número de la clase es el multiplicador: p-4 son 4 × 0.25rem = 1rem."
        >
          <div className="space-y-2">
            {SPACING_STEPS.map((step) => (
              <div key={step} className="flex items-center gap-4">
                <div className="w-16 shrink-0">
                  <Label>{step}</Label>
                </div>
                <div className="w-20 shrink-0 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {step * 0.25}rem
                </div>
                <div
                  className="h-4 rounded-xs"
                  style={{
                    width: `calc(var(--spacing) * ${step})`,
                    background: 'var(--color-sky-500)',
                  }}
                />
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Radios"
          description="El redondeo de las esquinas, de xs a 4xl."
        >
          <div className="flex flex-wrap gap-6">
            {RADII.map(({ name, value }) => (
              <div key={name} className="text-center">
                <div
                  className="size-20 border-2 border-dashed"
                  style={{
                    borderRadius: `var(--radius-${name})`,
                    borderColor: 'var(--color-violet-400)',
                    background: 'var(--color-violet-100)',
                  }}
                />
                <div className="mt-2">
                  <Label>{name}</Label>
                </div>
                <div className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Tamaños de texto"
          description="De xs a 9xl. Cada tamaño viene con su altura de línea por defecto."
        >
          <div className="space-y-4">
            {TEXT_SIZES.map(({ name, value }) => (
              <div key={name} className="flex items-baseline gap-4">
                <div className="w-16 shrink-0">
                  <Label>{name}</Label>
                </div>
                <div className="w-20 shrink-0 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {value}
                </div>
                <div
                  className="truncate"
                  style={{ fontSize: `var(--text-${name})` }}
                >
                  Farito DS
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Iconos"
          description="Ocho iconos de Tabler Icons, la librería que usamos. Tiene más de 6.600."
        >
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {ICONS.map(({ name, Icon, alt }) => (
              <div
                key={name}
                className="flex flex-col items-center gap-2 rounded-lg border border-neutral-200 p-3 text-center dark:border-neutral-800"
              >
                <Icon size={28} stroke={1.5} role="img" aria-label={alt} />
                <code className="font-mono text-[9px] leading-tight break-all text-neutral-500 dark:text-neutral-400">
                  {name}
                </code>
              </div>
            ))}
          </div>
      </Section>
    </>
  )
}
