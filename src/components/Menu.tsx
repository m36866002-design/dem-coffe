import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../lib/data';
import { Phone, MapPin, Star, Send, Trash2, CheckCircle, XCircle, LayoutDashboard, LogIn, ExternalLink } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { db, auth, useAuth } from '../lib/firebase';
import { useCart } from '../lib/CartContext';
import { useTheme } from '../lib/ThemeContext';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  serverTimestamp, 
  Timestamp,
  updateDoc,
  deleteDoc,
  doc,
  setDoc,
  getDocs
} from 'firebase/firestore';
import { MenuItem as MenuItemType } from '../lib/data';

interface ReviewData {
  id: string;
  authorName: string;
  authorEmail: string;
  rating: number;
  comment: string;
  createdAt: Timestamp;
  approved: boolean;
  userId: string;
}

export function Reviews() {
  const { t, language } = useLanguage();
  const { user, signIn } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, 'reviews'),
      where('approved', '==', true),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ReviewData));
      setReviews(docs);
    });

    return unsubscribe;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      await signIn();
      return;
    }

    if (!newComment.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        authorName: user.displayName || 'Guest',
        authorEmail: user.email,
        rating: newRating,
        comment: newComment,
        approved: false,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });
      setNewComment('');
      setNewRating(5);
      alert('Review submitted! It will appear once approved by an admin.');
    } catch (e) {
      console.error(e);
      alert('Error submitting review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className={`py-40 backdrop-blur-sm relative z-10 px-6 md:px-12 border-y border-accent/10 transition-colors duration-700 ${
      isDark ? 'bg-white/[0.01]' : 'bg-obsidian/[0.02]'
    }`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-5">
            <span className="text-accent uppercase tracking-[0.5em] text-[10px] mb-6 block">{t.reviews.subtitle}</span>
            <h2 className="text-6xl font-medium italic mb-10 leading-tight">{t.reviews.title1} <br /><span className="text-accent font-bold not-italic">{t.reviews.title2}</span></h2>
            
            <div className="space-y-12 mb-16">
              {reviews.length === 0 ? (
                <p className="text-sand/30 italic">{t.reviews.empty}</p>
              ) : (
                reviews.slice(0, 5).map((review) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    key={review.id} 
                    className="border-l border-accent/20 pl-8"
                  >
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} fill={i < review.rating ? "var(--color-accent)" : "transparent"} className={i < review.rating ? "text-accent" : "text-white/10"} />
                      ))}
                    </div>
                    <p className="text-sand/80 italic text-xl mb-6 font-serif">"{review.comment}"</p>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-accent">— {review.authorName}</div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className={`backdrop-blur-[20px] p-12 border shadow-2xl relative overflow-hidden group transition-all duration-700 ${
              isDark ? 'bg-white/[0.05] border-white/10' : 'bg-obsidian/[0.03] border-accent/10'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <h3 className="text-2xl font-light italic mb-8 relative z-10">{t.reviews.formTitle}</h3>
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent">{t.reviews.rating}</label>
                  <div className="flex gap-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className={`transition-all ${newRating >= star ? 'text-accent' : 'text-white/10'}`}
                      >
                        <Star size={24} fill={newRating >= star ? "currentColor" : "transparent"} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-accent">{t.reviews.comment}</label>
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    required
                    placeholder={t.reviews.placeholder}
                    className="w-full bg-transparent border-b border-accent/20 py-4 focus:border-accent outline-none transition-colors placeholder:text-sand/10 text-sand font-sans text-sm min-h-[120px] resize-none"
                  />
                </div>

                <button 
                  disabled={isSubmitting}
                  className="w-full py-5 bg-accent text-obsidian uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-sand transition-all duration-500 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <Send size={14} />
                  {isSubmitting ? t.reviews.submitting : (user ? t.reviews.submit : t.reviews.signIn)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdminDashboard() {
  const { user, isAdmin, logout } = useAuth();
  const { language } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [view, setView] = useState<'reviews' | 'reservations' | 'menu'>('reviews');

  // Menu Form State
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [newItemData, setNewItemData] = useState({
    name: { it: '', en: '', ru: '', uz: '', ky: '' },
    description: { it: '', en: '', ru: '', uz: '', ky: '' },
    price: '',
    calories: '',
    category: 'Antipasti',
    image: '',
    order: 0
  });

  useEffect(() => {
    if (!isAdmin) return;

    const unsubReviews = onSnapshot(query(collection(db, 'reviews'), orderBy('createdAt', 'desc')), (snap) => {
      setReviews(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as ReviewData)));
    });

    const unsubRes = onSnapshot(query(collection(db, 'reservations'), orderBy('createdAt', 'desc')), (snap) => {
      setReservations(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubMenu = onSnapshot(query(collection(db, 'menuItems'), orderBy('order', 'asc')), (snap) => {
      setMenuItems(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubReviews();
      unsubRes();
      unsubMenu();
    };
  }, [isAdmin]);

  if (!isAdmin) return null;

  const toggleApproval = async (id: string, current: boolean) => {
    await updateDoc(doc(db, 'reviews', id), { approved: !current });
  };

  const deleteReview = async (id: string) => {
    if (window.confirm('Удалить этот отзыв?')) {
      await deleteDoc(doc(db, 'reviews', id));
    }
  };

  const saveMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await updateDoc(doc(db, 'menuItems', editingItem.id), { ...newItemData, updatedAt: serverTimestamp() });
      } else {
        await addDoc(collection(db, 'menuItems'), { ...newItemData, updatedAt: serverTimestamp() });
      }
      setIsAddingItem(false);
      setEditingItem(null);
      setNewItemData({
        name: { it: '', en: '', ru: '', uz: '', ky: '' },
        description: { it: '', en: '', ru: '', uz: '', ky: '' },
        price: '',
        calories: '',
        category: 'Antipasti',
        image: '',
        order: menuItems.length
      });
    } catch (err) {
      console.error(err);
      alert('Ошибка при сохранении блюда');
    }
  };

  const editItem = (item: any) => {
    setEditingItem(item);
    setNewItemData({
      ...item,
      name: { 
        it: item.name?.it || '', 
        en: item.name?.en || '', 
        ru: item.name?.ru || '', 
        uz: item.name?.uz || '', 
        ky: item.name?.ky || '' 
      },
      description: { 
        it: item.description?.it || '', 
        en: item.description?.en || '', 
        ru: item.description?.ru || '', 
        uz: item.description?.uz || '', 
        ky: item.description?.ky || '' 
      }
    });
    setIsAddingItem(true);
  };

  const deleteMenuItem = async (id: string) => {
    if (window.confirm('Удалить это блюдо?')) {
      await deleteDoc(doc(db, 'menuItems', id));
    }
  };

  const initializeMenu = async () => {
    if (!window.confirm('Это заполнит базу данных стандартными блюдами. Продолжить?')) return;
    try {
      for (const item of MENU_ITEMS) {
        await addDoc(collection(db, 'menuItems'), {
          ...item,
          order: parseInt(item.id),
          updatedAt: serverTimestamp()
        });
      }
      alert('Меню успешно инициализировано');
    } catch (err) {
      console.error(err);
      alert('Ошибка при инициализации меню');
    }
  };

  const initializeReviews = async () => {
    if (!window.confirm('Это заполнит базу данных начальными отзывами. Продолжить?')) return;
    try {
      const seedReviews = [
        { authorName: 'Алексей', authorEmail: 'alex@example.com', rating: 5, comment: 'Лучший капучино, который я пробовал! Атмосфера потрясающая и очень уютная.', approved: true, userId: 'seed1', createdAt: serverTimestamp() },
        { authorName: 'Мария', authorEmail: 'maria@example.com', rating: 5, comment: 'Обслуживание на высшем уровне. Десерты просто тают во рту, особенно чизкейк.', approved: true, userId: 'seed2', createdAt: serverTimestamp() },
        { authorName: 'Эрмек', authorEmail: 'ermek@example.com', rating: 5, comment: 'Очень уютное место с лучшим кофе в городе. Рекомендую попробовать их фирменный раф.', approved: true, userId: 'seed3', createdAt: serverTimestamp() },
        { authorName: 'София', authorEmail: 'sofia@example.com', rating: 5, comment: 'Прекрасное место для работы и отдыха. Обязательно вернемся за атмосферой и десертами!', approved: true, userId: 'seed4', createdAt: serverTimestamp() },
      ];
      for (const review of seedReviews) {
        await addDoc(collection(db, 'reviews'), review);
      }
      alert('Отзывы успешно инициализированы');
    } catch (err) {
      console.error(err);
      alert('Ошибка при инициализации отзывов');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-obsidian/95 backdrop-blur-xl overflow-y-auto p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-16 border-b border-accent/10 pb-10">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-accent/20 flex items-center justify-center">
              <LayoutDashboard className="text-accent" />
            </div>
            <div>
              <h1 className="text-3xl italic">Панель управления</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-accent">{user?.email}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={initializeReviews}
              className="text-[10px] uppercase tracking-[0.3em] bg-accent/5 text-accent px-4 py-2 border border-accent/10 hover:bg-accent/10 transition-colors"
            >
              Заполнить отзывы
            </button>
            <button 
              onClick={initializeMenu}
              className="text-[10px] uppercase tracking-[0.3em] bg-accent/10 text-accent px-4 py-2 border border-accent/20 hover:bg-accent/20 transition-colors"
            >
              Заполнить меню
            </button>
            <button onClick={logout} className="text-[10px] uppercase tracking-[0.3em] text-accent hover:text-sand transition-colors">Выйти</button>
          </div>
        </header>

        <div className="flex flex-wrap gap-8 mb-12">
          <button 
            onClick={() => setView('reviews')}
            className={`text-xs uppercase tracking-[0.3em] pb-2 transition-all ${view === 'reviews' ? 'text-accent border-b border-accent' : 'text-sand/30'}`}
          >
            Отзывы ({reviews.length})
          </button>
          <button 
            onClick={() => setView('reservations')}
            className={`text-xs uppercase tracking-[0.3em] pb-2 transition-all ${view === 'reservations' ? 'text-accent border-b border-accent' : 'text-sand/30'}`}
          >
            Бронирования ({reservations.length})
          </button>
          <button 
            onClick={() => setView('menu')}
            className={`text-xs uppercase tracking-[0.3em] pb-2 transition-all ${view === 'menu' ? 'text-accent border-b border-accent' : 'text-sand/30'}`}
          >
            Редактор меню ({menuItems.length})
          </button>
        </div>

        {view === 'reviews' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white/[0.02] border border-accent/10 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-[10px] uppercase tracking-[0.3em] text-accent/60">{r.authorName}</div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={8} fill={i < r.rating ? "var(--color-accent)" : "transparent"} className={i < r.rating ? "text-accent" : "text-white/10"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sand/80 font-serif italic text-lg mb-8">"{r.comment}"</p>
                </div>
                <div className="flex justify-between items-center pt-6 border-t border-accent/5">
                  <div className="flex gap-4">
                    <button 
                      onClick={() => toggleApproval(r.id, r.approved)}
                      className={`text-[9px] uppercase tracking-[0.2em] px-4 py-2 border ${r.approved ? 'border-green-500/20 text-green-500 bg-green-500/5' : 'border-accent/20 text-accent bg-accent/5'}`}
                    >
                      {r.approved ? 'Одобрено' : 'Ожидание'}
                    </button>
                  </div>
                  <button onClick={() => deleteReview(r.id)} className="text-white/20 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {view === 'reservations' && (
          <div className="bg-white/[0.02] border border-accent/10 overflow-hidden">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-accent/10 text-accent uppercase tracking-widest bg-accent/5">
                  <th className="p-6">Дата</th>
                  <th className="p-6">Гость</th>
                  <th className="p-6">Мест</th>
                  <th className="p-6">Телефон</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((res) => (
                  <tr key={res.id} className="border-b border-accent/5 hover:bg-white/[0.01]">
                    <td className="p-6 font-bold">{res.date}</td>
                    <td className="p-6 text-sand/80 italic font-serif text-sm">{res.name}</td>
                    <td className="p-6 text-accent">{res.people}</td>
                    <td className="p-6 opacity-30">{res.phone || res.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === 'menu' && (
          <div className="space-y-12">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl italic font-serif text-accent">Блюда меню</h2>
              <button 
                onClick={() => setIsAddingItem(true)}
                className="text-[10px] uppercase tracking-[0.3em] bg-accent text-obsidian px-6 py-3 font-bold"
              >
                Добавить новое
              </button>
            </div>

            {(isAddingItem || editingItem) && (
              <div className="bg-white/[0.02] border border-accent/20 p-10 backdrop-blur-xl mb-12">
                <form onSubmit={saveMenuItem} className="space-y-8 text-sans">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <label className="text-[10px] uppercase tracking-widest text-accent flex justify-between items-center">
                        <span>Названия на разных языках</span>
                        <span className="text-[8px] opacity-40 capitalize italic">(IT / EN / RU / UZ / KY)</span>
                      </label>
                      <div className="grid grid-cols-1 gap-4">
                        <input placeholder="Italiano" value={newItemData.name.it} onChange={(e) => setNewItemData({...newItemData, name: {...newItemData.name, it: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm font-serif italic" />
                        <input placeholder="English" value={newItemData.name.en} onChange={(e) => setNewItemData({...newItemData, name: {...newItemData.name, en: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" />
                        <input placeholder="Русский" value={newItemData.name.ru} onChange={(e) => setNewItemData({...newItemData, name: {...newItemData.name, ru: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" />
                        <input placeholder="O'zbekcha" value={newItemData.name.uz} onChange={(e) => setNewItemData({...newItemData, name: {...newItemData.name, uz: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" />
                        <input placeholder="Кыргызча" value={newItemData.name.ky} onChange={(e) => setNewItemData({...newItemData, name: {...newItemData.name, ky: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <label className="text-[10px] uppercase tracking-widest text-accent">Описания</label>
                      <div className="grid grid-cols-1 gap-4">
                        <input placeholder="Italiano Desc" value={newItemData.description.it} onChange={(e) => setNewItemData({...newItemData, description: {...newItemData.description, it: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-xs italic" />
                        <input placeholder="English Desc" value={newItemData.description.en} onChange={(e) => setNewItemData({...newItemData, description: {...newItemData.description, en: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-xs" />
                        <input placeholder="Русский" value={newItemData.description.ru} onChange={(e) => setNewItemData({...newItemData, description: {...newItemData.description, ru: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-xs" />
                        <input placeholder="O'zbekcha" value={newItemData.description.uz} onChange={(e) => setNewItemData({...newItemData, description: {...newItemData.description, uz: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-xs" />
                        <input placeholder="Кыргызча" value={newItemData.description.ky} onChange={(e) => setNewItemData({...newItemData, description: {...newItemData.description, ky: e.target.value}})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-xs" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-accent">Цена</label>
                        <input placeholder="2500 сом" value={newItemData.price} onChange={(e) => setNewItemData({...newItemData, price: e.target.value})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" required />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-accent">Калории</label>
                        <input placeholder="450 kcal" value={newItemData.calories} onChange={(e) => setNewItemData({...newItemData, calories: e.target.value})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-accent">Категория</label>
                        <select value={newItemData.category} onChange={(e) => setNewItemData({...newItemData, category: e.target.value as any})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm cursor-pointer" >
                           <option className="bg-obsidian" value="Antipasti">Antipasti</option>
                           <option className="bg-obsidian" value="Primi">Primi</option>
                           <option className="bg-obsidian" value="Secondi">Secondi</option>
                           <option className="bg-obsidian" value="Dolci">Dolci</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-accent">Порядок</label>
                        <input type="number" value={newItemData.order} onChange={(e) => setNewItemData({...newItemData, order: parseInt(e.target.value)})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-accent">URL изображения</label>
                        <input placeholder="https://..." value={newItemData.image} onChange={(e) => setNewItemData({...newItemData, image: e.target.value})} className="w-full bg-transparent border-b border-accent/10 py-2 focus:border-accent outline-none text-sand text-sm" />
                     </div>
                  </div>

                  <div className="flex gap-4">
                    <button type="submit" className="bg-accent text-obsidian px-12 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-sand transition-all">
                      {editingItem ? 'Обновить блюдо' : 'Добавить в меню'}
                    </button>
                    <button type="button" onClick={() => { setIsAddingItem(false); setEditingItem(null); }} className="border border-white/10 text-sand/60 px-12 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                      Отмена
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
              {menuItems.map((item) => (
                <div key={item.id} className="bg-white/[0.02] border border-accent/10 p-6 flex flex-col group">
                  <div className="aspect-video mb-6 overflow-hidden border border-accent/5">
                    <img src={item.image} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-serif italic text-xl text-sand">{item.name?.[language] || item.name?.['en'] || 'Без названия'}</h4>
                    <div className="text-right">
                      <div className="text-accent text-xs font-bold">{item.price}</div>
                      {item.calories && <div className="text-[8px] opacity-40 uppercase tracking-tighter">{item.calories}</div>}
                    </div>
                  </div>
                  <div className="text-[9px] uppercase tracking-widest text-accent/40 mb-4">{item.category}</div>
                  <div className="mt-auto flex gap-4 pt-4 border-t border-accent/5">
                    <button 
                      onClick={() => editItem(item)}
                      className="text-[9px] uppercase tracking-widest text-accent hover:text-sand"
                    >
                      Изменить
                    </button>
                    <button 
                      onClick={() => deleteMenuItem(item.id)}
                      className="text-[9px] uppercase tracking-widest text-red-500/60 hover:text-red-500"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <button 
        onClick={() => {
          const url = new URL(window.location.href);
          url.searchParams.delete('admin');
          window.history.pushState({}, '', url);
          window.dispatchEvent(new Event('popstate'));
        }} 
        className="fixed bottom-12 right-12 text-[10px] uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-opacity"
      >
        Закрыть панель
      </button>
    </div>
  );
}

export function Menu() {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const categories = ['All', 'Antipasti', 'Primi', 'Secondi', 'Dolci'] as const;
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('All');
  const [menuItems, setMenuItems] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'menuItems'), orderBy('order', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        setMenuItems(MENU_ITEMS);
      } else {
        setMenuItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      }
    }, (error) => {
      console.error("Firestore Menu Error:", error);
      setMenuItems(MENU_ITEMS);
    });
    return unsubscribe;
  }, []);

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-40 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.5em] text-[10px] mb-6 block"
          >
            {t.menu.subtitle}
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-medium italic">{t.menu.title}</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-10 md:gap-20 mb-24 border-b border-accent/10 pb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs uppercase tracking-[0.3em] font-sans transition-all relative py-2 ${
                activeCategory === cat ? 'text-accent' : 'text-sand/30 hover:text-sand'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div 
                  layoutId="activeTabMenu"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-accent"
                />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-16">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-16 gap-y-16 col-span-2"
            >
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <div key={item.id} className={`group relative flex flex-col gap-6 items-start p-8 backdrop-blur-md border transition-all duration-700 ${
                    isDark ? 'bg-white/[0.03] border-white/5 hover:border-accent/20' : 'bg-obsidian/[0.05] border-accent/10 hover:border-accent/40'
                  }`}>
                    {item.image && (
                      <div className="w-full aspect-video overflow-hidden border border-accent/5 bg-accent/5 relative">
                        <img 
                          src={item.image} 
                          alt={item.name?.[language] || item.name?.['en'] || 'Dish'}
                          className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors duration-700"></div>
                      </div>
                    )}
                    <div className="w-full">
                      <div className="flex justify-between items-end mb-3">
                        <h3 className="text-2xl font-medium italic text-sand group-hover:text-accent transition-colors">
                          {item.name?.[language] || item.name?.['en'] || 'Untitled Item'}
                        </h3>
                        <div className="text-right">
                          <div className="text-accent font-sans text-xs mb-1 font-bold">{item.price}</div>
                          {item.calories && <div className="text-[10px] text-sand/40 font-sans tracking-wide">{item.calories}</div>}
                        </div>
                      </div>
                      <p className="text-sand/50 text-xs font-sans leading-relaxed tracking-wide uppercase group-hover:text-sand/70 transition-colors mb-6">
                        {item.description?.[language] || item.description?.['en'] || 'No description available.'}
                      </p>
                      <button 
                        onClick={() => addToCart(item)}
                        className="text-[9px] uppercase tracking-[0.3em] text-accent border border-accent/20 px-4 py-2 hover:bg-accent hover:text-obsidian transition-all duration-500 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                      >
                        {t.cart.add}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 py-20 text-center opacity-30 uppercase tracking-[0.5em] text-xs">
                  {language === 'ru' ? 'В этой категории пока нет блюд' : 'No items in this category'}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function Reservations() {
  const { t } = useLanguage();
  const { user, signIn } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [resData, setResData] = useState({
    date: '',
    people: '2 Persons',
    name: '',
    phone: ''
  });

  const handleReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      await signIn();
      return;
    }
    
    try {
      await addDoc(collection(db, 'reservations'), {
        ...resData,
        userId: user.uid,
        createdAt: serverTimestamp()
      });
      alert('Reservation confirmed! See you soon.');
      setResData({ date: '', people: '2 Persons', name: '', phone: '' });
    } catch (err) {
      console.error(err);
      alert('Error making reservation.');
    }
  };

  return (
    <section id="reservations" className="py-40 relative z-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <span className="text-accent uppercase tracking-[0.5em] text-[10px] mb-6 block">{t.reservations.subtitle}</span>
          <h2 className="text-6xl md:text-8xl font-medium italic mb-10 leading-tight">{t.reservations.title} <br /><span className="text-accent font-bold not-italic">{t.reservations.titleAccent}</span></h2>
          <p className="text-sand/50 mb-12 text-lg leading-relaxed font-sans max-w-md">
            {t.reservations.p}
          </p>
          <div className="space-y-10">
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-accent/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                <Phone size={20} className="text-accent group-hover:text-obsidian transition-colors" />
              </div>
              <span className="text-xl font-sans tracking-widest text-sand/80 group-hover:text-accent transition-colors">+39 02 123 4567</span>
            </div>
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-accent/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                <MapPin size={20} className="text-accent group-hover:text-obsidian transition-colors" />
              </div>
              <span className="text-xl font-sans tracking-widest text-sand/80 group-hover:text-accent transition-colors">Via Dante 14, Milano, MI</span>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-[20px] p-12 border shadow-2xl relative overflow-hidden group transition-all duration-700 ${
          isDark ? 'bg-white/[0.05] border-white/10' : 'bg-obsidian/[0.03] border-accent/10'
        }`}>
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <form className="space-y-8 relative z-10" onSubmit={handleReservation}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-sans">{t.reservations.form.date}</label>
                <input 
                  type="date" 
                  value={resData.date}
                  onChange={(e) => setResData({...resData, date: e.target.value})}
                  required
                  className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none transition-colors text-sand font-sans text-sm" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-sans">{t.reservations.form.people}</label>
                <select 
                  value={resData.people}
                  onChange={(e) => setResData({...resData, people: e.target.value})}
                  className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none transition-colors text-sand font-sans text-sm appearance-none cursor-pointer"
                >
                  <option className="bg-obsidian">1 Person</option>
                  <option className="bg-obsidian">2 Persons</option>
                  <option className="bg-obsidian">3 Persons</option>
                  <option className="bg-obsidian">4 Persons</option>
                  <option className="bg-obsidian">5 Persons</option>
                  <option className="bg-obsidian">6 Persons</option>
                </select>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-sans">{t.reservations.form.name}</label>
              <input 
                type="text" 
                value={resData.name}
                onChange={(e) => setResData({...resData, name: e.target.value})}
                required
                placeholder="Giacomo Leopardi" 
                className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none transition-colors placeholder:text-sand/10 text-sand font-sans text-sm" 
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-sans">{t.reservations.form.phone}</label>
              <input 
                type="tel" 
                value={resData.phone}
                onChange={(e) => setResData({...resData, phone: e.target.value})}
                required
                placeholder="+39 000 000 0000" 
                className="w-full bg-transparent border-b border-accent/20 py-3 focus:border-accent outline-none transition-colors placeholder:text-sand/10 text-sand font-sans text-sm" 
              />
            </div>
            <button className="w-full py-5 bg-accent text-obsidian uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-sand transition-all duration-500 mt-6 shadow-xl shadow-accent/20">
              {t.reservations.form.confirm}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
