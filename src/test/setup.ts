import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// jsdom does not always expose crypto.randomUUID, which App uses for new IDs.
if (!globalThis.crypto) {
  Object.defineProperty(globalThis, 'crypto', {
    configurable: true,
    value: {},
  })
}

if (!globalThis.crypto.randomUUID) {
  let counter = 0
  Object.defineProperty(globalThis.crypto, 'randomUUID', {
    configurable: true,
    value: () => `test-id-${++counter}`,
  })
}

afterEach(() => {
  cleanup()
})
