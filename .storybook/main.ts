import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  // Stories live next to the component they document. Status.mdx is the one
  // exception: it documents the whole set, not a single component.
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
}

export default config
