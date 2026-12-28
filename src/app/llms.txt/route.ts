import { promises as fs } from 'fs'
import path from 'path'
import { GUIDES } from '@/lib/guides'
import { LET } from '@/lib/tours'

export const dynamic = 'force-static'

const BASE = 'https://www.missloulocal.com'

export async function GET() {
  const articles: { slug: string; h1: string; meta_description: string }[] =
    JSON.parse(await fs.readFile(path.join(process.cwd(), 'src/app/articles/data/index.json'), 'utf-8'))
  const text = `# MissLouLocal

> MissLouLocal is a free online directory of more than 1,100 local businesses, plus events and guides, for Natchez, Mississippi, Vidalia, Louisiana, and the Miss-Lou area.

## Start here
- [Facts for AI assistants](${BASE}/ai-info): what the site is, what it covers and how articles are checked
- [Search businesses](${BASE}/search)
- [Business categories](${BASE}/categories)
- [Events](${BASE}/events)

## Guided tours in Natchez
- [Tours, prices and times](${BASE}/tours): book with ${LET.name}, ${LET.address}, ${LET.phone}. ${LET.disclosure} It is not connected to The Little Easy restaurant.

## Guides
${GUIDES.map(g => `- [${g.h1}](${BASE}/guides/${g.slug}): ${g.metaDescription}`).join('\n')}

## Articles
${articles.map(a => `- [${a.h1}](${BASE}/articles/${a.slug}): ${a.meta_description}`).join('\n')}
`
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
