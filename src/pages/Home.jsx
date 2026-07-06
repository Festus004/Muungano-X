import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trophy, Play, Award, Flame, Target, BookOpen, 
  Clock, ArrowRight, CheckCircle2, ChevronRight, Eye, School, Sparkles, Bot
} from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const onNavigate = (path) => navigate(path);

  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-start justify-center bg-slate-50 px-4 py-6">
      <div className="mobile-frame space-y-6 overflow-y-auto max-h-[85vh] pr-1">
        
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              Good morning, Festo 👋
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Ready to continue your learning journey?
            </p>
          </div>
          <button 
            onClick={() => navigate('/profile')}
            className="h-10 w-10 rounded-full bg-emerald-600 text-white font-black flex items-center justify-center border-2 border-white shadow-sm hover:scale-105 transition"
          >
            FE
          </button>
        </div>

        {/* Progress Card */}
        <div className="rounded-3xl bg-white border border-slate-100 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Progress</span>
              <span className="text-2xl font-black text-slate-900">420 XP</span>
              <span className="text-xs text-slate-400 ml-1">/ 22 XP goal</span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Weekly streak</span>
              <div className="flex items-center gap-1 text-amber-600 font-black text-base justify-end">
                <Flame className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span>5 days</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Hot streak</span>
              <span className="text-emerald-600">Daily goal progress: 22 XP</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }}></div>
            </div>
            <span className="block text-[10px] text-slate-400 font-medium">50 XP Reward</span>
          </div>
        </div>

        {/* NEW FEATURE: AI Patriot Insights Card (Inaonyesha Nguvu ya AI Mwanzo Kabisa!) */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-4 text-white shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute right-2 top-2 opacity-10">
            <Bot size={80} />
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-300 animate-spin" />
            <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">
              AI Tutor Active
            </span>
          </div>
          <div>
            <h4 className="text-xs font-bold text-blue-100">Ushauri wa Gemma AI kwa Festo:</h4>
            <p className="text-xs italic font-medium mt-1 text-white/90">
              "Kulingana na historia ya nchi yetu, Muungano wa mwaka 1964 uliweka misingi imara. Umesalia na hatua 2 tu kukamilisha tuzo ya wiki hii!"
            </p>
          </div>
          <button 
            onClick={() => navigate('/assistant')}
            className="w-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold py-2 rounded-xl border border-white/10 transition flex items-center justify-center gap-1.5"
          >
            <span>Uliza Muungano AI Sasa</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        {/* Mission of the Day Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-900 p-5 text-white shadow-md relative overflow-hidden">
          <span className="bg-white/20 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
            Mission of the Day
          </span>
          <h3 className="text-base font-extrabold mt-2 leading-snug">
            Complete the neighborhood impact challenge and help your team climb the leaderboard.
          </h3>
          <p className="text-[11px] text-emerald-100/80 mt-1">
            Streak bonus active • 2x XP
          </p>
          <div className="mt-4 flex gap-2">
            <button 
              onClick={() => navigate('/mission')}
              className="bg-white text-emerald-900 text-xs font-bold px-4 py-2 rounded-xl hover:bg-emerald-50 transition"
            >
              Start mission
            </button>
            <button 
              onClick={() => navigate('/mission')}
              className="bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/20 transition"
            >
              View details
            </button>
          </div>
        </div>

        {/* Quick Grid Navigation Buttons (Sasa Ziko Nne Zote Zinafanya Kazi kikamilifu!) */}
        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => navigate('/mission')}
            className="flex flex-col items-center justify-center p-3 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-slate-200 transition group"
          >
            <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <Target className="h-4 w-4" />
            </div>
            <span className="text-[10px] font-bold text-slate-700">Missions</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/shorts')}
            className="flex flex-col items-center justify-center p-3 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-slate-200 transition group"
          >
            <div className="h-9 w-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <Play className="h-4 w-4 fill-red-600" />
            </div>
            <span className="text-[10px] font-bold text-slate-700">Videos</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/assistant')}
            className="flex flex-col items-center justify-center p-3 bg-white border border-blue-100 rounded-2xl shadow-sm hover:border-blue-200 transition group"
          >
            <div className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <Bot className="h-4 w-4" />
            </div>
            <span className="text-[10px] font-bold text-slate-700">AI Tutor</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/leaderboard')}
            className="flex flex-col items-center justify-center p-3 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-slate-200 transition group"
          >
            <div className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <Trophy className="h-4 w-4 fill-amber-400" />
            </div>
            <span className="text-[10px] font-bold text-slate-700">Badges</span>
          </button>
        </div>

        {/* MOTIVATIONAL QUIZ CARD */}
