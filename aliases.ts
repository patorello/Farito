/**
 * Import aliases, shared by Vite (vite.config.ts) and Storybook
 * (.storybook/main.ts) so both resolve them the same way. TypeScript has its
 * own copy in tsconfig.app.json ("paths"), because it cannot read this file:
 * if one changes, the other changes in the same PR.
 *
 *   import { Button } from '@/components'
 *
 * '/src' is read from the project root, which is how Vite resolves a path
 * that starts with a slash. Written that way, this file needs nothing from
 * Node to work out where the folder is.
 */
export const aliases = {
  '@': '/src',
}
