import Link from 'next/link'
import { Instagram, Facebook, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream-50/70">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <div>
            <h3 className="font-playfair text-2xl text-cream-50 mb-1">Miroir Alliance</h3>
            <p className="text-xs tracking-[0.2em] uppercase text-gold/70 font-inter">Artisanat & Personnalisation</p>
          </div>
          <div className="w-10 h-px bg-gold/40" />
          <p className="font-cormorant text-base italic leading-relaxed text-cream-50/60">
            Nous créons des souvenirs éternels pour les plus beaux jours de votre vie.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="p-2 hover:text-gold transition-colors duration-300">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a href="#" className="p-2 hover:text-gold transition-colors duration-300">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-4">
          <h4 className="font-inter text-xs tracking-[0.25em] uppercase text-gold/70">Navigation</h4>
          <div className="w-8 h-px bg-gold/30" />
          <nav className="flex flex-col gap-3">
            {[
              { href: '/', label: 'Accueil' },
              { href: '/product', label: 'Notre Miroir' },
              { href: '/how-it-works', label: 'Comment ça marche' },
              { href: '/about', label: 'Notre Histoire' },
              { href: '/contact', label: 'Contact' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="font-inter text-sm text-cream-50/60 hover:text-gold transition-colors duration-300 w-fit"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Informations */}
        <div className="space-y-4">
          <h4 className="font-inter text-xs tracking-[0.25em] uppercase text-gold/70">Informations</h4>
          <div className="w-8 h-px bg-gold/30" />
          <div className="space-y-3 font-inter text-sm text-cream-50/60">
            <p>Livraison France & Europe</p>
            <p>Délai : 5 à 7 jours ouvrés</p>
            <p>Fabrication artisanale</p>
            <p>Personnalisation unique</p>
          </div>
          <div className="pt-4 space-y-2">
            <p className="text-xs tracking-wider uppercase text-gold/50">Paiement sécurisé</p>
            <div className="flex gap-2">
              {['Visa', 'MC', 'CB'].map(card => (
                <span key={card} className="px-2 py-1 border border-cream-50/20 text-[10px] text-cream-50/50 font-inter">
                  {card}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream-50/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-xs font-inter text-cream-50/30">
            © 2024 Miroir Alliance. Tous droits réservés.
          </p>
          <p className="text-xs font-inter text-cream-50/30 flex items-center gap-1">
            Fait avec <Heart size={10} className="text-rose-powder fill-current" /> pour chaque couple
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs font-inter text-cream-50/30 hover:text-gold/60 transition-colors">
              Mentions légales
            </a>
            <a href="#" className="text-xs font-inter text-cream-50/30 hover:text-gold/60 transition-colors">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
