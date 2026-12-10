// Markdown twins (cinema8-mcp PLAN decision 33, llmstxt.org): every page is also served as Markdown at its own address
// with `.md` appended (`/mcp-server/connect.md`, the home page at `/index.md`); src/middleware.js rewrites those addresses
// here. The text is the page's own source as Nextra compiles it (`sourceCode`), without its frontmatter, imports and MDX
// comments. Pages link their twin with <link rel="alternate" type="text/markdown"> (page.jsx).
import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { isHiddenPath } from '@lib/launch'
import { SITE_URL } from '@lib/pageTree'
import { toMarkdown } from '@lib/markdownTwin'

const pageParams = generateStaticParamsFor('mdxPath')

export const dynamic = 'force-static'
export const dynamicParams = false

const segmentsOf = (mdxPath) => (mdxPath.length === 1 && mdxPath[0] === '' ? [] : mdxPath)

export async function generateStaticParams() {
  return (await pageParams()).map(({ mdxPath }) => {
    const segs = segmentsOf(mdxPath)
    return { slug: segs.length ? segs : ['index'] }
  })
}

export async function GET(_request, { params }) {
  const { slug } = await params
  const segs = slug.length === 1 && slug[0] === 'index' ? [] : slug
  const known = (await pageParams()).some(({ mdxPath }) => segmentsOf(mdxPath).join('/') === segs.join('/'))
  if (!known) return new Response('Not found\n', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const page = await importPage(segs)
  const canonical = new URL(segs.length ? `/${segs.join('/')}` : '/', SITE_URL).toString()
  const headers = {
    'content-type': 'text/markdown; charset=utf-8',
    link: `<${canonical}>; rel="canonical"`,
    ...(isHiddenPath(segs) ? { 'x-robots-tag': 'noindex' } : {}),
  }
  return new Response(toMarkdown(String(page.sourceCode ?? ''), page.metadata?.title), { headers })
}
