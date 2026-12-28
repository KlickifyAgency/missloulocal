import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Lost and Found Pets in Natchez, MS and Vidalia, LA' },
  description: 'Lost or found a pet in Natchez, MS or Vidalia, LA? See current reports with photos, or post one free.',
  alternates: { canonical: 'https://www.missloulocal.com/find-my-pet' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
