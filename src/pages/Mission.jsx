import React, { useState } from 'react';
import { Sparkles, Trophy, Target, Award, Flame, Zap, CheckCircle2, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Missions() {
  const navigate = useNavigate();

  // --- STATE ZA MTIRIRIKO WA MISSIONS ---
  const [selectedMission, setSelectedMission] = useState(null); 
  const [missionStep, setMissionStep] = useState(1); 
  const [uploadedImage, setUploadedImage] = useState(null); 
  const [qrScanned, setQrScanned] = useState(false); 

  return (
    <div className="flex min-h-screen bg-slate-100 items-start justify-center px-2 py-4 font-sans text-slate-800">
      
      {/* BOX KUU LA APP (MOBILE FRIENDLY WRAPPER) - Hili ndilo linalobana ukurasa katikati ya laptop */}
      <div className="w-full max-w-md h-[92vh] bg-slate-50 rounded-[24px] border border-slate-200 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* SCROLLABLE CONTENT BODY */}
        <div className="flex-1 overflow-y-auto pb-24 scrollbar-none">
          
          {/* HEADER & HERO SECTION */}
          <div className="p-5 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white rounded-b-[28px] shadow-md relative">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-black uppercase tracking-widest bg-white/20 px-2.5 py-1 rounded-full text-indigo-200">
                Mission Control
              </span>
              <div className="bg-amber-400 text-slate-900 text-[9px] font-black px-2.5 py-1 rounded-xl shadow-sm flex items-center gap-1 animate-pulse">
                <Flame className="h-3 w-3 fill-slate-900" />
                <span>4 DAYS STREAK</span>
              </div>
            </div>
            
            <h1 className="text-lg font-black mt-3 tracking-tight">Your mission journey</h1>
            <p className="text-[11px] text-indigo-200/90 font-medium mt-0.5 leading-relaxed">
              Progress through missions, unlock challenges, and earn premium XP rewards.
            </p>

            {/* Explorer Rank Card */}
            <div className="mt-4 bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-amber-400/20 flex items-center justify-center text-amber-400">
                  <Target className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[9px] font-bold text-indigo-200 block uppercase tracking-wider">Explorer Rank</span>
                  <span className="text-xs font-black tracking-wide">Today’s focus</span>
                </div>
              </div>
              <Zap className="h-4 w-4 text-amber-400 fill-amber-400 animate-bounce" />
            </div>
          </div>

          {/* STATS & PROGRESS */}
          <div className="p-4 space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
              <p className="text-[11px] font-semibold text-slate-500 leading-relaxed">
                Complete three tasks to keep your streak alive. Each step helps you unlock the next mission category and earn boosters.
              </p>
              
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">XP Earned</span>
                  <span className="text-sm font-black text-indigo-600">840</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Completed</span>
                  <span className="text-sm font-black text-slate-700">7/12</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1 pt-0.5">
                <div className="flex justify-between text-[10px] font-black text-slate-500">
                  <span>63% complete</span>
                  <span className="text-indigo-600 font-bold">5 more to next tier</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full" style={{ width: '63%' }}></div>
                </div>
              </div>
            </div>

            {/* MISSION CATEGORIES HEADER */}
            <div className="pt-1">
              <h2 className="text-xs font-black text-slate-900 uppercase tracking-wide">Mission categories</h2>
              <p className="text-[10px] font-semibold text-slate-400">Choose the path that fits your goals.</p>
            </div>

            {/* ORODHA YA DAILY MISSIONS */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Daily missions</span>

              {/* Mission Card 1: Community Intro (Real-World Museum Visit) */}
              <div className="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm space-y-2.5 hover:border-slate-300 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[8px] bg-indigo-50 text-indigo-700 font-black px-1.5 py-0.5 rounded uppercase tracking-wider">Starter</span>
                    <h3 className="text-xs font-black text-slate-800 mt-1">Community Intro & Museum Visit</h3>
                  </div>
                  <span className="text-[11px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">75%</span>
                </div>
                <p className="text-[10px] font-semibold text-slate-500 leading-relaxed">
                  Tembelea Makumbusho ya Taifa, jifunze historia ya jamii yako, na u-log hatua yako ya kwanza ya field.
                </p>
                <div className="flex justify-between items-center text-[9px] font-black text-slate-400 bg-slate-50 p-2 rounded-lg">
                  <span className="text-emerald-600 font-black">25 XP</span>
                  <span>15 min</span>
                  <span className="text-blue-500 font-black">Easy</span>
                </div>
                <button 
                  onClick={() => {
                    setSelectedMission({ title: "Community Intro & Museum Visit", xp: 25, duration: "15 min" });
                    setMissionStep(1);
                  }}
                  className="w-full py-2 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-black text-[11px] uppercase rounded-lg transition shadow-sm"
                >
                  Continue
                </button>
              </div>

              {/* Mission Card 2: Impact Story */}
              <div className="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm space-y-2.5 hover:border-slate-300 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[8px] bg-amber-50 text-amber-700 font-black px-1.5 py-0.5 rounded uppercase tracking-wider">Story</span>
                    <h3 className="text-xs font-black text-slate-800 mt-1">Impact story</h3>
                  </div>
                  <span className="text-[11px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">40%</span>
                </div>
                <p className="text-[10px] font-semibold text-slate-500 leading-relaxed">
                  Share a short story about a neighborhood improvement idea.
                </p>
                <div className="flex justify-between items-center text-[9px] font-black text-slate-400 bg-slate-50 p-2 rounded-lg">
                  <span className="text-emerald-600 font-black">30 XP</span>
                  <span>12 min</span>
                  <span className="text-blue-500 font-black">Easy</span>
                </div>
                <button 
                  onClick={() => {
                    setSelectedMission({ title: "Impact story", xp: 30, duration: "12 min" });
                    setMissionStep(1);
                  }}
                  className="w-full py-2 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-black text-[11px] uppercase rounded-lg transition shadow-sm"
                >
                  Continue
                </button>
              </div>

              {/* Mission Card 3: Locked Growth */}
              <div className="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm space-y-2 opacity-65 bg-slate-50/50">
                <div className="flex items-center gap-1.5">
                  <Lock className="h-3 w-3 text-slate-400" />
                  <h3 className="text-xs font-black text-slate-700">Network growth</h3>
                </div>
                <p className="text-[10px] font-semibold text-slate-400 leading-relaxed">
                  Invite a new member and review local support resources.
                </p>
                <div className="text-[9px] font-black text-indigo-700 bg-indigo-50/60 py-1.5 rounded-lg text-center tracking-wide uppercase">
                  Unlock: Complete 2 daily missions
                </div>
              </div>
            </div>

            {/* WEEKLY CHALLENGES */}
            <div className="space-y-2.5 pt-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Weekly challenges</span>

              {/* Challenge 1 */}
              <div className="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm space-y-2.5 hover:border-slate-300 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[8px] bg-purple-50 text-purple-700 font-black px-1.5 py-0.5 rounded uppercase tracking-wider">Challenge</span>
                    <h3 className="text-xs font-black text-slate-800 mt-1">Neighborhood activation</h3>
                  </div>
                  <span className="text-[11px] font-black text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">35%</span>
                </div>
                <p className="text-[10px] font-semibold text-slate-500 leading-relaxed">
                  Organize a mini-event for your block and document the outcomes.
                </p>
                <div className="flex justify-between items-center text-[9px] font-black text-slate-400 bg-slate-50 p-2 rounded-lg">
                  <span className="text-emerald-600 font-black">90 XP</span>
                  <span>2 hrs</span>
                  <span className="text-amber-600 font-black">Medium</span>
                </div>
                <button 
                  onClick={() => {
                    setSelectedMission({ title: "Neighborhood activation", xp: 90, duration: "2 hrs" });
                    setMissionStep(1);
                  }}
                  className="w-full py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-black text-[11px] uppercase rounded-lg transition shadow-sm"
                >
                  Continue
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* ================= MODAL YA POPUP (INABANWA NDANI YA BOX LA SIMU PAA) ================= */}
        {selectedMission && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end justify-center animate-fadeIn">
            <div className="w-full bg-white rounded-t-[24px] shadow-2xl flex flex-col overflow-hidden border-t border-slate-200 animate-slideUp" style={{ maxHeight: '80vh' }}>
              
              {/* Header ya Popup */}
              <div className="p-4 bg-gradient-to-r from-indigo-700 to-blue-800 text-white flex justify-between items-center">
                <div>
                  <span className="text-[8px] bg-white/20 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                    Hatua {missionStep === 5 ? 4 : missionStep} kati ya 4
                  </span>
                  <h3 className="text-xs font-black truncate max-w-[240px] mt-0.5">{selectedMission.title}</h3>
                </div>
                <button 
                  onClick={() => { setSelectedMission(null); setMissionStep(1); setUploadedImage(null); setQrScanned(false); }}
                  className="text-white/80 hover:text-white text-xs font-black bg-black/20 h-6 w-6 rounded-full flex items-center justify-center shadow-inner"
                >
                  ✕
                </button>
              </div>

              {/* Muonekano wa Ndani ya Popup */}
              <div className="p-4 flex-1 overflow-y-auto space-y-4 bg-slate-50">
                
                {/* HATUA YA 1: Maelekezo */}
                {missionStep === 1 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                      <span className="text-[9px] font-black text-indigo-700 uppercase tracking-wider block">Maelekezo ya Field:</span>
                      <p className="text-[11px] font-semibold text-slate-700 leading-relaxed">
                        Tembelea eneo husika la changamoto (Kama Makumbusho au eneo la mradi). Ukifika, tafuta bango la <strong className="text-indigo-600">Muungano X</strong> lenye QR Code au piga picha (selfie) ukiwa hapo ili kuthibitishe uwepo wako!
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 bg-indigo-50 p-2.5 rounded-xl border border-indigo-100 text-center text-[11px] font-black">
                      <div className="text-slate-600">Zawadi: <span className="text-emerald-600">+{selectedMission.xp} XP</span></div>
                      <div className="text-slate-600">Muda: <span className="text-blue-600">{selectedMission.duration}</span></div>
                    </div>
                    <button
                      onClick={() => setMissionStep(2)}
                      className="w-full py-3 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-black text-xs uppercase rounded-xl shadow-md"
                    >
                      Niko Eneo la Tukio sasa hivi ➔
                    </button>
                  </div>
                )}

                {/* HATUA YA 2: Chagua Njia ya Ushahidi */}
                {missionStep === 2 && (
                  <div className="space-y-3 animate-fadeIn">
                    <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-wide text-center mb-1">Thibitisha Kukamilisha Kazi</h4>
                    
                    <div 
                      onClick={() => setMissionStep(3)} 
                      className="bg-white hover:bg-emerald-50/40 p-3.5 rounded-xl border-2 border-dashed border-emerald-300 cursor-pointer flex items-center gap-3.5"
                    >
                      <div className="h-9 w-9 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center text-sm font-black">📷</div>
                      <div>
                        <h5 className="text-xs font-black text-slate-800">Skani QR Code ya Eneo hilo</h5>
                        <p className="text-[9px] font-semibold text-slate-400 mt-0.5">Skani nambari maalum iliyobandikwa eneo la tukio.</p>
                      </div>
                    </div>

                    <div 
                      onClick={() => setMissionStep(4)} 
                      className="bg-white hover:bg-blue-50/40 p-3.5 rounded-xl border-2 border-dashed border-blue-300 cursor-pointer flex items-center gap-3.5"
                    >
                      <div className="h-9 w-9 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center text-sm font-black">🖼️</div>
                      <div>
                        <h5 className="text-xs font-black text-slate-800">Pakia Picha (Upload Photo)</h5>
                        <p className="text-[9px] font-semibold text-slate-400 mt-0.5">Piga picha ya ushahidi ukiwa eneo la kazi na uipandishe hapa.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* HATUA YA 3: Scanner Simulator */}
                {missionStep === 3 && (
                  <div className="space-y-4 text-center py-1 animate-fadeIn">
                    <div className="w-40 h-40 mx-auto border-4 border-emerald-500 bg-slate-900 rounded-xl flex flex-col items-center justify-center overflow-hidden relative shadow-inner">
                      <div className="w-32 h-32 border-2 border-dashed border-white/20 rounded-lg flex items-center justify-center text-white/40 text-[9px] font-bold">
                        [ Kamera ya QR Code ]
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-slate-400">Elekeza kamera yako kwenye bango la Muungano X...</p>
                    <button
                      onClick={() => { setQrScanned(true); setMissionStep(5); }} 
                      className="w-full py-2.5 bg-emerald-600 text-white font-black text-xs uppercase rounded-xl shadow-md"
                    >
                      Simulate Successful QR Scan ✓
                    </button>
                  </div>
                )}

                {/* HATUA YA 4: Photo Upload Simulator */}
                {missionStep === 4 && (
                  <div className="space-y-4 text-center py-1 animate-fadeIn">
                    <label className="w-full h-36 border-2 border-dashed border-blue-400 bg-white rounded-xl flex flex-col items-center justify-center cursor-pointer p-3 shadow-sm">
                      <span className="text-xl mb-0.5">📸</span>
                      <span className="text-xs font-black text-blue-700">Chagua Picha ya Ushahidi</span>
                      <span className="text-[9px] font-bold text-slate-400 mt-0.5">Gusa kupata picha kutoka kwenye simu</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          if(e.target.files[0]) {
                            setUploadedImage(URL.createObjectURL(e.target.files[0]));
                          }
                        }} 
                      />
                    </label>

                    {uploadedImage && (
                      <div className="p-2 bg-white rounded-xl border border-slate-200">
                        <p className="text-[9px] font-bold text-emerald-600 mb-1">✓ Picha imepakiwa!</p>
                        <img src={uploadedImage} alt="Preview" className="h-20 mx-auto rounded-lg object-cover" />
                      </div>
                    )}

                    <button
                      onClick={() => { if(uploadedImage) setMissionStep(5); }}
                      disabled={!uploadedImage}
                      className={`w-full py-2.5 font-black text-xs uppercase rounded-xl shadow-md ${
                        uploadedImage ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Wasilisha Ushahidi wa Picha ➔
                    </button>
                  </div>
                )}

                {/* HATUA YA 5: Ushindi & Beji */}
                {missionStep === 5 && (
                  <div className="text-center py-2 space-y-4 animate-scaleUp">
                    <div className="w-16 h-16 bg-gradient-to-tr from-amber-400 to-yellow-500 rounded-full flex items-center justify-center text-2xl mx-auto shadow-xl">
                      🏆
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-sm font-black text-slate-900">Kazi Imekamilika! Hongera!</h4>
                      <p className="text-[10px] font-semibold text-slate-400">Ushahidi wako umeidhinishwa na Muungano X AI.</p>
                    </div>

                    <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-600 p-2.5 rounded-xl text-white shadow-md mx-4 space-y-0.5">
                      <span className="text-[8px] font-black uppercase tracking-widest bg-black/20 px-2 py-0.5 rounded-full">Badge Unlocked</span>
                      <h5 className="text-xs font-black">Balozi wa Field (Tier 1)</h5>
                    </div>

                    <div className="text-[10px] font-black text-emerald-600 bg-emerald-50 py-1.5 rounded-xl mx-8 border border-emerald-100">
                      +{selectedMission.xp} XP Imepokelewa kwenye Profile!
                    </div>

                    <button
                      onClick={() => { setSelectedMission(null); setMissionStep(1); setUploadedImage(null); setQrScanned(false); }}
                      className="w-full py-3 bg-slate-900 text-white font-black text-xs uppercase rounded-xl"
                    >
                      Funga na Urudi Kwenye Orodha
                    </button>
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

        {/* BOTTOM NAVIGATION PLACEHOLDER - Sasa hivi imebanywa ndani ya Box la Simu */}
        <div className="absolute bottom-0 inset-x-0 bg-white border-t border-slate-100 p-3.5 text-center text-[10px] font-black text-slate-400 tracking-wider uppercase z-40">
          Home | Missions | AI | Leaderboard | Profile
        </div>

      </div>
    </div>
  );
}