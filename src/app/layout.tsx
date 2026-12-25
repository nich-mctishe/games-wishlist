import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { AppProviders } from '../components/app-providers'

export const metadata: Metadata = {
  title: 'Games Wishlist',
  description: 'A wishlist of video games I want to play',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
