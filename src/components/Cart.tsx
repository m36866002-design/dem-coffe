import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../lib/CartContext';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';
import { Checkout } from './Checkout';

export function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems, isOpen, setIsOpen } = useCart();
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);

  return (
    <>
      <Checkout isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className={`fixed inset-0 backdrop-blur-sm z-[200] transition-colors duration-700 ${
              isDark ? 'bg-obsidian/80' : 'bg-black/20'
            }`}
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed top-0 right-0 h-full w-full max-w-md backdrop-blur-[40px] border-l z-[201] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-all duration-700 ${
              isDark ? 'bg-white/[0.03] border-white/10' : 'bg-obsidian/95 border-accent/20'
            }`}
          >
            <div className={`p-8 border-b flex justify-between items-center transition-all duration-700 ${
              isDark ? 'border-white/5 bg-white/5' : 'border-accent/10 bg-accent/5'
            }`}>
              <div className="flex items-center gap-4">
                <ShoppingBag className="text-accent" size={20} />
                <h2 className="text-xl font-serif italic text-accent">{t.cart.title}</h2>
                <span className="bg-accent text-obsidian text-[10px] font-bold px-2 py-0.5 rounded-full">{totalItems}</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-sand/40 hover:text-accent transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 font-sans">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-20 py-20">
                  <ShoppingBag size={64} className="mb-6" />
                  <p className="uppercase tracking-[0.3em] text-[10px]">{t.cart.empty}</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-6 group">
                    {item.image && (
                      <div className="w-20 h-20 bg-accent/5 border border-accent/10 overflow-hidden">
                        <img src={item.image} className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0" />
                      </div>
                    )}
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-serif italic text-sand">{item.name?.[language] || item.name?.['en'] || 'Item'}</h4>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-500/40 hover:text-red-500 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="text-accent text-xs font-bold">{item.price}</div>
                      
                      <div className="flex items-center gap-4 pt-2">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 border border-accent/20 flex items-center justify-center hover:bg-accent/10 hover:border-accent transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 border border-accent/20 flex items-center justify-center hover:bg-accent/10 hover:border-accent transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 border-t border-accent/10 bg-accent/5 space-y-6">
                <div className="flex justify-between items-center text-accent">
                  <span className="text-[10px] uppercase tracking-widest">{t.cart.total}</span>
                  <span className="text-2xl font-serif italic">{totalPrice.toLocaleString()} сом</span>
                </div>
                <button 
                  onClick={() => {
                    setIsCheckoutOpen(true);
                    setIsOpen(false);
                  }}
                  className="w-full py-5 bg-accent text-obsidian uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-sand transition-all duration-500 shadow-xl shadow-accent/20"
                >
                  {t.cart.checkout}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
    </>
  );
}
