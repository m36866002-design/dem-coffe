import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Smartphone, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useCart } from '../lib/CartContext';
import { useTheme } from '../lib/ThemeContext';

export function Checkout({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { t } = useLanguage();
  const { totalPrice, clearCart } = useCart();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [method, setMethod] = useState<'card' | 'mbank'>('card');
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate payment
    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        clearCart();
        onClose();
      }, 3000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 sm:p-12">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className={`fixed inset-0 backdrop-blur-md transition-colors duration-700 ${
              isDark ? 'bg-obsidian/40' : 'bg-black/20'
            }`}
          />

          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className={`relative w-full max-w-xl backdrop-blur-[40px] border p-8 md:p-12 shadow-3xl overflow-hidden rounded-xl transition-all duration-700 ${
              isDark ? 'bg-white/[0.03] border-white/10' : 'bg-obsidian/95 border-accent/20'
            }`}
          >
            {isSuccess ? (
              <div className="py-20 text-center space-y-6">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-accent/20"
                >
                  <CheckCircle2 size={40} className="text-obsidian" />
                </motion.div>
                <h2 className="text-3xl font-serif italic text-accent">Payment Successful!</h2>
                <p className="text-sand/60 text-sm uppercase tracking-widest leading-relaxed px-12">
                  Thank you for your order. Your perfect coffee experience is being prepared.
                </p>
              </div>
            ) : (
              <>
                <button onClick={onClose} className="absolute top-8 right-8 text-sand/20 hover:text-accent transition-colors">
                  <X size={24} />
                </button>

                <h2 className="text-3xl font-serif italic mb-10 text-accent">{t.checkout.title}</h2>

                <div className="space-y-12">
                  <div className="space-y-6">
                    <label className="text-[10px] uppercase tracking-[0.3em] text-accent/60 block">{t.checkout.method}</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setMethod('card')}
                        className={`flex flex-col items-center gap-4 p-6 border transition-all duration-500 ${method === 'card' ? 'bg-accent border-accent text-obsidian shadow-lg' : 'bg-white/5 border-white/5 text-sand/40 hover:border-white/10'}`}
                      >
                        <CreditCard size={24} />
                        <span className="text-[10px] uppercase tracking-widest font-bold">{t.checkout.card}</span>
                      </button>
                      <button 
                        onClick={() => setMethod('mbank')}
                        className={`flex flex-col items-center gap-4 p-6 border transition-all duration-500 ${method === 'mbank' ? 'bg-accent border-accent text-obsidian shadow-lg' : 'bg-white/5 border-white/5 text-sand/40 hover:border-white/10'}`}
                      >
                        <Smartphone size={24} />
                        <span className="text-[10px] uppercase tracking-widest font-bold">{t.checkout.mbank}</span>
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handlePay} className="space-y-8 animate-in fade-in duration-700">
                    {method === 'card' ? (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest text-accent">{t.checkout.cardNumber}</label>
                          <input 
                            required 
                            placeholder="Элкарт, VISA, MasterCard" 
                            className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none text-sand font-mono tracking-widest" 
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-accent">{t.checkout.expiry}</label>
                            <input 
                              required 
                              placeholder="MM/YY" 
                              className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none text-sand font-mono" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-accent">{t.checkout.cvv}</label>
                            <input 
                              required 
                              placeholder="***" 
                              type="password" 
                              className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none text-sand font-mono" 
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-8">
                         <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-accent">{t.checkout.phone}</label>
                            <input 
                              required 
                              placeholder="+996 *** *** ***" 
                              className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none text-sand font-mono tracking-wider" 
                            />
                         </div>
                         <div className="p-6 bg-accent/5 border border-accent/10 space-y-4">
                           <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-accent">
                             <span>Merchant ID</span>
                             <span className="font-bold">DEM-COFFEE-KG-883</span>
                           </div>
                           <p className="text-[11px] text-sand/40 italic leading-relaxed">
                             После нажатия кнопки оплаты, вы получите запрос на подтверждение в приложении MBank.
                           </p>
                         </div>
                      </div>
                    )}

                    <div className="pt-8 border-t border-accent/10">
                      <div className="flex justify-between items-end mb-8">
                        <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">{t.cart.total}</span>
                        <span className="text-3xl font-serif italic text-accent">{totalPrice.toLocaleString()} сом</span>
                      </div>
                      <button 
                        disabled={loading}
                        className="w-full py-5 bg-accent text-obsidian text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-sand transition-all duration-500 shadow-xl shadow-accent/20 disabled:opacity-50"
                      >
                        {loading ? 'Processing...' : t.checkout.pay}
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
