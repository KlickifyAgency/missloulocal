import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Natchez Farmers Market: Vendors and How to Sell' },
  description: 'See vendors at the Natchez, MS farmers market on Saturday mornings, or sign up to list what you sell.',
  alternates: { canonical: 'https://www.missloulocal.com/farmers-market' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
