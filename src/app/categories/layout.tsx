import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Business Categories in Natchez, MS and Vidalia, LA' },
  description: 'Browse local businesses in Natchez, MS and Vidalia, LA by category: food, health, home services, auto, shopping and more.',
  alternates: { canonical: 'https://www.missloulocal.com/categories' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
