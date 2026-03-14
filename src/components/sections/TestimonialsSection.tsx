'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const testimonials = [
  {
    stars: 5,
    text: "Magnifique souvenir de notre mariage. Le miroir est encore plus beau en vrai, la qualité est remarquable. Nos invités ont été émerveillés.",
    author: 'Amina & Karim',
    date: 'Mariés en juin 2024',
    initials: 'AK',
  },
  {
    stars: 5,
    text: "Encore plus beau que sur les photos. La personnalisation avec nos prénoms est parfaite, les strass brillent magnifiquement. Je recommande à 100%.",
    author: 'Leila & Mehdi',
    date: 'Mariés en août 2024',
    initials: 'LM',
  },
  {
    stars: 5,
    text: "Un souvenir précieux de notre plus beau jour. La livraison était rapide et l'emballage soigné. Merci du fond du cœur.",
    author: 'Yasmine & Rayan',
    date: 'Mariés en septembre 2024',
    initials: 'YR',
  },
  {
    stars: 5,
    text: "Notre cérémonie nikah n'aurait pas été aussi parfaite sans ce miroir. Les prénoms gravés en doré sont absolument sublimes.",
    author: 'Fatima & Youssef',
    date: 'Mariés en octobre 2024',
    initials: 'FY',
  },
  {
    stars: 5,
    text: "J'ai commandé pour mon mariage et je ne regrette pas une seconde. Le service client est attentif et le produit dépasse toutes les attentes.",
    author: 'Sarah & Omar',
    date: 'Mariés en novembre 2024',
    initials: 'SO',
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-charcoal text-cream-50 relative overflow-hidden">
      {/* Arrière-plan décoratif */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-rose-powder/5 blur-3xl" />

        {/* Motif discret */}
        <div className="absolute top-8 left-8 text-gold/10 font-playfair text-9xl italic select-none">❧</div>
        <div className="absolute bottom-8 right-8 text-gold/10 font-playfair text-9xl italic select-none rotate-180">❧</div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gold/40" />
            <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold">Témoignages</span>
            <div className="h-px w-16 bg-gold/40" />
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-cream-50 leading-tight mb-4">
            Ils nous ont fait confiance
          </h2>
          <p className="font-cormorant text-lg text-cream-50/60 italic">
            Des centaines de couples ont sublimé leur mariage avec notre miroir.
          </p>
        </motion.div>

        {/* Testimonial principal (actif) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="glass-card border-gold/20 bg-cream-50/5 p-8 lg:p-12 text-center">
            {/* Étoiles */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonials[activeIndex].stars }).map((_, i) => (
                <span key={i} className="text-gold text-xl">★</span>
              ))}
            </div>

            {/* Guillemet décoratif */}
            <div className="font-playfair text-6xl text-gold/30 leading-none mb-4 font-bold">"</div>

            {/* Texte */}
            <motion.p
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-cormorant text-xl lg:text-2xl italic text-cream-50/90 leading-relaxed mb-8"
            >
              {testimonials[activeIndex].text}
            </motion.p>

            {/* Auteur */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                <span className="font-playfair text-xs text-gold">{testimonials[activeIndex].initials}</span>
              </div>
              <div className="text-left">
                <p className="font-inter text-sm text-cream-50">{testimonials[activeIndex].author}</p>
                <p className="font-inter text-xs text-cream-50/40">{testimonials[activeIndex].date}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-3 mb-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`transition-all duration-300 ${
                i === activeIndex
                  ? 'w-8 h-1.5 bg-gold rounded-full'
                  : 'w-1.5 h-1.5 bg-cream-50/20 rounded-full hover:bg-gold/50'
              }`}
            />
          ))}
        </div>

        {/* Miniatures */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              onClick={() => setActiveIndex(i)}
              className={`p-4 text-left transition-all duration-300 border ${
                i === activeIndex
                  ? 'border-gold/40 bg-cream-50/10'
                  : 'border-cream-50/10 hover:border-gold/20 bg-transparent'
              }`}
            >
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <span key={si} className="text-gold text-[10px]">★</span>
                ))}
              </div>
              <p className="font-inter text-xs text-cream-50/60 line-clamp-2 leading-relaxed">
                {t.text.substring(0, 60)}...
              </p>
              <p className="font-inter text-[10px] text-gold/60 mt-2">{t.author}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
