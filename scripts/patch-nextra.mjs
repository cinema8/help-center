// nextra-theme-docs 4.6.1 + zod >= 4.6 compatibility patch.
//
// Layout takes `children` out of its props and validates the rest against
// LayoutPropsSchema, where `children` is a required key. zod up to 4.5 let a
// missing key through when its schema accepts undefined; zod 4.6 rejects it, so
// every page fails with "expected nonoptional, received undefined → at children".
// zod >= 4.6.6 is needed for GHSA-mrhx-c7xc-m3w5 and nextra has no release that
// fixes this, so the key is made optional here (as zod 4.5 treated it).
//
// Runs before `dev` and `build`; it is idempotent and stops the build if the file
// is not the one this patch was written for (e.g. after a nextra upgrade).
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// the package does not export its package.json, so it is found from the project root
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkgDir = join(root, 'node_modules', 'nextra-theme-docs')
const { version } = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))
const file = join(pkgDir, 'dist', 'schemas.js')

const ORIGINAL = '  children: reactNode,\n'
const PATCHED = '  children: reactNode.optional(),\n'

const src = readFileSync(file, 'utf8')

if (src.includes(PATCHED)) {
  console.log(`[patch-nextra] nextra-theme-docs@${version}: already patched`)
} else if (src.split(ORIGINAL).length === 2) {
  writeFileSync(file, src.replace(ORIGINAL, PATCHED))
  console.log(`[patch-nextra] nextra-theme-docs@${version}: Layout children made optional`)
} else {
  console.error(
    `[patch-nextra] nextra-theme-docs@${version}: ${file} is not what this patch expects.\n` +
      'Check whether the new nextra version still needs it (see the comment in scripts/patch-nextra.mjs).'
  )
  process.exit(1)
}
