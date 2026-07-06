import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, History, Trophy, Briefcase, Palette, Compass, ArrowRight, Loader2 } from 'lucide-react';

export default function SelectInterests() {
  const navigate = useNavigate();
  
  // Orodha ya mada ambazo kijana anaweza kuchagua (Interests)
  const [interests, setInterests] = useState([
    { id: 'history', name: 'Historia & Muungano', icon: History, color: 'from-blue-500 to-indigo-600', selected: false },
    { id: 'sports', name: 'Michezo na Ushujaa', icon: Trophy, color: 'from-amber-500 to-orange-600', selected: false },
    { id: 'business', name: 'Biashara & Uchumi', icon: Briefcase, color: 'from-emerald-500 to-teal-600', selected: false },
    { id: 'culture', name: 'Utamaduni & Mila', icon: Palette, color: 'from-rose-500 to-pink-600', selected: false },
    { id: 'tourism', name: 'Utalii & Maliasili', icon: Compass, color: 'from-cyan-500 to-blue-600', selected: false },
  ]);

  // State ya kudhibiti kama AI inachakata data (Loading screen switch)
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiMessage, setAiMessage] = useState('');

  // Kazi ya kubadili state mtumiaji akigusa kadi
  const toggleInterest = (id) => {
    setInterests(prev =>
      prev.map(item => item.id === id ? { ...item, selected: !item.selected } : item)
    );
  };

  // Kuhesabu mada ngapi zimechaguliwa
  const selectedCount = interests.filter(i => i.selected).length;

  // Mchakato wa AI Loading kabla ya kwenda Home
  const handleProceed = () => {
    if (selectedCount === 0) return; // Inazuia kuendelea kama hajachagua chochote

    setIsAiProcessing(true);
    
    // Mabadiliko ya jumbe za AI kwa madoido mbele ya majaji
    setAiMessage("Gemma Engine inachambua mada ulizochagua...");
    
    setTimeout(() => {
      setAiMessage("Inajenga playlist maalum ya Muungano X Shorts...");
    }, 1200);

    setTimeout(() => {
      setAiMessage("Kila kitu kipo tayari! Karibu kwenye mfumo...");
    }, 2400);

    // Baada ya sekunde 3.5, mpeleke Home
    setTimeout(() => {
      navigate('/home');
    }, 3500);
  };

  if (isAiProcessing) {
    return (
      <div className="flex min-h-screen bg-slate-950 items-center justify-center px-4 font-sans text-white">
        <div className="w-full max-w-md text-center space-y-6 p-6 bg-slate-900 rounded-[24px] border border-slate-800 shadow-2xl">
          <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
            <Loader2 className="h-16 w-16 text-emerald-500 animate-spin absolute" />
            <Sparkles className="h-6 w-6 text-amber-400 animate-pulse" />
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-black uppercase tracking-wider text-emerald-400">Muungano X Copilot</h2>
            <p className="text-xs font-semibold text-slate-300 animate-fadeIn min-h-[32px]">
              {aiMessage}
            </p>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-blue-600 h-full w-full animate-progressBar rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  // UKURASA WA 2: Main Selection Screen
  return (
    <div className="flex min-h-screen bg-slate-100 items-start justify-center px-2 py-4 font-sans">
      <div className="w-full max-w-md h-[92vh] bg-white rounded-[24px] border border-slate-200 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* Top Progress Indicator */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-indigo-600 animate-pulse" />
        
          </div>
          <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-black">
            Zilizochaguliwa: {selectedCount}
          </span>
        </div>

        {/* Text Guidelines */}
        <div className="p-5 space-y-1">
          <h1 className="text-lg font-black text-slate-900 tracking-tight">Chagua Mada Unazozipenda</h1>
          <p className="text-xs font-medium text-slate-500 leading-relaxed">
            Muungano X AI itatumia mada hizi kutengeneza ukurasa wako wa feed na masomo maalum ya uzalendo.
          </p>
        </div>

        {/* Grid List of Interests */}
        <div className="flex-1 px-5 overflow-y-auto space-y-2.5 pb-4">
          {interests.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => toggleInterest(item.id)}
                className={`w-full p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer flex items-center justify-between relative overflow-hidden group ${
                  item.selected
                    ? 'border-indigo-600 bg-indigo-50/40 shadow-md scale-[0.99]'
                    : 'border-slate-100 bg-slate-50 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-3.5 z-10">
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className={`text-xs font-black transition-colors ${item.selected ? 'text-indigo-900' : 'text-slate-700'}`}>
                    {item.name}
                  </span>
                </div>

                {/* Checkbox circle indicator */}
                <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  item.selected 
                    ? 'border-indigo-600 bg-indigo-600 text-white' 
                    : 'border-slate-300 bg-white'
                }`}>
                  {item.selected && <span className="text-[9px] font-black">✓</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Bottom Button */}
        <div className="p-4 bg-white border-t border-slate-100 shadow-lg">
          <button
            onClick={handleProceed}
            disabled={selectedCount === 0}
            className={`w-full py-3.5 px-4 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-md active:scale-95 ${
              selectedCount > 0
                ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white hover:from-blue-800 hover:to-indigo-800'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            <span>Tengeneza Feed yangu kwa AI</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
}