// A page's Markdown twin (`/mcp-server/connect.md`, `/index.md`) is served by the route handler in app/md
// (cinema8-mcp PLAN decision 33); a `.md` address is rewritten there, every other request goes on as it came.
import { NextResponse } from 'next/server'

export function middleware(request) {
  const url = request.nextUrl.clone()
  url.pathname = `/md${url.pathname.slice(0, -'.md'.length)}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next/|md/).+\\.md)'],
}
