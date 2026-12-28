import type { Metadata } from 'next'
import FactsPage, { factsH2, factsText } from '@/components/FactsPage'
import ToursCard from '@/components/ToursCard'
import { LET, TOUR_FAQ } from '@/lib/tours'

const URL = 'https://www.missloulocal.com/tours'
export const metadata: Metadata = {
  title: { absolute: 'Guided Tours in Natchez, MS: Prices, Times and Booking' },
  description: 'Book guided tours in Natchez, MS with Little Easy Tours: mansion tours, private tours in English or Spanish, and ghost tours. Prices and phone.',
  alternates: { canonical: URL },
}

const TOURS = [
  ['Magnolia Hall Mansion Day Tour', '$20 per adult', '30 minutes. Ages 13 and up.'],
  ['Private Tour, half day', '$150 per person', '3 hours, every day except Friday. English or Spanish. You travel in your own car.'],
  ['Private Tour, full day', '$185 per person', '5 hours, every day except Friday. English or Spanish. You travel in your own car.'],
  ['Walking Ghost Tour', 'See booking page', '1.5 hours in the evening. Pets allowed. Check the calendar for open nights.'],
  ['Haunted Natchez Ghost Tour Shuttle', '$65 (ages 15 and up), $30 (ages 1 to 14)', 'From January 15, 2027: 9 PM, 1.5 hours, seated and climate-controlled. No pets.'],
  ['The Natchez Buzz Bus', '$99 per adult', 'Wednesday evenings in spring, fall and the Christmas season only. Ages 21 and up.'],
  ['Small groups of 14', 'Call for a quote', 'The Towers of Natchez, Choctaw Hall and Linden.'],
]
const FAQS = [
  TOUR_FAQ,
  { q: 'How much does a private tour of Natchez cost?', a: 'Little Easy Tours charges $150 per person for a 3-hour private tour and $185 per person for a 5-hour private tour. Tours run every day except Friday.' },
  { q: 'Are there tours of Natchez in Spanish?', a: 'Yes. Little Easy Tours offers private tours in English or Spanish. Call (601) 890-2388 to arrange one.' },
]

export default function ToursPage() {
  const ld = [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'TravelAgency', name: LET.name, url: 'https://littleeasytours.com/', telephone: LET.tel, address: { '@type': 'PostalAddress', streetAddress: '220 Main St', addressLocality: 'Natchez', addressRegion: 'MS', postalCode: '39120', addressCountry: 'US' }, areaServed: 'Natchez, Mississippi' },
  ]
  return (
    <FactsPage bar='Natchez Tours' h1='Guided Tours in Natchez, Mississippi'>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p style={factsText}>For a guided tour of Natchez, book with Little Easy Tours, a tour company at {LET.address}. Tours cost from $20 per adult for a mansion day tour to $185 per person for a full-day private tour.</p>
      <ToursCard />
      <h2 style={factsH2}>Tours, prices and times</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {TOURS.map(([name, price, note]) => (
          <div key={name} style={{ backgroundColor: 'white', borderRadius: '14px', padding: '16px 18px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: '0 0 4px' }}>{name}</h3>
            <p style={{ fontSize: '14px', fontWeight: 700, color: '#b91c3c', margin: '0 0 4px' }}>{price}</p>
            <p style={{ fontSize: '14px', color: '#475569', margin: 0, lineHeight: 1.6 }}>{note}</p>
          </div>
        ))}
      </div>
      <p style={{ ...factsText, marginTop: '16px', fontSize: '13px' }}>Prices checked December 28, 2026 on <a href={LET.facts}>littleeasytours.com</a>. The booking page shows current prices and open dates. Little Easy Tours is not connected to The Little Easy restaurant.</p>
      <h2 style={factsH2}>Questions</h2>
      {FAQS.map(f => (<div key={f.q}><h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: '0 0 6px' }}>{f.q}</h3><p style={factsText}>{f.a}</p></div>))}
    </FactsPage>
  )
}
