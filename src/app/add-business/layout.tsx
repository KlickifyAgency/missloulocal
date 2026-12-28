import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Add Your Natchez or Vidalia Business Free' },
  description: 'List your business in the MissLouLocal directory free. It covers Natchez, MS, Vidalia, LA and the Miss-Lou area.',
  alternates: { canonical: 'https://www.missloulocal.com/add-business' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
