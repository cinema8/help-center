// app/[[...mdxPath]]/page.jsx
import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { useMDXComponents as getMDXComponents } from '../../../mdx-components'
import { notFound } from 'next/navigation'
import { isHiddenPath } from '@lib/launch'

export const generateStaticParams = generateStaticParamsFor('mdxPath')

const OG = 'https://static-01.cinema8.com/gallery/19500/8cbb3795-ba34-4971-a86d-fe6f72bd4856/logo.webp'
const OG_ALT = 'Cinema8 Logo'
const RESERVED = ['.well-known', 'api', '_next']

export async function generateMetadata(props) {
  const params = await props.params
  const slug = Array.isArray(params.mdxPath) ? params.mdxPath : []

  // Remove reserved paths and JSON files from the slug to prevent conflicts with Next.js routing
  if (slug[0] && (RESERVED.includes(slug[0]) || slug[0].endsWith('.json'))) {
    notFound()
  }

  try {
    const { metadata } = await importPage(slug)

    const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://help.cinema8.com'
    const isIndex = slug.length === 0 || (slug.length === 1 && (slug[0] === '' || slug[0] === 'index'))
    const pathname = isIndex ? '/' : `/${slug.join('/')}`
    const url = new URL(pathname, base).toString()

    // every page has a Markdown twin at the same path + .md (app/md, middleware.js); a hidden category's pages are noindex
    const markdown = new URL(isIndex ? '/index.md' : `${pathname}.md`, base).toString()
    return {
      ...metadata,
      ...(isHiddenPath(slug) ? { robots: { index: false, follow: false } } : {}),
      alternates: {
        ...(metadata?.alternates || {}),
        canonical: url,
        types: { ...(metadata?.alternates?.types || {}), 'text/markdown': markdown },
      },
      openGraph: {
        ...(metadata?.openGraph ?? {}),
        url,
        images: [{ url: OG, width: 1200, height: 630, alt: OG_ALT, type: 'image/webp' }],
      },
      twitter: {
        card: 'summary_large_image',
        images: [{ url: OG, alt: OG_ALT }],
        ...(metadata?.twitter ?? {}),
      },
    }
  } catch {
    notFound()
  }
}

const Wrapper = getMDXComponents().wrapper

export default async function Page(props) {
  const params = await props.params
  const slug = Array.isArray(params.mdxPath) ? params.mdxPath : []

  // Rezerv yolları dışla
  if (slug[0] && (RESERVED.includes(slug[0]) || slug[0].endsWith('.json'))) {
    notFound()
  }

  try {
    const result = await importPage(slug)
    // no "Last updated on": the date Nextra reads from git is the same old day on every page
    const { default: MDXContent, toc, metadata: { timestamp: _timestamp, ...metadata } } = result
    return (
      <Wrapper toc={toc} metadata={metadata}>
        <MDXContent {...props} params={params} />
      </Wrapper>
    )
  } catch {
    notFound()
  }
}
