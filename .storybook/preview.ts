// This file runs in the browser, inside the Storybook preview, so it needs the
// DOM types that the rest of the .storybook config (run by Node) leaves out.
/// <reference lib="dom" />

import type { Preview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'

// Tailwind, so the components look in Storybook exactly as they do in the app.
import '../src/index.css'

// Gives the Storybook canvas the app's light/dark surface.
import './preview.css'

// The components follow the operating system's light/dark setting (their
// tokens change with prefers-color-scheme), so the Docs pages follow it too.
// Otherwise a dark-mode badge lands on a white Docs page: a mix that never
// happens in the app. Read when Storybook loads: after changing the system
// setting, reload the page.
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

const preview: Preview = {
  parameters: {
    docs: { theme: prefersDark ? themes.dark : themes.light },
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    // Accessibility is a requirement, not a polish (AGENTS.md): every
    // violation axe finds in a story counts as an error, not a to-do.
    a11y: { test: 'error' },
  },
}

export default preview
