// llms.txt (llmstxt.org; cinema8-mcp PLAN decision 33), generated from the page tree at build time: one section per
// category, each page as a link to its Markdown twin with its description. Hidden pages and the categories published but
// not listed (src/lib/launch.js) are left out.
import { SITE_URL, listedPages } from '@lib/pageTree'

export const dynamic = 'force-static'

const twin = (route) => new URL(`${route === '/' ? '/index' : route}.md`, SITE_URL).toString()
const oneLine = (s) => String(s || '').replace(/\s+/g, ' ').trim()

export async function GET() {
  const pages = await listedPages()
  const lines = [
    '# Cinema8 Help Center',
    '',
    '> Official help for Cinema8, the video hosting and interactive video platform: creating and editing interactive videos, '
      + 'hosting and sharing them, analytics, integrations, developer APIs, and accounts and billing.',
    '',
    `Every page is also available as Markdown at its address with \`.md\` appended, as linked below. Sitemap: ${new URL('/sitemap.xml', SITE_URL)}`,
  ]
  let section = null
  for (const p of pages) {
    const name = p.category ? p.category.title : p.title
    if (name !== section) {
      section = name
      lines.push('', `## ${name}`, '')
    }
    const desc = oneLine(p.description)
    lines.push(`- [${oneLine(p.title)}](${twin(p.route)})${desc ? `: ${desc}` : ''}`)
  }
  return new Response(`${lines.join('\n')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
