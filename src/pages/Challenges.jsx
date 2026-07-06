import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Target, Award, Send, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export default function Challenges() {
  const [ideaTitle, setIdeaTitle] = useState('');
  const [ideaDesc, setIdeaDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitChallenge = (e) => {
    e.preventDefault();
    if (!ideaTitle || !ideaDesc) return;
    
    setIsSubmitting(true);
    // Simulation ya submission kwenda backend kwa ajili ya video demo
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-start justify-center bg-background px-4 py-6">
      <div className="mobile-frame space-y-6">
        
        {/* Header Section */}
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
            Active Competitions
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-1.5 tracking-tight">Jukwaa la Ubunifu</h2>
        </div>

        {/* Live Challenge Banner Card */}
        <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-900 p-5 text-white shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Trophy className="h-24 w-24" />
          </div>
          <span className="bg-white/20 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
            HOT CHALLENGE 🇹🇿
          </span>
          <h3 className="text-base font-extrabold mt-2 leading-snug">
            ELIMU YA MUUNGANO UBUNIFU CHALLENGE – TANZANIA BARA
          </h3>
          <p className="text-xs text-emerald-100/90 mt-2 leading-relaxed">
            Wasilisha wazo la kibunifu litakalosaidia kuifikisha elimu ya Muungano kwa jamii kwa mbinu za kisasa.
          </p>
          
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-amber-300">
            <div className="flex items-center gap-1">
              <Award className="h-4 w-4" />
              <span>Zawadi: TZS 10,000,000/=</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-200">
              <Calendar className="h-3.5 w-3.5" />
              <span>Mwisho: 15 Julai 2026</span>
            </div>
          </div>
        </div>

        {/* Dynamic Status / Submission Form */}
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          {!submitted ? (
            <form onSubmit={handleSubmitChallenge} className="space-y-4">
              <div className="flex items-center gap-2 mb-2 text-slate-800 font-bold text-sm">
                <Target className="h-4 w-4 text-emerald-600" />
                <span>Wasilisha Mradi Wako Hapa (Submission Form)</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Jina la Wazo / Project Title
                </label>
                <input
                  type="text"
                  value={ideaTitle}
                  onChange={(e) => setIdeaTitle(e.target.value)}
                  placeholder="Mfano: Muungano X - Kidijitali"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Maelezo Mafupi ya Ubunifu Wako (Pitch Summary)
                </label>
                <textarea
                  rows={4}
                  value={ideaDesc}
                  onChange={(e) => setIdeaDesc(e.target.value)}
                  placeholder="Eleza kwa ufupi jinsi mfumo wako unavyofikisha elimu ya Muungano kwa vijana..."
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none transition resize-none"
                  required
                />
              </div>

              <div className="rounded-xl bg-slate-50 p-3 flex items-start gap-2 text-xs text-slate-500">
                <AlertCircle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Hakikisha umekagua kodi na muundo wako kabla ya kubonyeza wasilisha. Kazi yako itatathminiwa na Jopo la Majaji wa Kitaifa.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-4 rounded-2xl transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Inatuma Ubunifu...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Wasilisha Wazo Lako</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Success Feedback Layout - Perfect for Demo Screen Record! */
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-4"
            >
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-50 text-emerald-600 mb-2">
                <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-lg font-black text-slate-900 tracking-tight">Hongera Sana, Festus!</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-[280px] mx-auto leading-relaxed">
                  Ubunifu wako wa <span className="font-bold text-slate-800">"{ideaTitle}"</span> umepokelewa kikamilifu kwenye mifumo ya Muungano X Challenge.
                </p>
              </div>
              
              <div className="border border-emerald-100 rounded-2xl p-3 bg-emerald-50/50 inline-flex items-center gap-2 text-xs font-bold text-emerald-800 mx-auto">
                <FileText className="h-4 w-4 text-emerald-600" />
                <span>Namba ya Ushiriki: #MX-2026-9481</span>
              </div>

              <p className="text-[10px] text-slate-400 font-medium">
                Mabadiliko ya maendeleo yataonekana kwenye Leaderboard yako.
              </p>
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
}