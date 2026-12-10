// Fails the build when a page or component outside a hidden category links into it (cinema8-mcp PLAN decision 26: the
// MCP server category is published but not listed for the pilot; src/lib/launch.js). A link from elsewhere into a hidden
// category is written <McpServerLink>, which renders only its words while the category is hidden. Runs before `build`;
// with every category listed it has nothing to check.
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
// launch.js is an ES module in a package without "type": the switch is read from its own text, as a module of its own
const { HIDDEN_CATEGORIES } = await import(`data:text/javascript,${encodeURIComponent(readFileSync(join(root, 'src/lib/launch.js'), 'utf8'))}`)
const SCAN = ['src', 'public']
const TEXT = /\.(mdx?|jsx?|tsx?|mjs|txt|json|xml|html)$/

function files(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) files(p, out)
    else if (TEXT.test(e.name)) out.push(p)
  }
  return out
}

const problems = []
for (const cat of HIDDEN_CATEGORIES) {
  const own = join(root, 'src/content', cat) + '/'
  const esc = cat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  // a Markdown link, an href in JSX or an object, or the category's absolute address
  const link = new RegExp(`\\]\\(\\s*(?:https?://help\\.cinema8\\.com)?/${esc}(?=[/#?)\\s.]|$)|href\\s*[:=]\\s*\\{?\\s*["'\`]/${esc}(?=[/#?"'\`]|$)|help\\.cinema8\\.com/${esc}(?=[/#?"'\`)\\s.]|$)`)
  for (const f of SCAN.flatMap((d) => files(join(root, d)))) {
    if (f.startsWith(own)) continue
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      if (link.test(line)) problems.push(`${relative(root, f)}:${i + 1}: links to the hidden category /${cat}; use <McpServerLink>`)
    })
  }
}
if (problems.length) {
  console.error(`[check-hidden-links] ${problems.length} link(s) into a hidden category (src/lib/launch.js):\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log(`[check-hidden-links] no page links into a hidden category (${HIDDEN_CATEGORIES.join(', ') || 'none hidden'})`)
