'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useCart } from './CartProvider'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, total } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/30 backdrop-blur-sm z-50"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-cream-50 z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-cream-200">
              <div>
                <h2 className="font-playfair text-xl text-charcoal">Votre Panier</h2>
                <p className="text-xs font-inter text-muted mt-1 tracking-wider uppercase">
                  {items.length} article{items.length > 1 ? 's' : ''}
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:text-gold transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <ShoppingBag size={48} strokeWidth={1} className="text-cream-300" />
                  <p className="font-cormorant text-xl text-muted italic">Votre panier est vide</p>
                  <Link
                    href="/product"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary text-xs mt-2"
                  >
                    Personnaliser mon miroir
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      className="flex gap-4 pb-6 border-b border-cream-200"
                    >
                      {/* Miniature miroir */}
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cream-100 to-white border border-gold/30 flex-shrink-0 flex items-center justify-center shadow-md">
                        <span className="text-gold text-2xl">⬡</span>
                      </div>

                      <div className="flex-1">
                        <h3 className="font-playfair text-sm text-charcoal">Miroir Alliance Personnalisé</h3>
                        <p className="text-xs text-muted mt-1 font-cormorant italic">
                          {item.prenom1} & {item.prenom2}
                        </p>
                        {item.texte && (
                          <p className="text-[10px] text-muted/70 mt-1 font-inter line-clamp-2">
                            "{item.texte}"
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center border border-cream-300 hover:border-gold transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-sm font-inter w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center border border-cream-300 hover:border-gold transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-playfair text-charcoal">{(item.price * item.quantity).toFixed(2)}€</span>
                            <button onClick={() => removeItem(item.id)} className="text-muted hover:text-rose-blush transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-cream-200 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-inter text-sm tracking-wider uppercase text-muted">Total</span>
                  <span className="font-playfair text-2xl text-charcoal">{total.toFixed(2)}€</span>
                </div>
                <p className="text-xs text-muted font-inter text-center">Livraison offerte dès 60€ · France & Europe</p>
                <Link
                  href="/checkout"
                  className="btn-primary w-full justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  Commander — {total.toFixed(2)}€
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
