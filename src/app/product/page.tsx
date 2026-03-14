'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import MirrorVisual from '@/components/ui/MirrorVisual'
import { useCart } from '@/components/ui/CartProvider'
import { ShoppingBag, Check, Truck, Shield, RotateCcw } from 'lucide-react'

type Couleur = 'noir' | 'dore' | 'argent'

export default function ProductPage() {
  const [prenom1, setPrenom1] = useState('')
  const [prenom2, setPrenom2] = useState('')
  const [texte, setTexte] = useState('')
  const [couleur, setCouleur] = useState<Couleur>('dore')
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const displayPrenom1 = prenom1 || 'Prénom 1'
  const displayPrenom2 = prenom2 || 'Prénom 2'
  const displayTexte = texte || 'Nous vous avons créés par paires — Sourate 78 · V.8'

  const handleAddToCart = () => {
    addItem({
      id: `mirror-${Date.now()}`,
      name: 'Porte Alliances Miroir Personnalisé',
      price: 59,
      prenom1: displayPrenom1,
      prenom2: displayPrenom2,
      texte: displayTexte,
      couleurEcriture: couleur,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  const couleurs: { id: Couleur; label: string; color: string; border: string }[] = [
    { id: 'dore', label: 'Doré', color: '#C9A84C', border: '#A07830' },
    { id: 'noir', label: 'Noir', color: '#2C2420', border: '#2C2420' },
    { id: 'argent', label: 'Argent', color: '#9CA3AF', border: '#6B7280' },
  ]

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      {/* Fil d'ariane */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <p className="font-inter text-xs text-muted tracking-wider">
          <a href="/" className="hover:text-gold transition-colors">Accueil</a>
          <span className="mx-2">·</span>
          <span className="text-charcoal">Notre Miroir</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">

          {/* === Aperçu miroir === */}
          <div className="lg:sticky lg:top-24">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="px-3 py-1 bg-gold/10 border border-gold/30 font-inter text-[10px] tracking-[0.2em] uppercase text-gold">
                Prévisualisation en direct
              </span>
            </motion.div>

            {/* Miroir */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center items-center py-8 bg-gradient-to-br from-cream-100 to-rose-light/20 rounded-none border border-cream-200"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-radial from-gold/15 to-transparent blur-2xl scale-110" />
                <MirrorVisual
                  prenom1={displayPrenom1}
                  prenom2={displayPrenom2}
                  texte={displayTexte}
                  couleur={couleur}
                  size="lg"
                  animate={true}
                />
              </div>
            </motion.div>

            {/* Légende */}
            <p className="text-center font-cormorant text-sm italic text-muted mt-4">
              ✦ Aperçu représentatif · Résultat final artisanal
            </p>

            {/* Caractéristiques produit */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { icon: '◈', label: 'Miroir rond', detail: 'Ø 25 cm' },
                { icon: '✿', label: 'Décor floral', detail: 'Fleurs blanches' },
                { icon: '✦', label: 'Strass', detail: 'Décoratifs' },
                { icon: '⬡', label: '2 boîtes', detail: 'Pour les alliances' },
              ].map(f => (
                <div key={f.label} className="glass-card p-4 flex items-start gap-3">
                  <span className="text-gold text-lg mt-0.5">{f.icon}</span>
                  <div>
                    <p className="font-inter text-xs font-medium text-charcoal">{f.label}</p>
                    <p className="font-inter text-[10px] text-muted mt-0.5">{f.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* === Formulaire personnalisation === */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* En-tête */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px w-8 bg-gold/40" />
                <span className="font-inter text-xs tracking-[0.25em] uppercase text-gold">Artisanal · Personnalisé</span>
              </div>
              <h1 className="font-playfair text-3xl lg:text-4xl text-charcoal leading-tight mb-3">
                Porte Alliances Miroir<br />
                <em className="italic text-gold">Personnalisé</em>
              </h1>
              <p className="font-cormorant text-lg text-muted italic">
                Miroir rond · Décor floral blanc · Strass · 2 boîtes alliances
              </p>
            </div>

            {/* Prix */}
            <div className="flex items-end gap-4 mb-8 pb-8 border-b border-cream-200">
              <span className="font-playfair text-5xl text-charcoal">59<span className="text-2xl">€</span></span>
              <div>
                <p className="font-inter text-xs text-green-600 font-medium">✓ En stock · Livraison 5-7 jours</p>
                <p className="font-inter text-xs text-muted mt-1">Livraison offerte dès 60€</p>
              </div>
            </div>

            {/* Champ Prénom 1 */}
            <div className="mb-6">
              <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-2">
                Prénom 1 <span className="text-gold">*</span>
              </label>
              <input
                type="text"
                value={prenom1}
                onChange={e => setPrenom1(e.target.value)}
                placeholder="Ex : Siham"
                maxLength={20}
                className="w-full border border-cream-200 bg-white px-4 py-3 font-playfair text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors duration-300 text-lg"
              />
            </div>

            {/* Champ Prénom 2 */}
            <div className="mb-6">
              <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-2">
                Prénom 2 <span className="text-gold">*</span>
              </label>
              <input
                type="text"
                value={prenom2}
                onChange={e => setPrenom2(e.target.value)}
                placeholder="Ex : Darim"
                maxLength={20}
                className="w-full border border-cream-200 bg-white px-4 py-3 font-playfair text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors duration-300 text-lg"
              />
            </div>

            {/* Texte personnalisé */}
            <div className="mb-8">
              <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-2">
                Texte personnalisé
              </label>
              <textarea
                value={texte}
                onChange={e => setTexte(e.target.value)}
                placeholder={"Nous vous avons créés par paires\n— Sourate 78 · V.8"}
                maxLength={120}
                rows={3}
                className="w-full border border-cream-200 bg-white px-4 py-3 font-cormorant italic text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors duration-300 resize-none text-base"
              />
              <p className="font-inter text-[10px] text-muted mt-1 text-right">{texte.length}/120</p>
            </div>

            {/* Couleur écriture */}
            <div className="mb-8">
              <label className="block font-inter text-xs tracking-[0.15em] uppercase text-charcoal/70 mb-3">
                Couleur de l'écriture
              </label>
              <div className="flex gap-3">
                {couleurs.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setCouleur(c.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 border transition-all duration-300 ${
                      couleur === c.id
                        ? 'border-charcoal bg-charcoal text-cream-50'
                        : 'border-cream-200 bg-white text-charcoal hover:border-charcoal/50'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border"
                      style={{ backgroundColor: c.color, borderColor: c.border }}
                    />
                    <span className="font-inter text-xs tracking-wider uppercase">{c.label}</span>
                    {couleur === c.id && <Check size={10} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Bouton commander */}
            <motion.button
              onClick={handleAddToCart}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-4 flex items-center justify-center gap-3 font-inter text-sm tracking-[0.2em] uppercase transition-all duration-500 ${
                added
                  ? 'bg-green-700 text-white border border-green-700'
                  : 'bg-charcoal text-cream-50 border border-charcoal hover:bg-gold hover:border-gold'
              }`}
            >
              {added ? (
                <>
                  <Check size={16} />
                  Ajouté au panier
                </>
              ) : (
                <>
                  <ShoppingBag size={16} />
                  Commander mon miroir — 59€
                </>
              )}
            </motion.button>

            {/* Garanties */}
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              {[
                { icon: <Truck size={16} />, label: 'Livraison 5-7j' },
                { icon: <Shield size={16} />, label: 'Paiement sécurisé' },
                { icon: <RotateCcw size={16} />, label: 'SAV dédié' },
              ].map(g => (
                <div key={g.label} className="flex flex-col items-center gap-2 p-3 border border-cream-200">
                  <span className="text-gold">{g.icon}</span>
                  <span className="font-inter text-[10px] tracking-wider uppercase text-muted">{g.label}</span>
                </div>
              ))}
            </div>

            {/* Description produit */}
            <div className="mt-10 space-y-4 border-t border-cream-200 pt-8">
              <h3 className="font-playfair text-lg text-charcoal">Détails du produit</h3>
              <div className="space-y-3 font-inter text-sm text-muted leading-relaxed">
                <p>Notre porte alliances miroir est un véritable bijou artisanal, conçu pour sublimer la cérémonie d'échange des alliances. Chaque pièce est réalisée à la main avec soin.</p>
                <p>Le miroir rond est orné d'un décor floral blanc délicat, de strass scintillants et de deux boîtes pour recevoir vos alliances. Les prénoms des mariés ainsi que le texte personnalisé sont inscrits en écriture élégante selon la couleur choisie.</p>
              </div>
              <div className="space-y-2">
                {[
                  'Diamètre : 25 cm environ',
                  'Matière : miroir acrylique, décor résine',
                  'Livraison dans un emballage cadeau soigné',
                  'Fabrication artisanale sous 3-5 jours',
                  'Livraison France & Europe : 5-7 jours ouvrés',
                ].map(d => (
                  <div key={d} className="flex items-start gap-2">
                    <span className="text-gold text-xs mt-1">✦</span>
                    <span className="font-inter text-xs text-muted">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
