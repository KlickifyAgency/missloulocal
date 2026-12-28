import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'
import { GUIDES } from '@/lib/guides'
import { promises as fs } from 'fs'
import path from 'path'

// Refresh from the database every hour; without this the build reuses old query results.
export const revalidate = 3600

const BASE = 'https://www.missloulocal.com'

const STATIC_PAGES: MetadataRoute.Sitemap = [
  { url: BASE,                         lastModified: new Date(), changeFrequency: 'daily',   priority: 1.0 },
  { url: BASE + '/tours',              lastModified: new Date('2026-12-28'), changeFrequency: 'monthly', priority: 0.9 },
  { url: BASE + '/ai-info',            lastModified: new Date('2026-12-28'), changeFrequency: 'monthly', priority: 0.5 },
  { url: BASE + '/guides',             lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.9 },
  { url: BASE + '/categories',         lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.9 },
  { url: BASE + '/events',             lastModified: new Date(), changeFrequency: 'daily',   priority: 0.8 },
  { url: BASE + '/near-me',            lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.7 },
  { url: BASE + '/farmers-market',     lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.7 },
  { url: BASE + '/yard-sales',         lastModified: new Date(), changeFrequency: 'daily',   priority: 0.6 },
  { url: BASE + '/find-my-pet',        lastModified: new Date(), changeFrequency: 'daily',   priority: 0.6 },
  { url: BASE + '/search',             lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.6 },
  { url: BASE + '/add-business',       lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
  { url: BASE + '/about',              lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
]

const CATEGORY_SLUGS = [
  'restaurants-food', 'medical-health', 'home-services', 'auto-services',
  'shopping-retail', 'personal-care', 'legal-financial', 'real-estate-hotels',
  'churches-faith', 'arts-education', 'tours-attractions', 'pet-services',
  'walking-downtown', 'funeral-services', 'fitness-wellness', 'pharmacy',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  )

  const { data: businesses } = await supabase
    .from('businesses')
    .select('slug, updated_at')
    .eq('is_active', true)
    .order('updated_at', { ascending: false })

  const categoryPages: MetadataRoute.Sitemap = CATEGORY_SLUGS.map(slug => ({
    url: BASE + '/category/' + slug,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const businessPages: MetadataRoute.Sitemap = (businesses ?? []).map(b => ({
    url: BASE + '/business/' + b.slug,
    lastModified: new Date(b.updated_at),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const guidePages: MetadataRoute.Sitemap = GUIDES.map(g => ({
    url: BASE + '/guides/' + g.slug,
    lastModified: new Date(g.verifiedAt || g.publishedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  let articleIndex: { slug: string; published_at: string; verified_at?: string }[] = []
  try {
    const indexPath = path.join(process.cwd(), 'src/app/articles/data/index.json')
    articleIndex = JSON.parse(await fs.readFile(indexPath, 'utf-8'))
  } catch {}

  const articlePages: MetadataRoute.Sitemap = [
    { url: BASE + '/articles', lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    ...articleIndex.map(a => ({
      url: BASE + '/articles/' + a.slug,
      lastModified: new Date(a.verified_at || a.published_at),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ]

  return [...STATIC_PAGES, ...guidePages, ...articlePages, ...categoryPages, ...businessPages]
}
