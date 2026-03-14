import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CartProvider from '@/components/ui/CartProvider'

export const metadata: Metadata = {
  title: 'Miroir Alliance — Porte Alliances Miroir Personnalisé pour Mariage',
  description: 'Découvrez notre porte alliances miroir personnalisé : un souvenir élégant et unique pour sublimer le moment le plus précieux de votre mariage. Livraison France & Europe.',
  keywords: [
    'porte alliances personnalisé',
    'porte alliances miroir',
    'porte alliances mariage personnalisé',
    'porte alliances miroir rond',
    'décoration mariage personnalisée',
    'souvenir mariage',
    'porte alliances avec prénom',
  ],
  openGraph: {
    title: 'Miroir Alliance — Porte Alliances Miroir Personnalisé',
    description: 'Un porte alliances miroir artisanal, personnalisé avec vos prénoms, pour un mariage inoubliable.',
    type: 'website',
    locale: 'fr_FR',
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: 'Miroir Alliance' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-inter antialiased">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
