import type { Preview } from '@storybook/react-vite'

// Tailwind, so the components look in Storybook exactly as they do in the app.
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    options: {
      storySort: {
        order: ['Estado', 'Components'],
      },
    },
  },
}

export default preview
