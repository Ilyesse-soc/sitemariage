'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'

const steps = [
  {
    number: '01',
    icon: '✏️',
    title: 'Conception',
    subtitle: 'Votre vision, notre savoir-faire',
    description: 'Vous choisissez les prénoms, le texte à graver et la couleur de l\'écriture. Chaque détail est pensé pour que votre miroir vous ressemble parfaitement.',
    details: ['Prénoms des mariés', 'Citation ou verset', 'Couleur écriture : doré, noir ou argent'],
  },
  {
    number: '02',
    icon: '🎨',
    title: 'Personnalisation',
    subtitle: 'Un design unique pour vous',
    description: 'Notre équipe crée votre design personnalisé. Chaque élément — du décor floral aux strass — est soigneusement sélectionné et positionné pour un résultat harmonieux.',
    details: ['Décor floral blanc artisanal', 'Strass décoratifs scintillants', 'Validation du design avant fabrication'],
  },
  {
    number: '03',
    icon: '🛠️',
    title: 'Fabrication',
    subtitle: 'Artisanat & attention aux détails',
    description: 'Votre miroir est fabriqué à la main avec le plus grand soin. Chaque fleur, chaque strass et chaque lettre est apposé un à un pour un résultat parfait.',
    details: ['Fabrication artisanale 3-5 jours', 'Contrôle qualité rigoureux', 'Emballage cadeau inclus'],
  },
  {
    number: '04',
    icon: '📦',
    title: 'Livraison',
    subtitle: 'Directement chez vous',
    description: 'Votre miroir vous est livré dans un emballage cadeau soigné, prêt à être exposé le jour J. Livraison suivie en France et en Europe.',
    details: ['Livraison 5-7 jours ouvrés', 'Suivi de commande en temps réel', 'France métropolitaine & Europe'],
  },
]

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="relative"
    >
      {/* Ligne de connexion (sauf dernier) */}
      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute top-16 left-[calc(50%+80px)] right-0 h-px bg-gradient-to-r from-gold/40 to-transparent z-0" />
      )}

      <div className="glass-card p-8 lg:p-10 relative z-10 group hover:shadow-[0_8px_40px_rgba(201,168,76,0.12)] transition-all duration-500 hover:-translate-y-1 h-full">
        {/* Numéro */}
        <div className="flex items-start justify-between mb-6">
          <span className="font-playfair text-5xl text-gold/15 font-bold leading-none select-none">
            {step.number}
          </span>
          <span className="text-3xl">{step.icon}</span>
        </div>

        {/* Divider */}
        <div className="w-8 h-px bg-gold/40 mb-6 group-hover:w-16 transition-all duration-500" />

        {/* Contenu */}
        <h3 className="font-playfair text-2xl text-charcoal mb-1 group-hover:text-gold transition-colors duration-500">
          {step.title}
        </h3>
        <p className="font-cormorant italic text-muted text-base mb-4">{step.subtitle}</p>
        <p className="font-inter text-sm text-muted/80 leading-relaxed mb-6">{step.description}</p>

        {/* Détails */}
        <ul className="space-y-2">
          {step.details.map(d => (
            <li key={d} className="flex items-start gap-2">
              <span className="text-gold text-xs mt-1">✦</span>
              <span className="font-inter text-xs text-muted">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function HowItWorksPage() {
  const heroRef = useRef(null)
  const heroInView = useInView(heroRef, { once: true })

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      {/* Hero */}
      <section ref={heroRef} className="py-20 lg:py-28 bg-gradient-to-b from-cream-100 to-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-rose-powder/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16 bg-gold/40" />
              <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">Processus</span>
              <div className="h-px w-16 bg-gold/40" />
            </div>
            <h1 className="section-title mb-4">Comment ça marche ?</h1>
            <p className="section-subtitle max-w-xl mx-auto mb-10">
              De votre commande à la livraison, nous vous accompagnons à chaque étape pour créer le miroir parfait.
            </p>

            {/* Délai global */}
            <div className="inline-flex items-center gap-3 px-6 py-3 border border-gold/30 bg-white/80">
              <span className="text-gold">⏱</span>
              <span className="font-inter text-sm text-charcoal">
                Délai total estimé : <strong className="font-medium">8 à 12 jours</strong> après validation de votre commande
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Étapes */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ rapide */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-playfair text-2xl text-charcoal text-center mb-12">Questions fréquentes</h2>
          <div className="space-y-4">
            {[
              {
                q: 'Puis-je voir un aperçu avant la fabrication ?',
                a: 'Oui ! Notre configurateur en ligne vous donne un aperçu en temps réel. Si vous avez des demandes spéciales, nous vous envoyons un visuel par email avant de lancer la fabrication.',
              },
              {
                q: 'Quelle est la taille du miroir ?',
                a: 'Le miroir a un diamètre d\'environ 25 cm, ce qui en fait une pièce élégante et bien visible lors de la cérémonie.',
              },
              {
                q: 'Livrez-vous hors de France ?',
                a: 'Oui, nous livrons dans toute l\'Europe. Les délais peuvent varier selon la destination, comptez 7-10 jours ouvrés pour l\'international.',
              },
              {
                q: 'Que faire si le colis arrive endommagé ?',
                a: 'Contactez-nous immédiatement avec des photos. Nous vous envoyons un remplacement sans frais dans les plus brefs délais.',
              },
            ].map((faq, i) => (
              <div key={i} className="border border-cream-200 p-6 hover:border-gold/30 transition-colors duration-300">
                <h3 className="font-playfair text-base text-charcoal mb-2">{faq.q}</h3>
                <p className="font-inter text-sm text-muted leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 bg-gradient-to-b from-cream-50 to-cream-100 text-center">
        <div className="max-w-lg mx-auto px-6">
          <h2 className="font-playfair text-3xl text-charcoal mb-4">Prêt à créer votre miroir ?</h2>
          <p className="font-cormorant text-lg text-muted italic mb-8">
            Commencez la personnalisation dès maintenant.
          </p>
          <Link href="/product" className="btn-primary">
            Personnaliser mon miroir
          </Link>
        </div>
      </section>
    </div>
  )
}
