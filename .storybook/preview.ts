import type { Preview } from '@storybook/react-vite'

// Tailwind, so the components look in Storybook exactly as they do in the app.
import '../src/index.css'

// Gives the Storybook canvas the app's light/dark surface.
import './preview.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    // Accessibility is a requirement, not a polish (AGENTS.md): every
    // violation axe finds in a story counts as an error, not a to-do.
    a11y: { test: 'error' },
  },
}

export default preview
