import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Businesses Near You in Natchez and Vidalia' },
  description: 'Find businesses near you in Natchez, MS and Vidalia, LA: restaurants, shops, doctors and services, with phone numbers and directions.',
  alternates: { canonical: 'https://www.missloulocal.com/near-me' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