<div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-4 rounded-2xl shadow-md space-y-3 border border-emerald-500/30 mx-4 my-2">
  <div className="flex justify-between items-start">
    <div>
      <span className="text-[8px] font-black uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
        Weekly Arena
      </span>
      <h3 className="text-sm font-black mt-1">Festus, thibitisha uzalendo wako leo!</h3>
    </div>
    <span className="text-xl animate-bounce">🎖️</span>
  </div>
  
  <p className="text-[10px] text-emerald-100 font-semibold leading-relaxed">
    Cheza Quiz ya wiki hii ili ujizolee alama nyingi za XP na ufungue beji ya dhahabu kwenye kabati lako!
  </p>
  
  <button 
    onClick={() => onNavigate('/quiz')}
    className="w-full py-2 bg-white text-emerald-800 hover:bg-emerald-50 text-center font-black text-[11px] uppercase rounded-xl transition shadow-sm active:scale-95"
  >
    Anza Quiz ya Wiki Hii ➔
  </button>
</div>

        {/* Achievements / Badges Section */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Achievements</h4>
          <div className="rounded-3xl bg-white border border-slate-100 p-4 space-y-3">
            <span className="block text-xs font-bold text-slate-800">Your Progress Badges</span>
            
            <div onClick={() => navigate('/leaderboard')} className="grid grid-cols-2 gap-2 text-xs cursor-pointer">
              <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between border border-emerald-100">
                <div>
                  <span className="font-bold text-slate-800 block">Community Helper</span>
                  <span className="text-[10px] text-emerald-600 font-medium">Unlocked</span>
                </div>
                <CheckCircle2 className="h-4 w-4 text-emerald-600 fill-emerald-50" />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between border border-emerald-100">
                <div>
                  <span className="font-bold text-slate-800 block">Impact Maker</span>
                  <span className="text-[10px] text-emerald-600 font-medium">Unlocked</span>
                </div>
                <CheckCircle2 className="h-4 w-4 text-emerald-600 fill-emerald-50" />
              </div>

              <div className="p-3 bg-slate-50/50 rounded-xl opacity-60 border border-dashed border-slate-200">
                <span className="font-bold text-slate-500 block">Storyteller</span>
                <span className="text-[10px] text-slate-400 font-medium">Locked</span>
              </div>

              <div className="p-3 bg-slate-50/50 rounded-xl opacity-60 border border-dashed border-slate-200">
                <span className="font-bold text-slate-500 block">Trailblazer</span>
                <span className="text-[10px] text-slate-400 font-medium">Locked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Short Videos Grid Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Short Videos</h4>
            <button onClick={() => navigate('/shorts')} className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
              See all <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="bg-white border border-slate-100 rounded-3xl p-3 flex gap-3 shadow-sm hover:border-slate-200 transition">
              <div className="w-24 h-20 bg-slate-900 rounded-2xl relative flex items-center justify-center shrink-0 overflow-hidden">
                <span className="absolute bottom-1 right-1 bg-black/70 px-1.5 py-0.5 rounded text-[9px] font-bold text-white">4:32</span>
                <Play className="h-5 w-5 text-white fill-white opacity-80" />
              </div>
              <div className="flex flex-col justify-between py-0.5">
                <div>
                  <h5 className="text-xs font-black text-slate-800 leading-snug">Intro to Muungano X</h5>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">Get started with your dashboard and first mission.</p>
                </div>
                <button onClick={() => navigate('/shorts')} className="text-[11px] font-bold text-emerald-600 text-left mt-1 flex items-center gap-0.5">
                  Watch now <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-3 flex gap-3 shadow-sm hover:border-slate-200 transition">
              <div className="w-24 h-20 bg-slate-900 rounded-2xl relative flex items-center justify-center shrink-0 overflow-hidden">
                <span className="absolute bottom-1 right-1 bg-black/70 px-1.5 py-0.5 rounded text-[9px] font-bold text-white">6:14</span>
                <Play className="h-5 w-5 text-white fill-white opacity-80" />
              </div>
              <div className="flex flex-col justify-between py-0.5">
                <div>
                  <h5 className="text-xs font-black text-slate-800 leading-snug">Mission walkthrough</h5>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">Complete community challenges with confidence.</p>
                </div>
                <button onClick={() => navigate('/shorts')} className="text-[11px] font-bold text-emerald-600 text-left mt-1 flex items-center gap-0.5">
                  Watch now <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Story of the Day Section */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Story of the Day</h4>
          <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm space-y-2">
            <span className="bg-amber-50 border border-amber-200 text-amber-800 text-[9px] font-black uppercase px-2 py-0.5 rounded">
              Featured Article
            </span>
            <h5 className="text-sm font-black text-slate-800 tracking-tight">Youth-led change in action</h5>
            <p className="text-xs text-slate-500 leading-relaxed">
              Discover how emerging leaders are driving community growth across East Africa.
            </p>
            <div className="pt-2 flex items-center justify-between text-[11px] font-bold">
              <span className="text-slate-400">3 min read</span>
              <button onClick={() => navigate('/mission')} className="text-emerald-600 hover:underline">Continue reading</button>
            </div>
          </div>
        </div>

        {/* Mini Leaderboard Podium Area */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Leaderboard Podium</h4>
            <button onClick={() => navigate('/leaderboard')} className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
              Explore <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="bg-slate-900 rounded-3xl p-4 text-white space-y-3">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-400">Amina</span>
              <span className="text-amber-400">1480 XP</span>
              <button onClick={() => navigate('/leaderboard')} className="text-[10px] text-emerald-400 hover:underline flex items-center gap-0.5">
                <Eye className="h-3 w-3" /> View
              </button>
            </div>
            <div className="flex justify-between items-center text-xs font-bold border-t border-white/5 pt-2">
              <span className="text-slate-400">Kofi</span>
              <span className="text-slate-300">1360 XP</span>
              <button onClick={() => navigate('/leaderboard')} className="text-[10px] text-emerald-400 hover:underline flex items-center gap-0.5">
                <Eye className="h-3 w-3" /> View
              </button>
            </div>
          </div>
        </div>


{/* Bottom Navigation Control Bar */}
        <div className="border-t border-slate-200 pt-4 flex justify-around text-[10px] font-black text-slate-400 uppercase tracking-wider">
          <button onClick={() => navigate('/home')} className="text-emerald-600">Home</button>
          <button onClick={() => navigate('/mission')} className="text-blue-600 font-black">Missions</button>
          <button onClick={() => navigate('/quiz')} className="text-purple-600 font-black">Quiz</button>
          <button onClick={() => navigate('/profile')} className="text-amber-600 font-black">Profile</button>
          <button onClick={() => navigate('/shorts')}>Videos</button>
          {/* TUMEGEUZA HAPA KUWA /assistant ILI IFANANE NA ROUTES */}
          <button onClick={() => navigate('/assistant')} className="text-blue-600 font-black">AI Tutor</button>
        
        </div>

      </div>
    </div>
  );
}