import { motion, useScroll, useTransform } from 'motion/react';
import { Menu as MenuIcon, Phone, MapPin, ChevronDown, Globe, User as UserIcon, ShoppingBag, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '../lib/LanguageContext';
import { Language } from '../lib/translations';
import { useAuth } from '../lib/firebase';
import { useCart } from '../lib/CartContext';
import { useTheme } from '../lib/ThemeContext';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [showLangs, setShowLangs] = useState(false);
  const { user, isAdmin, signIn, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { totalItems, setIsOpen } = useCart();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string }[] = [
    { code: 'it', label: 'IT' },
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'uz', label: 'UZ' },
    { code: 'ky', label: 'KY' },
  ];

  return (
    <nav className={`fixed top-[28px] left-0 w-full z-50 transition-all duration-1000 ${isScrolled ? 'bg-obsidian/40 backdrop-blur-xl py-6 border-b border-white/5' : 'bg-transparent py-10'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-2xl tracking-[0.3em] font-light text-accent">
          ДЕМ <span className="text-sand font-bold italic">&</span> КОФЕ
        </div>

        <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.2em] items-center">
          <a href="#menu" className="opacity-60 hover:opacity-100 transition-opacity border-b border-transparent hover:border-accent pb-1">{t.nav.menu}</a>
          <a href="#reviews" className="opacity-60 hover:opacity-100 transition-opacity border-b border-transparent hover:border-accent pb-1">{t.nav.reviews}</a>
          <a href="#about" className="opacity-60 hover:opacity-100 transition-opacity">{t.nav.history}</a>
          <a href="#contact" className="opacity-60 hover:opacity-100 transition-opacity">{t.nav.contact}</a>
          
          <div className="relative">
            <button 
              onClick={() => setShowLangs(!showLangs)}
              className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity uppercase tracking-widest text-[10px]"
            >
              <Globe size={14} />
              {language}
            </button>
            {showLangs && (
              <div className="absolute top-full right-0 mt-4 bg-white/[0.05] border border-white/10 py-2 w-20 shadow-2xl backdrop-blur-[30px] rounded-lg overflow-hidden">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setShowLangs(false);
                    }}
                    className={`w-full text-center py-2 text-[10px] hover:bg-accent hover:text-obsidian transition-colors ${language === lang.code ? 'text-accent' : 'text-sand/60'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button 
              onClick={() => user ? setShowUserMenu(!showUserMenu) : signIn()}
              className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity uppercase tracking-widest text-[10px]"
            >
              {user?.photoURL ? (
                <img src={user.photoURL} alt="" className="w-6 h-6 rounded-full border border-accent/20" />
              ) : (
                <UserIcon size={14} />
              )}
              {user ? user.displayName?.split(' ')[0] : 'Login'}
            </button>
            {showUserMenu && user && (
              <div className="absolute top-full right-0 mt-4 bg-white/[0.05] border border-white/10 py-4 w-48 shadow-2xl backdrop-blur-[30px] rounded-lg overflow-hidden">
                {isAdmin && (
                  <button 
                    onClick={() => {
                      const url = new URL(window.location.href);
                      url.searchParams.set('admin', 'true');
                      window.history.pushState({}, '', url);
                      window.dispatchEvent(new Event('popstate'));
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-6 py-3 text-[10px] uppercase tracking-widest text-accent hover:bg-accent hover:text-obsidian transition-colors"
                  >
                    Dashboard
                  </button>
                )}
                <button 
                  onClick={() => {
                    logout();
                    setShowUserMenu(false);
                  }}
                  className="w-full text-left px-6 py-3 text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100 hover:bg-white/5 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => setIsOpen(true)}
            className="relative opacity-60 hover:opacity-100 transition-opacity"
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-obsidian text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-pulse">
                {totalItems}
              </span>
            )}
          </button>

          <button 
            onClick={toggleTheme}
            className="opacity-60 hover:opacity-100 transition-opacity p-1.5 rounded-full hover:bg-accent/10"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <a href="#reservations" className="bg-accent text-obsidian px-8 py-3 font-bold hover:bg-sand transition-colors">{t.nav.book}</a>
        </div>

        <button className="md:hidden text-accent">
          <MenuIcon size={24} />
        </button>
      </div>
    </nav>
  );
}

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-40 pb-12 overflow-hidden px-6 md:px-12 bg-transparent">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian opacity-50"></div>
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        
        {/* Left Menu Panel */}
        <div className="md:col-span-4 flex flex-col justify-center py-4">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="text-accent text-[10px] uppercase tracking-[0.3em] mb-4">{t.hero.experience}</div>
            <h1 className="text-7xl lg:text-8xl leading-[0.9] mb-8 font-medium italic">{t.hero.title1}<br /><span className="text-accent font-bold not-italic">{t.hero.title2}</span></h1>
            <p className="text-sm text-sand/60 max-w-[320px] font-sans leading-relaxed mb-12">
              {t.hero.description}
            </p>

            <div className="space-y-6 border-l border-accent/30 pl-8">
              <div className="group cursor-pointer">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-xl group-hover:text-accent transition-colors font-serif italic text-sand/90">Tartufo Nero Risotto</span>
                  <span className="text-accent font-sans text-[10px] mb-1 tracking-tighter uppercase font-bold">4200 сом</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.15em] opacity-40 italic font-sans">Acquerello rice, black winter truffle</div>
              </div>
              <div className="group cursor-pointer">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-xl group-hover:text-accent transition-colors font-serif italic text-sand/90">Polpo Arrostito</span>
                  <span className="text-accent font-sans text-[10px] mb-1 tracking-tighter uppercase font-bold">3400 сом</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.15em] opacity-40 italic font-sans">Nduja crumble, smoked potato foam</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center Focal Piece */}
        <div className="md:col-span-4 relative flex items-center justify-center py-20">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-[450px] h-[450px] border border-accent/10 rounded-full hidden md:block" 
          />
          <div className="absolute w-[380px] h-[380px] border border-accent/5 rounded-full scale-110 blur-[1px] hidden md:block" />
          
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-[340px] h-[340px] rounded-full overflow-hidden shadow-[0_50px_100px_-20px_rgba(198,172,143,0.3)] group"
          >
            <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-obsidian flex items-center justify-center">
              <div className="w-[85%] h-[85%] rounded-full bg-[#1e1e1e] border-[12px] border-[#252525] relative overflow-hidden">
                 <img 
                  src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800" 
                  alt="Fine dish"
                  className="absolute inset-0 w-full h-full object-cover scale-150 transition-transform duration-2000 group-hover:scale-125"
                  referrerPolicy="no-referrer"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent"></div>
              </div>
            </div>
          </motion.div>

          <div className="absolute -bottom-12 flex gap-4 uppercase text-[9px] tracking-[0.4em] font-sans">
             <div className="px-5 py-2 border border-accent/50 text-accent bg-accent/5">Appetizers</div>
             <div className="px-5 py-2 border border-white/10 opacity-30">Entrées</div>
             <div className="px-5 py-2 border border-white/10 opacity-30">Dessert</div>
          </div>
        </div>

        {/* Right Interaction Panel */}
        <div className="md:col-span-4 flex flex-col justify-between py-4 text-right">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col items-end"
          >
            <div className="w-px h-32 bg-gradient-to-b from-accent to-transparent mb-8 mr-1"></div>
            <div className="text-[10px] tracking-[0.5em] uppercase text-accent mb-4">{t.hero.curated}</div>
            <h3 className="text-3xl font-light italic mb-10">{t.hero.wine}</h3>
            
            <div className="space-y-10">
               <div className="group cursor-pointer">
                 <div className="text-sm font-sans tracking-widest text-accent group-hover:text-sand transition-colors">2016 Tignanello Antinori</div>
                 <div className="text-[10px] opacity-40 font-sans tracking-[0.2em] uppercase mt-1">Sangiovese, Cabernet Franc</div>
               </div>
               <div className="group cursor-pointer">
                 <div className="text-sm font-sans tracking-widest text-accent group-hover:text-sand transition-colors">2018 Brunello di Montalcino</div>
                 <div className="text-[10px] opacity-40 font-sans tracking-[0.2em] uppercase mt-1">Biondi-Santi Riserva</div>
               </div>
            </div>
          </motion.div>

          <div className="flex justify-end gap-12 mt-16 md:mt-0 font-sans">
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-accent mb-2">{t.hero.location}</div>
              <div className="text-xs font-light tracking-wide leading-relaxed">Via Dante, 14<br />20121 Milano</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-accent mb-2">{t.hero.open}</div>
              <div className="text-xs font-light tracking-wide leading-relaxed">Tue — Sun<br />18:30 — 23:00</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
