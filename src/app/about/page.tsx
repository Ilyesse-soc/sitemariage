'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const values = [
  {
    icon: '✦',
    title: 'Amour du détail',
    description: 'Chaque miroir est réalisé avec une attention absolue aux détails. Chaque fleur, chaque strass, chaque lettre est posé à la main.',
  },
  {
    icon: '❧',
    title: 'Authenticité',
    description: 'Nous croyons que les plus beaux souvenirs sont ceux qui vous ressemblent. C\'est pourquoi chaque pièce est unique.',
  },
  {
    icon: '◈',
    title: 'Émotion',
    description: 'Notre mission est de capturer l\'émotion du grand jour dans un objet que vous conserverez pour toujours.',
  },
]

export default function AboutPage() {
  const ref1 = useRef(null)
  const ref2 = useRef(null)
  const inView1 = useInView(ref1, { once: true, margin: '-80px' })
  const inView2 = useInView(ref2, { once: true, margin: '-80px' })

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-28 relative overflow-hidden bg-gradient-to-br from-cream-100 via-rose-light/10 to-cream-50">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-rose-powder/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-gold/40" />
                <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">Notre histoire</span>
              </div>
              <h1 className="section-title mb-6">
                Une marque née de<br />
                <em className="font-playfair italic text-gold">l'amour des mariages</em>
              </h1>
              <p className="font-inter text-sm text-muted leading-loose mb-6">
                Miroir Alliance est née d'une passion : celle de créer des souvenirs éternels pour les plus beaux jours de votre vie. Fondée par des artisans passionnés, notre marque s'est donnée pour mission de sublimer chaque cérémonie avec un objet unique, personnalisé et chargé d'émotion.
              </p>
              <p className="font-cormorant text-lg italic text-muted leading-relaxed">
                "Chaque miroir que nous créons est une promesse d'amour gravée dans le temps."
              </p>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative h-80 lg:h-96"
            >
              <div className="absolute inset-0 border border-gold/20" />
              <div className="absolute inset-3 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80"
                  alt="Cérémonie de mariage élégante"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Ornement doré */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-gold/30 bg-cream-50 flex items-center justify-center">
                <span className="font-playfair text-3xl text-gold/60 italic">❧</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section ref={ref1} className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9 }}
              className="relative h-72 lg:h-80 order-2 lg:order-1"
            >
              <Image
                src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=600&q=80"
                alt="Artisanat mariage"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 border border-gold/20 pointer-events-none" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <h2 className="section-title mb-6">
                L'artisanat au cœur<br />de chaque pièce
              </h2>
              <div className="space-y-4 font-inter text-sm text-muted leading-loose">
                <p>
                  Chaque miroir Miroir Alliance est fabriqué à la main dans notre atelier. Nous sélectionnons avec soin chaque composant : les fleurs décoratives, les strass, le miroir lui-même.
                </p>
                <p>
                  La personnalisation est au cœur de notre démarche. Nous savons que votre mariage est unique, et votre porte alliances doit l'être aussi.
                </p>
                <p>
                  Depuis notre création, nous avons accompagné plus de 500 couples dans la création de leur miroir alliance, et chaque commande reste pour nous une source de fierté et d'émotion.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section ref={ref2} className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">Nos valeurs</h2>
            <p className="section-subtitle">Ce qui guide chacune de nos créations.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="text-center glass-card p-8"
              >
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-gradient-to-br from-cream-100 to-cream-200 border border-gold/30 flex items-center justify-center">
                  <span className="text-gold text-xl">{v.icon}</span>
                </div>
                <h3 className="font-playfair text-xl text-charcoal mb-3">{v.title}</h3>
                <div className="w-8 h-px bg-gold/40 mx-auto mb-4" />
                <p className="font-inter text-sm text-muted leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-charcoal text-center">
        <div className="max-w-lg mx-auto px-6">
          <p className="font-cormorant text-2xl italic text-cream-50/80 mb-6">
            "Laissez-nous créer votre souvenir éternel."
          </p>
          <Link href="/product" className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold text-gold font-inter text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-charcoal transition-all duration-500">
            Personnaliser mon miroir
          </Link>
        </div>
      </section>
    </div>
  )
}
