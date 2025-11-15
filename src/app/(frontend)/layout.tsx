import React from 'react'
import { Inter } from 'next/font/google'
import { cn } from '@/lib/utils' // Import the cn utility
import { AppHeader } from '@/components/AppHeader' // Import new Header
import { AppFooter } from '@/components/AppFooter' // Import new Footer
import './globals.css'

// Setup the Inter font
const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata = {
  title: 'Avolare - From Dreams to Destination',
  description: 'Avolare job portal and consulting services.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('min-h-screen bg-background font-sans antialiased', fontSans.variable)}>
        <div className="relative flex min-h-screen flex-col">
          <AppHeader />
          <main className="flex-1">{children}</main>
          <AppFooter />
        </div>
      </body>
    </html>
  )
}
