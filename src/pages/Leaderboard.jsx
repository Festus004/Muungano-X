import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Trophy, Medal, ArrowLeft, Zap, Award, Crown, School, Globe, MapPin, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

function Leaderboard() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // State ya kuchuja aina ya bodi (Kitaifa, Chuo, au Mkoa)
  const [filterType, setFilterType] = useState('national');
  
  // Tunasoma kama mtumiaji ametoka kukamilisha Quiz hivi punde
  const isFromQuizComplete = location.state?.highlightUser || false;

  // Data ya mock ya leaderboard inayomuweka mtumiaji juu akitoka kushinda
  const leaderboardData = useMemo(() => {
    const baseUsers = [
      { id: 'u2', name: 'Neema Joshua', xp: 2450, level: 5, badge: 'Civic Explorer 🧭', school: 'UDSM', isCurrentUser: false },
      { id: 'u3', name: 'Baraka Juma', xp: 2100, level: 5, badge: 'Quick Learner ⚡', school: 'SUA', isCurrentUser: false },
      { id: 'u4', name: 'Sarah Evans', xp: 1950, level: 4, badge: 'History Buff 📜', school: 'UDOM', isCurrentUser: false },
      { id: 'u5', name: 'Idris Rashid', xp: 1800, level: 4, badge: 'Daily Streaker 🔥', school: 'DIT', isCurrentUser: false },
    ];

    // Festus Erick (Mtumiaji) anapanda kuwa Namba 1 na kumpa Badge ya Muungano!
    const currentUser = {
      id: 'u1',
      name: 'Festus Erick',
      xp: isFromQuizComplete ? 2750 : 2500, // XP inapanda akitoka kushinda Quiz
      level: isFromQuizComplete ? 6 : 5,    // Level Up!
      badge: isFromQuizComplete ? 'Union Spark Badge 🇹🇿' : 'Civic Explorer 🧭',
      school: 'CoICT - UDSM',
      isCurrentUser: true
    };

    const allUsers = [currentUser, ...baseUsers];
    const sorted = allUsers.sort((a, b) => b.xp - a.xp);

    // Kama filter ni 'school', tunatengeneza muonekano wa ushindani wa vikuu/shule
    if (filterType === 'school') {
      return sorted.filter(u => u.school.includes('UDSM') || u.isCurrentUser);
    }
    
    return sorted;
  }, [isFromQuizComplete, filterType]);

  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-start justify-center bg-background px-4 py-6">
      <div className="mobile-frame space-y-6">
        
        {/* Header Navigation */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/mission')}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Missions
          </button>
          <span className="text-xs font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
            Muungano X Arena
          </span>
        </div>

        {/* Hero Podium Area */}
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 p-6 text-white shadow-xl border border-emerald-500/20">
          <div className="absolute right-0 top-0 opacity-10 translate-x-4 -translate-y-4">
            <Crown size={160} />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-amber-500/20 p-3.5 border border-amber-500/30 text-amber-400">
              <Trophy className="h-8 w-8 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">Mbao ya Mabingwa</h2>
              <p className="text-xs text-emerald-200/70 mt-0.5">
                Shindana kizalendo na vijana wenzako nchi nzima.
              </p>
            </div>
          </div>

          {/* Quick Stats Summary */}
          <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-white/5 p-4 backdrop-blur-sm border border-white/5 text-center">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Nafasi Yako</span>
              <span className="text-lg font-extrabold text-amber-400">
                {leaderboardData.findIndex(u => u.isCurrentUser) + 1}st Place
              </span>
            </div>
            <div className="border-l border-white/10">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Cheo cha Sasa</span>
              <span className="text-lg font-extrabold text-emerald-400">Patriot Leader</span>
            </div>
          </div>
        </div>

        {/* Relatable Feature: College/National Filter Chips */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl text-xs font-bold text-slate-600">
          <button
            onClick={() => setFilterType('national')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl transition ${filterType === 'national' ? 'bg-white text-emerald-700 shadow-sm' : 'hover:text-slate-900'}`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Kitaifa</span>
          </button>
          <button
            onClick={() => setFilterType('school')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl transition ${filterType === 'school' ? 'bg-white text-emerald-700 shadow-sm' : 'hover:text-slate-900'}`}
          >
            <School className="h-3.5 w-3.5" />
            <span>Chuoni Kwako</span>
          </button>
        </div>

        {/* Live Standings List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Rank & Uzalendo</span>
            <span>Alama (XP)</span>
          </div>

          <div className="space-y-2.5">
            {leaderboardData.map((user, index) => {
              const isMe = user.isCurrentUser;

              return (
                <motion.div
                  key={user.id}
                  initial={isMe && isFromQuizComplete ? { scale: 0.95, y: 10 } : { opacity: 1 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className={`flex items-center justify-between rounded-2xl p-4 transition-all duration-300 ${
                    isMe 
                      ? 'bg-gradient-to-r from-emerald-50/60 to-amber-50/60 border-2 border-emerald-400 shadow-md shadow-emerald-100/30' 
                      : 'bg-white border border-slate-100 shadow-sm hover:border-slate-200'
                  }`}
                >
                  {/* Left Side: Avatar, Name & Rank */}
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full font-black text-xs">
                      {index === 0 && <Medal className="h-6 w-6 text-amber-500" />}
                      {index === 1 && <Medal className="h-6 w-6 text-slate-400" />}
                      {index === 2 && <Medal className="h-6 w-6 text-amber-700" />}
                      {index > 2 && <span className="text-slate-400 font-bold">{index + 1}</span>}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${isMe ? 'text-slate-900' : 'text-slate-700'}`}>
                          {user.name}
                        </span>
                        {isMe && (
                          <span className="text-[9px] font-black uppercase bg-emerald-600 text-white px-1.5 py-0.5 rounded-md tracking-wider">
                            WEWE
                          </span>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span className={`inline-flex items-center gap-1 text-[11px] ${isMe ? 'text-emerald-700 font-bold' : 'text-slate-400 font-medium'}`}>
                          <Award className="h-3 w-3" />
                          {user.badge}
                        </span>
                        <span className="text-[10px] text-slate-300">•</span>
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                          <School className="h-2.5 w-2.5" />
                          {user.school}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: XP & Level */}
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end font-black text-sm text-slate-800">
                      <Zap className={`h-3.5 w-3.5 ${isMe ? 'text-amber-500 fill-amber-400' : 'text-slate-400'}`} />
                      <span>{user.xp.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 justify-end mt-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        Lvl {user.level}
                      </span>
                      {isMe && (
                        <span className="flex items-center gap-0.5 text-[9px] font-black text-amber-600 bg-amber-50 border border-amber-200 px-1 rounded">
                          <Flame className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
                          <span>3D</span>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Flow Completed Feedback */}
        {isFromQuizComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center text-xs font-semibold text-emerald-800 shadow-sm"
          >
            🎉 Loop Perfected! Angalia Video ➔ Jibu Quiz ➔ Pata XP ➔ Panda Ngazi ➔ Fungua Badge ➔ Shika Nafasi ya 1!
          </motion.div>
        )}

      </div>
    </div>
  );
}

export default Leaderboard;