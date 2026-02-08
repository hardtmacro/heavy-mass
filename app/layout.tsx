import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Heavy Mass School Architecture for the Age of Hidden Intelligence',
  description:
    'The only way to predict the future is to invent it. Exploring architecture as computation, materials as code, and mass as medium.',
  keywords: [
    'architecture',
    'artificial intelligence',
    'generative design',
    'material intelligence',
    'future architecture',
    'hidden intelligence',
  ],
  authors: [{ name: 'Heavy Mass' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Heavy Mass',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-black text-white antialiased min-h-screen selection:bg-cyan-500/30">
        {children}
      </body>
    </html>
  )
}
