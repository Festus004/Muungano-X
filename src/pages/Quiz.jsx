import React, { useState, useEffect } from 'react';
import { Sparkles, Timer, Trophy, Award, CheckCircle2, XCircle, ArrowRight, HelpCircle } from 'lucide-react';

export default function Quiz() {
  // Maswali ya mfano ya Weekly Quiz kuhusu Muungano wetu
  const quizQuestions = [
    {
      id: 1,
      question: "Jamhuri ya Muungano wa Tanzania iliundwa rasmi tarehe na mwaka gani?",
      options: ["26 Aprili 1964", "9 Desemba 1961", "12 Januari 1964", "26 Aprili 1965"],
      correct: 0,
      xp: 20
    },
    {
      id: 2,
      question: "Nani alikuwa Rais wa kwanza wa Zanzibar wakati wa kuweka saini mkataba wa Muungano?",
      options: ["Ali Hassan Mwinyi", "Abeid Amani Karume", "Idrisa Abdul Wakil", "Aboud Jumbe Mwinyi"],
      correct: 1,
      xp: 20
    },
    {
      id: 3,
      question: "Ni nyaraka gani kuu iliyosainiwa na Waasisi wetu ili kuunganisha nchi hizi mbili?",
      options: ["Katiba ya Uhuru", "Nyaraka za Azimio la Arusha", "Hati za Muungano (Articles of Union)", "Mkataba wa Zanzibar"],
      correct: 2,
      xp: 20
    }
  ];

  // State za kuendesha Quiz
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15); // Sekunde 15 kwa kila swali

  // Timer Logic kwa ajili ya kuongeza msisimko (Fast-paced feel)
  useEffect(() => {
    if (showResult || isAnswered) return;
    
    if (timeLeft === 0) {
      handleOptionClick(-1); // Kama muda ukiisha, mpe jibu la makosa
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isAnswered, showResult]);

  const handleOptionClick = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === quizQuestions[currentQuestion].correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setTimeLeft(15);

    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const totalXpEarned = score * 20;
  const isPerfectScore = score === quizQuestions.length;

  return (
    <div className="flex min-h-screen bg-slate-100 items-start justify-center px-2 py-4 font-sans text-slate-800">
      
      {/* MOBILE CONTAINER WRAPPER */}
      <div className="w-full max-w-md h-[92vh] bg-white rounded-[24px] border border-slate-200 shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* HEADER YA QUIZ */}
        <div className="p-4 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex justify-between items-center shadow-md">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-emerald-200 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
              Weekly Arena
            </span>
          </div>
          {!showResult && (
            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-black bg-white/10 ${timeLeft <= 5 ? 'bg-rose-500 text-white animate-pulse' : ''}`}>
              <Timer className="h-3 w-3" />
              <span>{timeLeft}s</span>
            </div>
          )}
        </div>

        {/* SCREEN YA MATOKEO (RESULT SCREEN) */}
        {showResult ? (
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-5 bg-slate-50 overflow-y-auto">
            <div className="w-20 h-20 bg-gradient-to-tr from-amber-400 to-yellow-500 rounded-full flex items-center justify-center text-3xl shadow-xl animate-bounce">
              🏆
            </div>
            
            <div className="space-y-1">
              <h2 className="text-base font-black text-slate-900">Mzunguko Umekamilika!</h2>
              <p className="text-xs font-semibold text-slate-500">Umejibu kwa usahihi maswali {score} kati ya {quizQuestions.length}</p>
            </div>

            {/* Kingilio cha Badge ya Maajabu */}
            {isPerfectScore ? (
              <div className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-600 p-3.5 rounded-2xl text-white shadow-md space-y-1 animate-scaleUp">
                <span className="text-[8px] font-black uppercase tracking-widest bg-black/20 px-2 py-0.5 rounded-full">Badge Unlocked</span>
                <h4 className="text-xs font-black">Mzalendo mkuu (Tier 1) 🎖️</h4>
                <p className="text-[9px] text-white/90 font-medium">Umejibu maswali yote ya wiki hii kwa usahihi wa 100%!</p>
              </div>
            ) : (
              <div className="w-full bg-blue-50 border border-blue-100 p-3 rounded-xl text-xs font-semibold text-blue-700">
                Pata maswali yote 3 wiki ijayo ili ufungue Beji Maalum ya Ushindi!
              </div>
            )}

            <div className="w-full bg-white p-3 rounded-xl border border-slate-200/80 shadow-sm flex justify-between items-center text-xs font-black px-4">
              <span className="text-slate-500 uppercase tracking-wide text-[10px]">Alama ulizovuna:</span>
              <span className="text-emerald-600">+{totalXpEarned} XP</span>
            </div>

            <button
              onClick={() => {
                setCurrentQuestion(0);
                setScore(0);
                setShowResult(false);
                setIsAnswered(false);
                setTimeLeft(15);
              }}
              className="w-full py-3.5 bg-slate-900 hover:bg-black text-white font-black text-xs uppercase tracking-wider rounded-xl transition shadow-md active:scale-95"
            >
              Jaribu Tena Wiki Hii
            </button>
          </div>
        ) : (
          /* SCREEN YA MASWALI (MAIN QUIZ INTERFACE) */
          <div className="flex-1 flex flex-col justify-between p-5 bg-slate-50">
            
            {/* Progress and Question Statement */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-black text-slate-400">
                <span className="uppercase tracking-wider">Swali la {currentQuestion + 1} kati ya {quizQuestions.length}</span>
                <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">+{quizQuestions[currentQuestion].xp} XP</span>
              </div>
              
              {/* Top Progress Line */}
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-xs font-black text-slate-800 leading-relaxed">
                  {quizQuestions[currentQuestion].question}
                </h3>
              </div>
            </div>

            {/* Options List Grid */}
            <div className="space-y-2.5 my-4 flex-1 flex flex-col justify-center">
              {quizQuestions[currentQuestion].options.map((option, index) => {
                const isCurrentSelected = selectedOption === index;
                const isCorrectIndex = quizQuestions[currentQuestion].correct === index;
                
                let optionStyle = "border-slate-200 bg-white hover:border-slate-300";
                if (isAnswered) {
                  if (isCorrectIndex) optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                  else if (isCurrentSelected) optionStyle = "border-rose-500 bg-rose-50 text-rose-900 font-bold";
                  else optionStyle = "border-slate-100 bg-white/60 opacity-60";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(index)}
                    disabled={isAnswered}
                    className={`w-full p-3.5 rounded-xl border-2 text-left text-xs font-semibold transition-all flex items-center justify-between ${optionStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrectIndex && <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />}
                    {isAnswered && isCurrentSelected && !isCorrectIndex && <XCircle className="h-4 w-4 text-rose-600 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Next Action Button */}
            <div className="pt-2">
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-md active:scale-95 ${
                  isAnswered
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                }`}
              >
                <span>{currentQuestion + 1 === quizQuestions.length ? "Maliza Arena" : "Swali Linalofuata"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}