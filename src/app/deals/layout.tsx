import type { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

// An empty deals page is a soft 404 for Google, so it is only indexable while there is a live deal.
export async function generateMetadata(): Promise<Metadata> {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })
  const { data } = await supabase.from('deals').select('id').eq('is_active', true).or('expires_at.is.null,expires_at.gte.' + new Date().toISOString()).limit(1)
  return {
    title: { absolute: 'Deals in Natchez, MS from Local Businesses' },
    description: 'Current deals and coupons from local businesses in Natchez, MS and Vidalia, LA.',
    alternates: { canonical: 'https://www.missloulocal.com/deals' },
    ...(!data?.length && { robots: { index: false, follow: true } }),
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
