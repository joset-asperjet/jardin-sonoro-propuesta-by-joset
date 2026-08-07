import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Archivo } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jardín Sonoro — Laboratorio de Escucha y Encuentro | Propuesta por Joset',
  description:
    'Propuesta conceptual por Joset: transformar el jardín del Museo La Tertulia en un espacio donde el paisaje físico y el imaginario se disuelven a través del diseño sonoro.',
  authors: [{ name: 'Joset', url: 'https://josetportfolio-delta.vercel.app/' }],
  creator: 'Joset',
  publisher: 'Joset',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'Jardín Sonoro — Laboratorio de Escucha y Encuentro',
    description:
      'Propuesta conceptual por Joset para el Museo La Tertulia. Una experiencia de paisaje sonoro, diseño de audio y curaduría musical.',
    url: 'https://jardin-sonoro-propuesta-by-joset.vercel.app',
    siteName: 'Jardín Sonoro',
    images: [
      {
        url: '/multimedia/images/open-graph.jpg',
        width: 1200,
        height: 630,
        alt: 'Jardín Sonoro — Propuesta Artística por Joset',
      },
    ],
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jardín Sonoro — Laboratorio de Escucha y Encuentro',
    description:
      'Propuesta conceptual por Joset para el Museo La Tertulia. Una experiencia de paisaje sonoro y curaduría musical.',
    images: ['/multimedia/images/open-graph.jpg'],
    creator: '@joset_snarewars',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0c15',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`dark bg-background ${inter.variable} ${archivo.variable}`}>
      <body className="antialiased font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
