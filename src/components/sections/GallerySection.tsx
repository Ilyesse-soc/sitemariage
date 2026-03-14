'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1549417229-aa67d3263c09?w=600&q=80',
    alt: 'Décoration de mariage élégante',
    span: 'md:col-span-2 md:row-span-2',
    label: 'Cérémonie',
  },
  {
    src: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400&q=80',
    alt: 'Alliances de mariage',
    span: '',
    label: 'Les alliances',
  },
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80',
    alt: 'Bouquet de fleurs de mariage',
    span: '',
    label: 'Fleurs & décor',
  },
  {
    src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80',
    alt: 'Table de mariage décorée',
    span: '',
    label: 'Table d\'honneur',
  },
  {
    src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=80',
    alt: 'Détails de mariage',
    span: '',
    label: 'Détails précieux',
  },
]

export default function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">Galerie</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>
          <h2 className="section-title mb-4">
            L'élégance de votre grand jour
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            Laissez-vous inspirer par ces moments de grâce et d'émotion.
          </p>
        </motion.div>

        {/* Grille galerie */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4 auto-rows-[200px] lg:auto-rows-[220px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors duration-500" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-charcoal/60 to-transparent">
                <p className="font-cormorant text-sm italic text-cream-50">{img.label}</p>
              </div>

              {/* Coin doré */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold/0 group-hover:border-gold/60 transition-colors duration-500" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold/0 group-hover:border-gold/60 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

        {/* CTA galerie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/product" className="btn-outline">
            Voir le produit
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
