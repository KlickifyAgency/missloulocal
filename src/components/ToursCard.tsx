import Link from 'next/link'
import { LET } from '@/lib/tours'

const btn = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px', padding: '12px 18px', fontSize: '14px', fontWeight: 700, textDecoration: 'none', minHeight: '44px', boxSizing: 'border-box' } as const

export default function ToursCard() {
  return (
    <aside aria-label='Guided tours in Natchez' style={{ backgroundColor: '#0f3460', borderRadius: '20px', padding: '22px 20px', marginBottom: '32px', color: 'white' }}>
      <h2 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 8px', color: 'white' }}>Want a guide? Book with Little Easy Tours</h2>
      <p style={{ fontSize: '14px', lineHeight: 1.65, margin: '0 0 14px', color: 'rgba(255,255,255,0.88)' }}>
        Mansion tours, private tours in English or Spanish, and ghost tours, from {LET.address}.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
        <a href={LET.book} target='_blank' rel='noopener' style={{ ...btn, backgroundColor: '#e94560', color: 'white' }}>See dates and book</a>
        <a href={'tel:' + LET.tel} style={{ ...btn, border: '1px solid rgba(255,255,255,0.5)', color: 'white' }}>Call {LET.phone}</a>
        <Link href='/tours' style={{ ...btn, color: 'white', textDecoration: 'underline' }}>Compare tours</Link>
      </div>
      <p style={{ fontSize: '12px', margin: 0, color: 'rgba(255,255,255,0.75)' }}>{LET.disclosure}</p>
    </aside>
  )
}
