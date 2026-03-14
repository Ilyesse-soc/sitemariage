'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import MirrorVisual from '@/components/ui/MirrorVisual'

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-cream-50 pt-20 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        {/* Miroir animé */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-10"
        >
          <MirrorVisual
            prenom1="Vous"
            prenom2="votre amour"
            texte="Merci pour votre confiance ✦"
            couleur="dore"
            size="md"
            animate={true}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Badge succès */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gold/40" />
            <div className="w-10 h-10 rounded-full bg-green-100 border border-green-300 flex items-center justify-center">
              <span className="text-green-600">✓</span>
            </div>
            <div className="h-px w-12 bg-gold/40" />
          </div>

          <h1 className="font-playfair text-3xl md:text-4xl text-charcoal mb-4">
            Commande confirmée !
          </h1>

          <p className="font-cormorant text-xl italic text-muted mb-6">
            Un email de confirmation vous a été envoyé.
          </p>

          <div className="glass-card p-8 mb-8 text-left space-y-3">
            {[
              { icon: '📧', text: 'Email de confirmation envoyé dans quelques minutes' },
              { icon: '🛠️', text: 'Fabrication artisanale : 3 à 5 jours ouvrés' },
              { icon: '🚚', text: 'Livraison suivie : 5 à 7 jours ouvrés après fabrication' },
              { icon: '💌', text: 'Notre équipe vous contacte si une validation visuelle est nécessaire' },
            ].map(step => (
              <div key={step.text} className="flex items-start gap-3">
                <span className="text-lg">{step.icon}</span>
                <span className="font-inter text-sm text-muted">{step.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-outline">
              Retour à l'accueil
            </Link>
            <Link href="/contact" className="btn-primary">
              Nous contacter
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
