import type { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'
import ToursCard from '@/components/ToursCard'
import EventsList from './EventsList'

export const dynamic = 'force-dynamic'

const URL = 'https://www.missloulocal.com/events'
export const metadata: Metadata = {
  title: { absolute: 'Events in Natchez, MS: Dates, Times and Places' },
  description: 'Upcoming events in Natchez, MS and the Miss-Lou area, with dates, times and places: the farmers market, pilgrimage home tours, festivals and more.',
  alternates: { canonical: URL },
}

export default async function EventsPage() {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } })
  const now = new Date()
  const { data } = await supabase
    .from('events')
    .select('id, title, description, location, starts_at, ends_at, ticket_url, is_featured')
    .eq('is_active', true)
    .gte('ends_at', now.toISOString())
    .order('starts_at', { ascending: true })
  const events = data ?? []
  // Ongoing events carry a synthetic start time, so only future ones are described to search engines.
  const ld = events.filter(e => new Date(e.starts_at) > now).map(e => ({
    '@context': 'https://schema.org', '@type': 'Event', name: e.title, startDate: e.starts_at, endDate: e.ends_at, url: e.ticket_url || URL,
    ...(e.description && { description: e.description }),
    location: { '@type': 'Place', name: e.location || 'Natchez', address: { '@type': 'PostalAddress', addressLocality: 'Natchez', addressRegion: 'MS', addressCountry: 'US' } },
  }))
  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <EventsList events={events} now={now.toISOString()}><ToursCard /></EventsList>
    </>
  )
}
