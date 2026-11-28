import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Same pairing as the Plantimeline landing page: Inter (with optical sizing) + Geist Mono.
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', axes: ['opsz'], display: 'swap' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

const description =
  'Mars Rover Manipal is a multi-disciplinary student team from MAHE that designs and builds next-generation rovers for extraterrestrial exploration.'

export const metadata: Metadata = {
  metadataBase: new URL('https://marsrovermanipal.onrender.com'),
  title: 'Mars Rover Manipal',
  description,
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Mars Rover Manipal',
    description,
    images: [
      {
        url: '/preview.png',
        width: 1200,
        height: 630,
        alt: 'Mars Rover Manipal Preview',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mars Rover Manipal',
    description,
    images: ['/preview.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#0b0908',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
