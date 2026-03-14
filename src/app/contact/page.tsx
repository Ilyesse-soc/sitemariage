'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Check, Mail, Instagram, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setSent(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-cream-100 to-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-rose-powder/8 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16 bg-gold/40" />
              <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">Nous écrire</span>
              <div className="h-px w-16 bg-gold/40" />
            </div>
            <h1 className="section-title mb-4">Contactez-nous</h1>
            <p className="section-subtitle max-w-md mx-auto">
              Une question sur votre commande, une demande spéciale ? Nous vous répondons sous 24h.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contenu */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Infos contact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="font-playfair text-xl text-charcoal mb-6">Restons en contact</h2>
                <div className="w-8 h-px bg-gold/40 mb-6" />
                <p className="font-inter text-sm text-muted leading-relaxed">
                  Notre équipe est disponible pour vous accompagner dans la création de votre miroir alliance unique.
                </p>
              </div>

              {/* Canaux */}
              <div className="space-y-4">
                {[
                  {
                    icon: <Mail size={16} />,
                    label: 'Email',
                    value: 'contact@miroir-alliance.fr',
                    detail: 'Réponse sous 24h',
                  },
                  {
                    icon: <Instagram size={16} />,
                    label: 'Instagram',
                    value: '@miroir.alliance',
                    detail: 'DM ouverts',
                  },
                  {
                    icon: <MessageCircle size={16} />,
                    label: 'WhatsApp',
                    value: '+33 6 XX XX XX XX',
                    detail: 'Lun-Sam 9h-18h',
                  },
                ].map(c => (
                  <div key={c.label} className="flex items-start gap-4 p-4 border border-cream-200 hover:border-gold/30 transition-colors duration-300">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full bg-cream-100 border border-gold/20 flex items-center justify-center text-gold">
                      {c.icon}
                    </div>
                    <div>
                      <p className="font-inter text-xs tracking-wider uppercase text-muted mb-0.5">{c.label}</p>
                      <p className="font-inter text-sm text-charcoal">{c.value}</p>
                      <p className="font-inter text-xs text-muted/60 mt-0.5">{c.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Note livraison */}
              <div className="p-5 bg-gold/5 border border-gold/20">
                <p className="font-inter text-xs tracking-wider uppercase text-gold mb-2">Livraison</p>
                <p className="font-inter text-sm text-muted leading-relaxed">
                  France métropolitaine & Europe.<br />
                  Délai : 5 à 7 jours ouvrés après fabrication.
                </p>
              </div>
            </motion.div>

            {/* Formulaire */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-3"
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20 border border-green-200 bg-green-50/30"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 border border-green-300 flex items-center justify-center mb-6">
                    <Check size={24} className="text-green-600" />
                  </div>
                  <h3 className="font-playfair text-2xl text-charcoal mb-3">Message envoyé !</h3>
                  <p className="font-cormorant text-lg italic text-muted mb-8">
                    Nous vous répondrons dans les 24 heures.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ nom: '', email: '', sujet: '', message: '' }) }}
                    className="btn-outline text-sm"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-2">
                        Nom complet <span className="text-gold">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={form.nom}
                        onChange={e => setForm(f => ({ ...f, nom: e.target.value }))}
                        placeholder="Votre nom"
                        className="w-full border border-cream-200 bg-white px-4 py-3 font-inter text-sm text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-2">
                        Email <span className="text-gold">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder="votre@email.fr"
                        className="w-full border border-cream-200 bg-white px-4 py-3 font-inter text-sm text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-2">
                      Sujet
                    </label>
                    <select
                      value={form.sujet}
                      onChange={e => setForm(f => ({ ...f, sujet: e.target.value }))}
                      className="w-full border border-cream-200 bg-white px-4 py-3 font-inter text-sm text-charcoal focus:outline-none focus:border-gold transition-colors appearance-none"
                    >
                      <option value="">Sélectionner un sujet</option>
                      <option value="commande">Question sur ma commande</option>
                      <option value="personnalisation">Demande de personnalisation</option>
                      <option value="livraison">Livraison</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-2">
                      Message <span className="text-gold">*</span>
                    </label>
                    <textarea
                      required
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Décrivez votre demande en détail..."
                      rows={6}
                      className="w-full border border-cream-200 bg-white px-4 py-3 font-inter text-sm text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    className="btn-primary w-full justify-center disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border border-cream-50/40 border-t-cream-50 rounded-full animate-spin" />
                        Envoi en cours…
                      </span>
                    ) : (
                      <>
                        <Send size={14} />
                        Envoyer le message
                      </>
                    )}
                  </motion.button>

                  <p className="font-inter text-xs text-muted text-center">
                    Vos données sont traitées conformément à notre politique de confidentialité.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
