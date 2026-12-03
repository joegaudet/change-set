// Checks that the Ember Workbench footer of docs/site is current with workbench-footer.json and
// with the copy of the kit in scripts/workbench-footer/. To fix a failure, run
// `node scripts/workbench-footer/footer.mjs`. Vitest runs it with the rest of `npm test`.
import { fileURLToPath } from 'node:url'
import { test } from 'vitest'
import assert from 'node:assert/strict'
import { check } from './workbench-footer/footer.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))

test('the Workbench footer is current', () => {
  assert.deepEqual(check(root), [])
})
