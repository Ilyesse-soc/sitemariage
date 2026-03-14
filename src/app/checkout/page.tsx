'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCart } from '@/components/ui/CartProvider'
import { Lock, CreditCard, Truck } from 'lucide-react'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, total } = useCart()
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } catch (err) {
      console.error('Checkout error:', err)
      alert('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 pt-20 flex items-center justify-center">
        <div className="text-center px-6">
          <p className="font-playfair text-2xl text-charcoal mb-4">Votre panier est vide</p>
          <Link href="/product" className="btn-primary">
            Créer mon miroir
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        <div className="mb-12 text-center">
          <h1 className="font-playfair text-3xl text-charcoal mb-2">Récapitulatif de commande</h1>
          <p className="font-cormorant italic text-muted">Vérifiez votre commande avant de procéder au paiement</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Articles */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-inter text-xs tracking-[0.2em] uppercase text-muted mb-4">Votre commande</h2>
            {items.map(item => (
              <div key={item.id} className="glass-card p-6 flex items-start gap-5">
                {/* Mini miroir */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cream-100 to-white border border-gold/30 flex-shrink-0 flex items-center justify-center shadow">
                  <span className="text-gold text-xl">⬡</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-playfair text-base text-charcoal">Porte Alliances Miroir Personnalisé</h3>
                  <p className="font-cormorant italic text-sm text-muted mt-1">
                    {item.prenom1} & {item.prenom2}
                  </p>
                  {item.texte && (
                    <p className="font-inter text-xs text-muted/60 mt-1 line-clamp-1">"{item.texte}"</p>
                  )}
                  <p className="font-inter text-[10px] uppercase tracking-wider text-muted/50 mt-1">
                    Écriture : {item.couleurEcriture}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-playfair text-lg text-charcoal">{(item.price * item.quantity).toFixed(2)}€</p>
                  <p className="font-inter text-xs text-muted">Qté : {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Résumé paiement */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6 space-y-4 sticky top-24">
              <h2 className="font-inter text-xs tracking-[0.2em] uppercase text-muted">Résumé</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-inter text-muted">Sous-total</span>
                  <span className="font-inter text-charcoal">{total.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-inter text-muted">Livraison</span>
                  <span className="font-inter text-green-600">{total >= 60 ? 'Offerte' : '4.90€'}</span>
                </div>
                <div className="h-px bg-cream-200" />
                <div className="flex justify-between">
                  <span className="font-playfair text-lg text-charcoal">Total</span>
                  <span className="font-playfair text-xl text-charcoal">
                    {(total >= 60 ? total : total + 4.90).toFixed(2)}€
                  </span>
                </div>
              </div>

              {/* Garanties */}
              <div className="space-y-2 pt-2">
                {[
                  { icon: <Lock size={12} />, text: 'Paiement 100% sécurisé via Stripe' },
                  { icon: <Truck size={12} />, text: 'Livraison suivie 5-7 jours ouvrés' },
                  { icon: <CreditCard size={12} />, text: 'Visa, Mastercard, CB acceptés' },
                ].map(g => (
                  <div key={g.text} className="flex items-center gap-2">
                    <span className="text-gold">{g.icon}</span>
                    <span className="font-inter text-xs text-muted">{g.text}</span>
                  </div>
                ))}
              </div>

              {/* Bouton Stripe */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                disabled={loading}
                className="btn-primary w-full justify-center mt-4 disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border border-cream-50/40 border-t-cream-50 rounded-full animate-spin" />
                    Redirection…
                  </span>
                ) : (
                  <>
                    <Lock size={14} />
                    Payer {(total >= 60 ? total : total + 4.90).toFixed(2)}€
                  </>
                )}
              </motion.button>

              {/* Stripe badge */}
              <div className="flex items-center justify-center gap-2 pt-2">
                <Lock size={10} className="text-muted/50" />
                <span className="font-inter text-[10px] text-muted/50">Sécurisé par</span>
                <span className="font-inter text-[10px] font-medium text-muted/70">Stripe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
