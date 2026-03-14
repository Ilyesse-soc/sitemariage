'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const features = [
  {
    icon: '✦',
    title: 'Personnalisation unique',
    description: 'Vos prénoms, votre texte, votre couleur d\'écriture. Chaque miroir est unique comme votre amour.',
    ornament: 'Prénom 1 & Prénom 2',
  },
  {
    icon: '❧',
    title: 'Fabrication artisanale',
    description: 'Réalisé à la main avec soin, chaque miroir est composé de décors floraux délicats et de strass scintillants.',
    ornament: 'Fait avec amour',
  },
  {
    icon: '◈',
    title: 'Souvenir éternel',
    description: 'Bien après le grand jour, votre miroir alliance restera un témoignage précieux de votre union.',
    ornament: 'Pour toujours',
  },
]

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Arrière-plan subtil */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream-50/50 to-white pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">Pourquoi nous choisir</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>
          <h2 className="section-title mb-4">
            Un cadeau que l'on n'oublie jamais
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Plus qu'un porte alliances, une œuvre d'art personnalisée pour votre plus beau jour.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group text-center"
            >
              <div className="glass-card p-8 lg:p-10 h-full hover:shadow-[0_8px_40px_rgba(201,168,76,0.12)] transition-all duration-500 hover:-translate-y-1">
                {/* Icône */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-cream-100 to-cream-200 border border-gold/30 flex items-center justify-center shadow-inner group-hover:border-gold/60 transition-colors duration-500">
                  <span className="text-gold text-2xl">{feature.icon}</span>
                </div>

                {/* Titre */}
                <h3 className="font-playfair text-xl text-charcoal mb-3 group-hover:text-gold transition-colors duration-500">
                  {feature.title}
                </h3>

                {/* Divider */}
                <div className="w-8 h-px bg-gold/40 mx-auto mb-4 group-hover:w-16 transition-all duration-500" />

                {/* Description */}
                <p className="font-inter text-sm text-muted leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Ornement */}
                <p className="font-cormorant text-sm italic text-gold/60">
                  {feature.ornament}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistiques */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-cream-200 py-10"
        >
          {[
            { number: '500+', label: 'Mariages célébrés' },
            { number: '5★', label: 'Note moyenne' },
            { number: '7j', label: 'Délai livraison' },
            { number: '100%', label: 'Satisfaction' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-playfair text-3xl lg:text-4xl text-charcoal mb-2">{stat.number}</p>
              <p className="font-inter text-xs tracking-[0.15em] uppercase text-muted">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
