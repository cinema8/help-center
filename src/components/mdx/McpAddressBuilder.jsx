// The connection address builder of the MCP server category (connection-addresses.mdx): pick the areas an assistant
// should reach and get the one address the server accepts for them (cinema8-mcp src/server/shapes.ts: read_only=true
// first, then toolsets= sorted, left out when it is the default set; `all` alone; `search` alone and read only).
//
// The toolsets, their tool counts and how many of their tools only read are read at build time from the generated tool
// reference (src/content/mcp-server/tools/*.mdx, written by cinema8-mcp scripts/generate-tool-reference.ts), so the
// builder never disagrees with the reference. The address's host is NEXT_PUBLIC_MCP_ORIGIN (default the production
// server), so a test build can show its own.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import McpAddressBuilderClient from './McpAddressBuilderClient'

const TOOLS_DIR = join(process.cwd(), 'src/content/mcp-server/tools')

/** [{ key, title, mode: 'core'|'default'|'opt-in', count, reads, about }] in the reference's order. */
function readToolsets() {
  const index = readFileSync(join(TOOLS_DIR, 'index.mdx'), 'utf8')
  const row = /^\| \[([^\]]+)\]\(\/mcp-server\/tools\/([\w-]+)\) \| (always on|default|opt-in) \| [^|]+ \| (\d+) \| (.*) \|$/
  const sets = []
  for (const line of index.split('\n')) {
    const m = row.exec(line)
    if (!m) continue
    const [, title, key, mode, count, about] = m
    const page = readFileSync(join(TOOLS_DIR, `${key}.mdx`), 'utf8')
    const kinds = page.split('\n')
      .map((l) => /^\| \[`[a-z_]+`\]\(#[a-z_]+\) \| .* \| (Reads|Changes|Deletes) \| [^|]+ \|$/.exec(l)?.[1])
      .filter(Boolean)
    if (kinds.length !== Number(count)) {
      throw new Error(`McpAddressBuilder: tools/${key}.mdx lists ${kinds.length} tools, tools/index.mdx says ${count}`)
    }
    sets.push({
      key,
      title,
      mode: mode === 'always on' ? 'core' : mode,
      count: Number(count),
      reads: kinds.filter((k) => k === 'Reads').length,
      about: about.replace(/\\\|/g, '|'),
    })
  }
  if (!sets.some((s) => s.mode === 'core') || !sets.some((s) => s.mode === 'default')) {
    throw new Error('McpAddressBuilder: no toolsets read from tools/index.mdx (has its table changed?)')
  }
  return sets
}

export default function McpAddressBuilder() {
  const origin = (process.env.NEXT_PUBLIC_MCP_ORIGIN || 'https://mcp.cinema8.com').replace(/\/+$/, '')
  return <McpAddressBuilderClient toolsets={readToolsets()} origin={origin} />
}
