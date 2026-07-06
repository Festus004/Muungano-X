import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, BookOpen, Globe, Sparkles, Heart, Share2, Bookmark, Flame, CheckCircle } from 'lucide-react';

export default function Feed() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [savedItems, setSavedItems] = useState({});
  const [likedItems, setLikedItems] = useState({});

  // Data halisi kwa ajili ya Maonyesho (Demonstration Feed Data)
  const feedItems = useMemo(() => [
    {
      id: 'f1',
      type: 'fact',
      title: 'Ukweli wa Kiraia: Muungano wa Udongo 🇹🇿',
      content: 'Je, wajua? Wakati wa kuunganisha Tanganyika na Zanzibar tarehe 26 Aprili 1964, Mwalimu Nyerere na Sheikh Karume walichanganya udongo kutoka mabara yote mawili kwenye ndoo maalum kuonyesha kuwa ardhi hizi zimeungana milele na hazitatengana.',
      tag: 'Historia ya Taifa',
      meta: 'Siku ya Siku • Fact #1964',
      gradient: 'from-emerald-600/20 to-teal-900/40 border-emerald-500/30'
    },
    {
      id: 'f2',
      type: 'video',
      title: 'The Blueprint of 1964: How the Articles of Union Were Written',
      duration: '4:15 mins',
      author: 'Idara ya Makumbuko ya Taifa',
      views: '1.2K views',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      tag: 'Video'
    },
    {
      id: 'f3',
      type: 'story',
      title: 'Kutoka Moyoni mwa Kizazi Kipya: Maana ya Uzalendo Leo',
      content: 'Simulizi ya kusisimua ya vijana kutoka Zanzibar na Dar es Salaam wakishirikiana kujenga mifumo ya kidijitali inayotatua changamoto za kijamii, ikionyesha maana mpya ya Muungano katika karne ya 21.',
      author: 'Balozi wa Muungano X',
      readTime: '3 min read',
      tag: 'Simulizi na Utamaduni'
    },
    {
      id: 'f4',
      type: 'news',
      title: 'Mashindano ya Kitaifa ya Muungano X Yafunguliwa Rasmi!',
      content: 'Wizara ya Elimu kwa kushirikiana na wadau wa teknolojia imezindua jukwaa la Muungano X kuwasaidia vijana kujifunza maadili na uraia kidijitali. Washindi wa kwanza kuingia kwenye Leaderboard kupatiwa udhamini wa masomo.',
      time: 'Masaa 2 yaliyopita',
      source: 'Muungano News Desk',
      tag: 'Habari Mpya'
    }
  ], []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return feedItems;
    return feedItems.filter(item => item.type === activeFilter);
  }, [activeFilter, feedItems]);

  const toggleLike = (id) => {
    setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id) => {
    setSavedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-start justify-center bg-background px-4 py-6">
      <div className="mobile-frame space-y-6">
        
        {/* Top Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              Live Arena Feed
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-1.5 tracking-tight">Personalized Feed</h2>
          </div>
          <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1 text-xs font-bold text-amber-700">
            <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            <span>3 Day Streak</span>
          </div>
        </div>

        {/* Personalized Welcome Spark */}
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-emerald-950 p-4 text-white shadow-md flex items-center gap-3.5">
          <div className="rounded-xl bg-white/10 p-2 text-amber-400">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <p className="text-xs text-emerald-100/90 leading-relaxed">
            Mambo, <span className="font-bold text-white">Festus Erick</span>! Mifumo yetu imekuandalia maudhui kulingana na kasi yako ya kujifunza leo.
          </p>
        </div>

        {/* Dynamic Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
          {[
            { id: 'all', label: 'Zote', icon: null },
            { id: 'video', label: 'Videos', icon: <Play className="h-3 w-3" /> },
            { id: 'story', label: 'Stories', icon: <BookOpen className="h-3 w-3" /> },
            { id: 'news', label: 'News', icon: <Globe className="h-3 w-3" /> },
            { id: 'fact', label: 'Civic Facts', icon: <Sparkles className="h-3 w-3" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 border transition-all duration-200 whitespace-nowrap ${
                activeFilter === tab.id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-100 hover:border-slate-200'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Feed List Items Card Loop */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={`rounded-3xl border bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md ${
                  item.type === 'fact' ? `bg-gradient-to-br ${item.gradient} border-2` : 'border-slate-100'
                }`}
              >
                {/* Card Top Label Tag */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                    item.type === 'fact' ? 'bg-emerald-600 text-white' :
                    item.type === 'video' ? 'bg-red-50 text-red-600 border border-red-100' :
                    item.type === 'story' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                    'bg-purple-50 text-purple-600 border border-purple-100'
                  }`}>
                    {item.tag}
                  </span>
                  
                  {item.type === 'fact' && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                      <CheckCircle className="h-3 w-3 fill-emerald-600 text-white" />
                      <span>Verified Historical Fact</span>
                    </div>
                  )}
                </div>

                {/* Conditional Body Rendering Based on Type */}
                {item.type === 'video' && (
                  <div className="space-y-3">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-100 group cursor-pointer">
                      <img src={item.thumbnail} alt={item.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102" />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm group-hover:scale-105 transition-transform text-red-600">
                          <Play className="h-5 w-5 fill-red-600" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white">
                        {item.duration}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm sm:text-base leading-snug">{item.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">{item.author} • {item.views}</p>
                    </div>
                  </div>
                )}

                {item.type === 'fact' && (
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-slate-900 text-base tracking-tight">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">{item.content}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider pt-1">{item.meta}</p>
                  </div>
                )}

                {item.type === 'story' && (
                  <div className="space-y-2">
                    <h3 className="font-bold text-slate-800 text-base tracking-tight">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.content}</p>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 pt-2 border-t border-slate-50">
                      <span>By {item.author}</span>
                      <span>{item.readTime}</span>
                    </div>
                  </div>
                )}

                {item.type === 'news' && (
                  <div className="space-y-2">
                    <h3 className="font-bold text-slate-800 text-base tracking-tight">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.content}</p>
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-2 border-t border-slate-50">
                      <span className="text-purple-600 uppercase tracking-wider">{item.source}</span>
                      <span>{item.time}</span>
                    </div>
                  </div>
                )}

                {/* Bottom Interactive Bar (Engagement Setup) */}
                <div className="flex items-center justify-between border-t border-slate-100 mt-4 pt-3 text-slate-400">
                  <button 
                    onClick={() => toggleLike(item.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold transition ${likedItems[item.id] ? 'text-red-500' : 'hover:text-slate-600'}`}
                  >
                    <Heart className={`h-4 w-4 ${likedItems[item.id] ? 'fill-red-500 text-red-500' : ''}`} />
                    <span>{likedItems[item.id] ? 'Umeshaipenda' : 'Penda'}</span>
                  </button>

                  <button 
                    onClick={() => window.alert('Link imeshanakiliwa kwa ajili ya kushiriki.')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold hover:text-slate-600 transition"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>Shiriki</span>
                  </button>

                  <button 
                    onClick={() => toggleSave(item.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold transition ${savedItems[item.id] ? 'text-emerald-600' : 'hover:text-slate-600'}`}
                  >
                    <Bookmark className={`h-4 w-4 ${savedItems[item.id] ? 'fill-emerald-600 text-emerald-600' : ''}`} />
                    <span>{savedItems[item.id] ? 'Imehifadhiwa' : 'Hifadhi'}</span>
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}