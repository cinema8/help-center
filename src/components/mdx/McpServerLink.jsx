// A link from a page outside the MCP server category into it (cinema8-mcp PLAN decision 26): a link while the category
// is listed, its words alone while it is hidden for the pilot (src/lib/launch.js), so no listed page leads to it.
//   <McpServerLink>Cinema8 MCP server</McpServerLink>          → /mcp-server
//   <McpServerLink to="/mcp-server/connect">connect</McpServerLink>
// Markdown twins render it the same way (src/lib/markdownTwin.js); scripts/check-hidden-links.mjs refuses a plain link.
// <McpServerOnly> holds words around such a link that make no sense without it (they are left out while hidden).
import { useMDXComponents } from '../../../mdx-components'
import { isHiddenPath } from '@lib/launch'

export default function McpServerLink({ to = '/mcp-server', children }) {
  if (isHiddenPath(to)) return <>{children}</>
  const A = useMDXComponents().a
  return <A href={to}>{children}</A>
}

/** Words that only make sense while the category is listed (a "See …" sentence around a link): nothing while hidden. */
export function McpServerOnly({ to = '/mcp-server', children }) {
  return isHiddenPath(to) ? null : <>{children}</>
}
