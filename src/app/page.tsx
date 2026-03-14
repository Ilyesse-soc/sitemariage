import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import FeaturesSection from '@/components/sections/FeaturesSection'
import GallerySection from '@/components/sections/GallerySection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CTASection from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'Miroir Alliance — Porte Alliances Miroir Personnalisé pour Mariage',
  description: 'Découvrez notre porte alliances miroir personnalisé : un souvenir élégant et unique pour sublimer le moment le plus précieux de votre mariage.',
  keywords: 'porte alliances personnalisé, porte alliances miroir, porte alliances mariage personnalisé',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <GallerySection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
