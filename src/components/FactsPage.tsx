import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import BottomNav from '@/components/layout/BottomNav'

export const factsText = { fontSize: '15px', color: '#334155', lineHeight: 1.75, margin: '0 0 16px' } as const
export const factsH2 = { fontSize: '19px', fontWeight: 700, color: '#0f172a', margin: '28px 0 12px', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' } as const

export default function FactsPage({ bar, h1, children }: { bar: string; h1: string; children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', paddingBottom: '80px' }}>
      <header style={{ backgroundColor: '#0f3460', padding: '0 20px', height: '64px', display: 'flex', alignItems: 'center', gap: '16px', position: 'sticky', top: 0, zIndex: 50 }}>
        <Link href='/' aria-label='Home' style={{ width: '40px', height: '40px', minHeight: 0, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <ArrowLeft size={20} color='white' strokeWidth={2} />
        </Link>
        <span style={{ fontSize: '16px', fontWeight: 700, color: 'white' }}>{bar}</span>
      </header>
      <style>{'.facts p a,.facts li a{display:inline;min-height:0;color:#1e40af;text-decoration:underline}'}</style>
      <main className='facts' style={{ padding: '28px 20px 0', maxWidth: '680px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '0 0 16px', lineHeight: 1.25 }}>{h1}</h1>
        {children}
      </main>
      <BottomNav />
    </div>
  )
}
