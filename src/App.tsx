import { useSyncExternalStore, type ComponentType } from 'react'

/**
 * Index of screens.
 *
 * Screens are picked up automatically from src/screens/: drop a file there and
 * it shows up in the menu with its own address. Nothing to register by hand,
 * so the menu can never fall out of step with the folder.
 *
 * Each screen file exports a default component and a `title` string.
 *
 * Routing is done with the address hash (#/before) rather than a router
 * library: it needs no dependency and no server configuration.
 *
 * The visible copy stays in Spanish: it is product content, not code.
 */

interface ScreenModule {
  default: ComponentType
  title?: string
}

const MODULES = import.meta.glob<ScreenModule>('./screens/*.tsx', {
  eager: true,
})

interface Screen {
  slug: string
  title: string
  Component: ComponentType
}

const SCREENS: Screen[] = Object.entries(MODULES)
  .map(([path, module]) => {
    const slug = path.replace('./screens/', '').replace('.tsx', '')
    return {
      slug,
      title: module.title ?? slug,
      Component: module.default,
    }
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'es'))

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function readHash() {
  return window.location.hash || '#/'
}

function Index() {
  return (
    <>
      <header>
        <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase dark:text-neutral-400">
          Farito DS
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">Pantallas</h1>
        <p className="mt-4 max-w-2xl text-neutral-600 dark:text-neutral-400">
          Cada pantalla vive en <code className="font-mono text-sm">src/screens/</code> y
          tiene su propia dirección. Añadí un archivo ahí y aparece solo en
          este menú.
        </p>
      </header>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {SCREENS.map((screen) => (
          <li key={screen.slug}>
            <a
              href={'#/' + screen.slug}
              className="block rounded-xl border border-neutral-200 p-5 transition-colors hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:outline-blue-400"
            >
              <span className="block font-semibold text-neutral-900 dark:text-neutral-100">
                {screen.title}
              </span>
              <code className="mt-1 block font-mono text-xs text-neutral-500 dark:text-neutral-400">
                #/{screen.slug}
              </code>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

function NotFound({ slug }: { slug: string }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">No hay ninguna pantalla aquí</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        La dirección <code className="font-mono text-sm">#/{slug}</code> no
        corresponde a ningún archivo de{' '}
        <code className="font-mono text-sm">src/screens/</code>.
      </p>
      <a
        href="#/"
        className="mt-4 inline-block text-sm font-medium text-blue-600 underline underline-offset-4 dark:text-blue-400"
      >
        Volver al índice
      </a>
    </div>
  )
}

export default function App() {
  const hash = useSyncExternalStore(subscribeToHash, readHash, readHash)
  const slug = hash.replace(/^#\/?/, '')
  const current = SCREENS.find((screen) => screen.slug === slug)

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <nav className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-1 px-6 py-3">
          <a
            href="#/"
            className={
              'rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400 ' +
              (slug === ''
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800')
            }
          >
            Índice
          </a>
          {SCREENS.map((screen) => (
            <a
              key={screen.slug}
              href={'#/' + screen.slug}
              aria-current={screen.slug === slug ? 'page' : undefined}
              className={
                'rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400 ' +
                (screen.slug === slug
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                  : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800')
              }
            >
              {screen.title}
            </a>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {slug === '' ? (
          <Index />
        ) : current ? (
          <current.Component />
        ) : (
          <NotFound slug={slug} />
        )}
      </main>
    </div>
  )
}
