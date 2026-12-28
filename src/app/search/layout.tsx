import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Search Local Businesses in Natchez, MS and Vidalia, LA' },
  description: 'Search more than 1,100 businesses in Natchez, MS and Vidalia, LA by name or type of service.',
  alternates: { canonical: 'https://www.missloulocal.com/search' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
