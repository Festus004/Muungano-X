import React from 'react';
import { Award, Flame, Zap, Shield, Target, ChevronRight, Settings, Share2, Milestone } from 'lucide-react';

export default function Profile() {
  // Beji ambazo kijana anajivunia baada ya kufanya Quiz na Missions
  const unlockedBadges = [
    { id: 1, title: "Mzalendo Mkuu", tier: "Tier 1", icon: "🎖️", color: "from-amber-500 to-orange-600", desc: "Alama 100% kwenye Weekly Quiz" },
    { id: 2, title: "Balozi wa Field", tier: "Tier 1", icon: "🏆", color: "from-blue-500 to-indigo-600", desc: "Kukamilisha misheni ya kijamii" },
    { id: 3, title: "Mtafiti wa Muungano", tier: "Starter", icon: "🧠", color: "from-emerald-500 to-teal-600", desc: "Kuchagua mapendeleo ya masomo" }
  ];

  return (
    <div className="flex min-h-screen bg-slate-100 items-start justify-center px-2 py-4 font-sans text-slate-800">
      
      {/* MOBILE CONTAINER WRAPPER */}
      <div className="w-full max-w-md h-[92vh] bg-white rounded-[24px] border border-slate-200 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* SCROLLABLE PROFILE BODY */}
        <div className="flex-1 overflow-y-auto pb-20 scrollbar-none bg-slate-50">
          
          {/* TOP HERO/AVATAR HEADER */}
          <div className="p-5 bg-gradient-to-b from-indigo-900 via-indigo-850 to-slate-900 text-white rounded-b-[28px] shadow-md relative text-center">
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-1.5 bg-white/10 rounded-lg hover:bg-white/20 transition">
                <Share2 className="h-3.5 w-3.5 text-white" />
              </button>
              <button className="p-1.5 bg-white/10 rounded-lg hover:bg-white/20 transition">
                <Settings className="h-3.5 w-3.5 text-white" />
              </button>
            </div>

            {/* Avatar Circle */}
            <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-indigo-400 to-cyan-400 rounded-full p-1 shadow-xl mt-2 relative">
              <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center font-black text-lg tracking-wider text-cyan-300">
                FE
              </div>
              <div className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-900 p-1 rounded-full shadow-md">
                <Shield className="h-3 w-3 fill-slate-900" />
              </div>
            </div>

            <h2 className="text-sm font-black mt-3 tracking-wide">Festus Erick</h2>
            <p className="text-[10px] text-indigo-200/80 font-semibold tracking-wider uppercase">Level 4 Explorer</p>

            {/* Quick Streaks Counter */}
            <div className="mt-4 inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
              <Flame className="h-3.5 w-3.5 text-orange-400 fill-orange-400" />
              <span className="text-[10px] font-black tracking-wide">4 DAYS STREAK</span>
            </div>
          </div>

          {/* VIGEZO VYA ALAMA (STATS GRID) */}
          <div className="p-4 grid grid-cols-2 gap-2.5">
            <div className="bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm flex items-center gap-2.5">
              <div className="h-8 w-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                <Zap className="h-4 w-4 fill-indigo-600" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Total XP</span>
                <span className="text-xs font-black text-slate-800">1,240</span>
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm flex items-center gap-2.5">
              <div className="h-8 w-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500">
                <Award className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Badges</span>
                <span className="text-xs font-black text-slate-800">{unlockedBadges.length} Unlocked</span>
              </div>
            </div>
          </div>

          {/* CHUNGU CHA BEJI (BADGES & ACHIEVEMENTS SHELF) */}
          <div className="px-4 py-2 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Kabati la Beji (Achievements)</span>
              <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">3/12 Collected</span>
            </div>

            {/* Orodha ya Beji */}
            <div className="space-y-2">
              {unlockedBadges.map((badge) => (
                <div key={badge.id} className="bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between hover:border-slate-300 transition">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 bg-gradient-to-tr ${badge.color} rounded-xl flex items-center justify-center text-lg shadow-sm flex-shrink-0`}>
                      {badge.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-black text-slate-800">{badge.title}</h4>
                        <span className="text-[7px] bg-slate-100 text-slate-500 font-bold px-1 rounded uppercase tracking-wide">{badge.tier}</span>
                      </div>
                      <p className="text-[9px] font-semibold text-slate-400 mt-0.5 leading-relaxed">{badge.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-300 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* SAFARI YA MAFANIKIO (JOURNEY PROGRESS) */}
          <div className="p-4 space-y-2.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Msimamo wa Level 4</span>
            
            <div className="bg-white p-3.5 rounded-xl border border-slate-200/60 shadow-sm space-y-2.5">
              <div className="flex justify-between text-[10px] font-black text-slate-500">
                <span className="flex items-center gap-1"><Milestone className="h-3 w-3 text-slate-400" /> Next Level</span>
                <span className="text-indigo-600 font-bold">260 XP to Level 5</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}