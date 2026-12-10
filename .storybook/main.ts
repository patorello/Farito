import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  // Stories live next to the component they document. Status.mdx is the one
  // exception: it documents the whole set, not a single component.
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  // addon-a11y runs axe on every story and lists what fails in the
  // Accessibility panel (docs/accesibilidad.md).
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  // Sidebar order. In Storybook 11 this lives here: the storySort option in
  // preview.ts is no longer read, and ignoring it raises no warning.
  // Foundations before the components built on them, and the primitive pages
  // in reading order rather than alphabetical order.
  storySorts: [
    {
      order: [
        'Estado',
        'Fundamentos',
        ['Primitivos', ['Introducción', 'Color', 'Espaciado', 'Radios', 'Tipografía', 'Bordes', 'Sombras', 'Breakpoints'], 'Semánticos'],
        'Components',
      ],
    },
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
}

export default config
