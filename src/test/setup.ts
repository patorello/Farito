/**
 * Runs before every logic test (npm test, vite.config.ts).
 */
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Each test starts from an empty page.
afterEach(cleanup)

// jsdom, the simulated browser the tests run in, has no showModal() or close()
// on <dialog>. These stand-ins do only what Dialog's logic relies on: open sets
// the open attribute, close removes it and fires the close event. Everything
// else a real modal does (focus moving in and back, Esc, the page behind being
// unusable) is the browser's job, and it is tested in Storybook, in a real
// browser.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    if (!this.hasAttribute('open')) return
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
}
