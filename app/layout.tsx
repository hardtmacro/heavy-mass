import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Heavy Mass | Architecture for Hidden Intelligence',
  description:
    'School Architecture for the Age of Hidden Intelligence. The only way to predict the future is to invent it. Exploring architecture as computation, materials as code, and mass as medium.',
  keywords: [
    'architecture',
    'hidden intelligence',
    'generative design',
    'material intelligence',
    'future architecture',
    'predictive design',
  ],
  authors: [{ name: 'Heavy Mass' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Heavy Mass',
    title: 'Heavy Mass | Architecture for Hidden Intelligence',
    description:
      'School Architecture for the Age of Hidden Intelligence. The only way to predict the future.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#0a0a0a] text-[#f5f0eb] antialiased min-h-screen selection:bg-teal-500/30 selection:text-white">
        {children}
      </body>
    </html>
  )
}
