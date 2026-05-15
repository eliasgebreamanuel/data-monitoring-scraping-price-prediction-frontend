import type { Metadata } from 'next'
import Link from 'next/link'
import { ClerkProvider, Show, UserButton } from '@clerk/nextjs'
import { Inter } from 'next/font/google'
import { UserSync } from './components/UserSync'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Clerk Auth Demo',
  description: 'Frontend-only login and registration with Clerk',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <ClerkProvider afterSignOutUrl="/">
          <UserSync />
          {}
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}