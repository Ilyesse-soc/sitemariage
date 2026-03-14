'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import MirrorVisual from '@/components/ui/MirrorVisual'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-cream-50 via-cream-100 to-rose-light/30">
      {/* Arrière-plan décoratif */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Cercles flous décoratifs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-rose-powder/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gold/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cream-200/50 blur-3xl" />

        {/* Ornements textuels */}
        <motion.div
          className="absolute top-24 left-8 lg:left-16 text-gold/20 font-playfair text-8xl italic select-none"
          animate={{ opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          ❧
        </motion.div>
        <motion.div
          className="absolute bottom-24 right-8 lg:right-16 text-gold/20 font-playfair text-8xl italic select-none rotate-180"
          animate={{ opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, delay: 3 }}
        >
          ❧
        </motion.div>

        {/* Lignes décoratives */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C9A84C" stopOpacity="0" />
              <stop offset="50%" stopColor="#C9A84C" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="80%" x2="100%" y2="80%" stroke="url(#lineGrad)" strokeWidth="1" />
        </svg>
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Texte */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div className="w-12 h-px bg-gold" />
              <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">
                Artisanat Mariage
              </span>
              <div className="w-12 h-px bg-gold" />
            </motion.div>

            {/* Titre principal */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="font-playfair text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-charcoal leading-[1.1] mb-6"
            >
              Le miroir où{' '}
              <em className="text-gold italic not-italic font-playfair italic block mt-1">
                commence votre
              </em>
              histoire
            </motion.h1>

            {/* Divider ornement */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-4 mb-6 lg:justify-start justify-center"
            >
              <div className="h-px w-16 bg-gold/40" />
              <span className="text-gold/60 text-lg">✦</span>
              <div className="h-px w-16 bg-gold/40" />
            </motion.div>

            {/* Sous-titre */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-cormorant text-lg md:text-xl text-muted italic leading-relaxed mb-10 max-w-md mx-auto lg:mx-0"
            >
              Un porte alliances personnalisé pour sublimer le moment le plus précieux de votre mariage.
            </motion.p>

            {/* Boutons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 lg:justify-start justify-center"
            >
              <Link href="/product" className="btn-primary group">
                Personnaliser mon miroir
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link href="/how-it-works" className="btn-outline">
                Comment ça marche
              </Link>
            </motion.div>

            {/* Garanties */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap gap-6 mt-12 lg:justify-start justify-center"
            >
              {[
                { icon: '✦', label: 'Artisanal' },
                { icon: '✦', label: 'Personnalisé' },
                { icon: '✦', label: 'Livraison 5-7j' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="text-gold text-xs">{item.icon}</span>
                  <span className="font-inter text-xs tracking-[0.15em] uppercase text-muted">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Miroir visuel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center items-center"
          >
            <div className="relative">
              {/* Halo derrière le miroir */}
              <div className="absolute inset-0 rounded-full bg-gradient-radial from-gold/20 via-rose-powder/10 to-transparent blur-2xl scale-110" />

              {/* Texte flottant */}
              <motion.div
                className="absolute -top-8 -right-4 lg:-right-12 bg-white/90 backdrop-blur-sm border border-gold/30 px-4 py-2 shadow-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
              >
                <p className="font-cormorant text-sm italic text-charcoal">59€ · Livraison offerte</p>
              </motion.div>

              <motion.div
                className="absolute -bottom-8 -left-4 lg:-left-12 bg-charcoal/90 backdrop-blur-sm px-4 py-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
              >
                <p className="font-inter text-xs text-cream-50 tracking-wider uppercase">Fait à la main</p>
              </motion.div>

              <MirrorVisual
                prenom1="Siham"
                prenom2="Darim"
                texte="Nous vous avons créés par paires"
                couleur="dore"
                size="lg"
                animate={true}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-inter text-[10px] tracking-[0.3em] uppercase text-muted/60">Découvrir</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold/40 to-transparent" />
        </div>
      </motion.div>
    </section>
  )
}
