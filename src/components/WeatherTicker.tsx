import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Cloud, Sun, CloudRain, Wind } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';

export function WeatherTicker() {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [weather, setWeather] = useState<{ temp: number; condition: string } | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        // Uzgen, Kyrgyzstan coordinates
        const lat = 40.7687;
        const lon = 73.2982;
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const data = await response.json();
        if (data.current_weather) {
          setWeather({
            temp: Math.round(data.current_weather.temperature),
            condition: getWeatherIcon(data.current_weather.weathercode)
          });
        }
      } catch (error) {
        console.error('Weather fetch error:', error);
      }
    }

    fetchWeather();
    const interval = setInterval(fetchWeather, 600000); // Update every 10 mins
    return () => clearInterval(interval);
  }, []);

  function getWeatherIcon(code: number) {
    if (code === 0) return 'sun';
    if (code <= 3) return 'cloud';
    if (code >= 51 && code <= 67) return 'rain';
    return 'cloud';
  }

  const getTickerText = () => {
    const translations: any = {
      it: "Sconto del 10% per i nuovi ospiti • Benvenuti all'Uzgen Grand • Prova il nostro vero caffè italiano • ",
      en: "10% Discount for new guests • Welcome to Uzgen Grand • Taste our authentic Italian coffee • ",
      ru: "Скидка 10% для новых гостей • Добро пожаловать в Uzgen Grand • Попробуйте наш настоящий итальянский кофе • ",
      uz: "Yangi mehmonlar uchun 10% chegirma • Uzgen Grand-ga xush kelibsiz • Haqiqiy italyan qahvamizni tatib ko'ring • ",
      ky: "Жаңы коноктор үчүн 10% арзандатуу • Uzgen Grand-ка кош келиңиз • Биздин чыныгы италиялык кофени татып көрүңүз • "
    };
    return translations[language] || translations.en;
  };

  const getWeatherText = () => {
    const labels: any = {
      it: 'Meteo Uzgen',
      en: 'Uzgen Weather',
      ru: 'Погода в Узгене',
      uz: "O'zgan ob-havosi",
      ky: 'Өзгөн аба ырайы'
    };
    return `${labels[language] || labels.en}: ${weather ? `${weather.temp}°C` : '--°C'}`;
  };

  return (
    <div className={`fixed top-0 left-0 w-full backdrop-blur-[20px] border-b py-1.5 overflow-hidden whitespace-nowrap flex items-center z-[60] transition-colors duration-700 ${
      isDark ? 'bg-white/[0.03] border-white/5' : 'bg-obsidian/[0.03] border-accent/10'
    }`}>
      <div className={`flex items-center px-4 shrink-0 border-r bg-transparent relative z-10 backdrop-blur-md transition-colors duration-700 ${
        isDark ? 'border-white/10' : 'border-accent/20'
      }`}>
        {weather?.condition === 'sun' && <Sun size={12} className="text-yellow-500 mr-2" />}
        {weather?.condition === 'cloud' && <Cloud size={12} className="text-accent/60 mr-2" />}
        {weather?.condition === 'rain' && <CloudRain size={12} className="text-blue-500 mr-2" />}
        <span className="text-[9px] uppercase tracking-widest text-accent font-medium">
          {getWeatherText()}
        </span>
      </div>
      
      <div className="flex overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          <span className="text-[9px] uppercase tracking-[0.2em] text-sand/60 px-4">
            {getTickerText()}{getTickerText()}{getTickerText()}{getTickerText()}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
