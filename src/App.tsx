/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero } from './components/Layout';
import { Menu, Reservations, Reviews, AdminDashboard } from './components/Menu';
import { WeatherTicker } from './components/WeatherTicker';
import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { LanguageProvider, useLanguage } from './lib/LanguageContext';
import { AuthProvider } from './lib/firebase';
import { CartProvider } from './lib/CartContext';
import { ThemeProvider, useTheme } from './lib/ThemeContext';
import { Cart } from './components/Cart';
import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

function MainContent() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [isAdminView, setIsAdminView] = useState(false);
  const siteUrl = window.location.origin;
  const isDark = theme === 'dark';

  useEffect(() => {
    const checkAdminParam = () => {
      const urlParams = new URLSearchParams(window.location.search);
      setIsAdminView(urlParams.get('admin') === 'true');
    };

    checkAdminParam();
    window.addEventListener('popstate', checkAdminParam);
    return () => window.removeEventListener('popstate', checkAdminParam);
  }, []);

  return (
    <div className="relative text-sand min-h-screen overflow-x-hidden selection:bg-accent selection:text-obsidian font-serif bg-obsidian transition-colors duration-700">
      {/* Absolute background image for true glass effect */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src={isDark 
            ? "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000"
            : "https://images.unsplash.com/photo-1447933630913-221b4a609d47?auto=format&fit=crop&q=80&w=2000"
          }
          className="w-full h-full object-cover opacity-20 scale-105 blur-[2px] transition-opacity duration-1000" 
          alt=""
        />
        <div className={`absolute inset-0 transition-colors duration-1000 ${
          isDark 
            ? 'bg-gradient-to-br from-obsidian via-obsidian/80 to-obsidian/40' 
            : 'bg-gradient-to-br from-obsidian/10 via-obsidian/5 to-transparent'
        }`}></div>
      </div>

      {isAdminView && <AdminDashboard />}
      <WeatherTicker />
      
      {/* Background Subtle Textures */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Dynamic spot gradients */}
        <div className={`absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full blur-[150px] animate-pulse-slow transition-colors duration-1000 ${isDark ? 'bg-accent/20' : 'bg-accent/10'}`}></div>
        <div className={`absolute bottom-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full blur-[130px] animate-pulse-slower transition-colors duration-1000 ${isDark ? 'bg-[#22333B]/40' : 'bg-blue-200/20'}`}></div>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-[200px] transition-colors duration-1000 ${isDark ? 'bg-white/[0.05]' : 'bg-accent/[0.05]'}`}></div>
        
        {/* Subtle noise/grain effect */}
        <div className={`absolute inset-0 mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] transition-opacity duration-1000 ${isDark ? 'opacity-[0.05]' : 'opacity-[0.03]'}`}></div>
      </div>

      {/* Side Accents */}
      <div className="fixed top-1/2 left-4 z-40 text-[9px] uppercase tracking-[0.4em] opacity-20 -translate-y-1/2 -rotate-180 pointer-events-none hidden lg:block" style={{ writingMode: 'vertical-rl' }}>
        Established in Milan
      </div>
      <div className="fixed top-1/2 right-4 z-40 text-[9px] uppercase tracking-[0.4em] opacity-20 -translate-y-1/2 pointer-events-none hidden lg:block" style={{ writingMode: 'vertical-rl' }}>
        Michelin Star Experience
      </div>

      {/* Bottom Accent */}
      <div className="fixed bottom-0 left-0 w-full h-1 z-40 bg-gradient-to-r from-transparent via-accent/20 to-transparent pointer-events-none"></div>

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        
        {/* About Section - Adapted to Immersive UI */}
        <section id="about" className="py-40 relative px-6 md:px-12 bg-transparent">
          <div className="max-w-7xl mx-auto grid grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="col-span-12 lg:col-span-5 relative"
            >
              <div className="aspect-[4/5] overflow-hidden border border-accent/10 shadow-2xl relative group">
                <img 
                  src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=1200" 
                  alt="Chef at work" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-accent/90 backdrop-blur-sm hidden md:flex items-center justify-center p-4">
                <div className="text-obsidian flex flex-col items-center">
                  <span className="text-4xl font-bold italic">1984</span>
                  <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-center">{t.about.since}</span>
                </div>
              </div>
            </motion.div>

            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <span className="text-accent text-[11px] uppercase tracking-[0.3em] mb-4 block">{t.about.subtitle}</span>
              <h2 className="text-5xl md:text-7xl mb-8 font-light italic leading-tight">{t.about.title} <br /><span className="text-accent font-bold not-italic">{t.about.titleAccent}</span></h2>
              <div className="space-y-6 text-sand/60 text-lg leading-relaxed font-sans">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>
              <div className="w-24 h-px bg-accent/30 mt-12"></div>
            </div>
          </div>
        </section>

        <Menu />
        
        <Reviews />

        <Reservations />
      </main>

      {/* Footer - Adapted to Immersive UI */}
      <footer id="contact" className="py-24 relative z-10 mx-6 md:mx-12 border-t border-accent/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-1">
               <div className="text-2xl tracking-[0.2em] font-light text-accent mb-8">
                ДЕМ <span className="text-sand font-bold italic">&</span> КОФЕ
              </div>
              <p className="text-sand/40 text-sm font-sans leading-relaxed">
                Создаем атмосферу уюта и вдохновения через искусство обжарки и безупречный вкус кофе.
              </p>
            </div>
            
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-accent mb-8">{t.footer.hours}</h4>
              <ul className="text-xs text-sand/60 space-y-4 font-sans">
                <li>Lun — Ven: 12:00 — 23:00</li>
                <li>Sab — Dom: 11:00 — 00:00</li>
              </ul>
            </div>

                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-accent mb-8">{t.footer.address}</h4>
                  <p className="text-xs text-sand/60 leading-relaxed font-sans">
                    Улица Мира 12<br />
                    Бишкек, Кыргызстан
                  </p>
                </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-accent mb-8">{t.footer.social}</h4>
              <div className="flex gap-6 mb-8">
                <a href="#" className="opacity-40 hover:opacity-100 transition-opacity text-sand">
                  <Instagram size={18} />
                </a>
                <a href="#" className="opacity-40 hover:opacity-100 transition-opacity text-sand">
                  <Facebook size={18} />
                </a>
                <a href="#" className="opacity-40 hover:opacity-100 transition-opacity text-sand">
                  <Twitter size={18} />
                </a>
              </div>
              <div className="p-2 bg-white/5 border border-accent/10 inline-block">
                <QRCodeSVG 
                  value={siteUrl} 
                  size={64} 
                  bgColor="transparent" 
                  fgColor="var(--color-accent)" 
                  level="L"
                  includeMargin={false}
                />
                <div className="text-[8px] uppercase tracking-widest text-accent mt-2 text-center opacity-40">Scan to visit</div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase tracking-[0.3em] opacity-30">
            <span>© 2024 Дем Кофе. {t.footer.copy}</span>
            <div className="flex gap-12">
              <a href="#" className="hover:text-accent transition-colors">Privacy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <CartProvider>
            <Cart />
            <MainContent />
          </CartProvider>
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
