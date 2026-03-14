'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import MirrorVisual from '@/components/ui/MirrorVisual'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-gradient-to-br from-cream-50 via-rose-light/20 to-cream-100 relative overflow-hidden">
      {/* Fond décoratif */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-rose-powder/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Miroir décoratif */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-12"
        >
          <MirrorVisual
            prenom1="Votre Prénom"
            prenom2="Son Prénom"
            texte="Votre texte personnalisé ici"
            couleur="dore"
            size="md"
            animate={true}
          />
        </motion.div>

        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">Votre moment</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>

          <h2 className="section-title mb-4">
            Créez votre miroir personnalisé
          </h2>

          <p className="section-subtitle max-w-lg mx-auto mb-10">
            Offrez-vous un souvenir éternel, unique comme votre histoire d'amour.
          </p>

          {/* Prix et CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="text-center">
              <p className="font-playfair text-5xl text-charcoal">59€</p>
              <p className="font-inter text-xs text-muted tracking-wider uppercase mt-1">
                Livraison offerte · France & Europe
              </p>
            </div>

            <div className="w-px h-12 bg-cream-300 hidden sm:block" />

            <Link href="/product" className="btn-primary group text-base px-10 py-4">
              Créer le mien
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </motion.div>

        {/* Garanties */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-8"
        >
          {[
            { icon: '🔒', label: 'Paiement 100% sécurisé' },
            { icon: '🚚', label: 'Livraison suivie' },
            { icon: '💎', label: 'Qualité artisanale' },
            { icon: '✉️', label: 'Service client dédié' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="text-base">{item.icon}</span>
              <span className="font-inter text-xs tracking-[0.1em] text-muted">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
