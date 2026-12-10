// Categories that are published but not listed (cinema8-mcp PLAN decision 26): their pages open by link, and they are
// left out of the sidebar's top level, the home page's cards, the sitemap and llms.txt; each page says noindex to search
// engines (page.jsx), and its Markdown twin says it in a header (app/md).
//
// The MCP server category stays hidden for the pilot. At launch set MCP_SERVER_LISTED to true: that one line lists it
// everywhere (root _meta.js, folderMeta.js, sitemap.js, llms.txt, page.jsx).
export const MCP_SERVER_LISTED = false

export const HIDDEN_CATEGORIES = MCP_SERVER_LISTED ? [] : ['mcp-server']

/** Whether a page path (`/mcp-server/connect`, or its segments) belongs to a hidden category. */
export function isHiddenPath(path) {
  const first = (Array.isArray(path) ? path[0] : String(path).replace(/^\/+/, '').split('/')[0]) || ''
  return HIDDEN_CATEGORIES.includes(first)
}

/**
 * The page map without the hidden categories, for the theme's Layout: Nextra would otherwise put a hidden folder's
 * pages into the previous / next links of the pages around it, and send the whole map (titles and paths of the hidden
 * pages) with every page. A hidden category's own pages still render; their sidebar shows the listed categories.
 */
export function withoutHiddenCategories(pageMap) {
  if (!HIDDEN_CATEGORIES.length) return pageMap
  return pageMap
    .filter((item) => !('name' in item && HIDDEN_CATEGORIES.includes(item.name)))
    .map((item) => {
      if (!('data' in item) || 'name' in item) return item
      const data = { ...item.data }
      for (const name of HIDDEN_CATEGORIES) delete data[name]
      return { ...item, data }
    })
}
