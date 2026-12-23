import { Cormorant_Garamond, Inter } from 'next/font/google'
import React from 'react'

import './globals.css'
import { Metadata } from 'next'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600'],
})

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  description: 'UGC creator portfolio and brand collaborations.',
  title: 'UGC Creator',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html className={`${display.variable} ${body.variable}`} lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  )
}
