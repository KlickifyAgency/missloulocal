import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Yard Sales in Natchez, MS and Vidalia, LA' },
  description: 'Find yard sales this week in Natchez, MS, Vidalia, LA and the Miss-Lou area, or post your own yard sale free.',
  alternates: { canonical: 'https://www.missloulocal.com/yard-sales' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
