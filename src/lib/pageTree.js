// The help center's pages as a list, from Nextra's page map: what llms.txt is generated from (cinema8-mcp PLAN decision
// 33). Hidden pages are left out: a page or folder its _meta file marks `display: 'hidden'`, and the categories that are
// published but not listed (launch.js).
import { getPageMap } from 'nextra/page-map'
import { isHiddenPath } from './launch'

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://help.cinema8.com'

/** The meta of a folder's children (the `{ data }` item normalizePageMap puts first). */
function metaOf(children) {
  const m = children.find((c) => c && 'data' in c && !('name' in c))
  return (m && m.data) || {}
}

function walk(children, out, category) {
  const meta = metaOf(children)
  for (const item of children) {
    if (!item || !('name' in item) || !item.route) continue
    if (meta[item.name]?.display === 'hidden' || item.display === 'hidden') continue
    if (isHiddenPath(item.route)) continue
    const fm = item.frontMatter || {}
    const page = { route: item.route, title: item.title || fm.title || item.name, description: fm.description || '', category }
    if ('children' in item) {
      // a folder: its own page when its index says asIndexPage, then its pages
      if (item.frontMatter) out.push({ ...page, isIndex: true })
      walk(item.children, out, category || { route: item.route, title: page.title })
    } else if (item.name !== 'index' || item.route !== '/') {
      out.push(page)
    }
  }
}

/** Every listed page: `{ route, title, description, category: { route, title } | undefined, isIndex? }`, in sidebar order. */
export async function listedPages() {
  const out = []
  walk(await getPageMap(), out, undefined)
  return out
}
