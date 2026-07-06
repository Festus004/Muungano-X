import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import logoUrl from '../assets/logo/handshake.svg';
// Tuna-import picha ya ndani hapa chini
import historicalUnionPhoto from '../assets/illustrations/union-historical.jpg';

const slides = [
  {
    title: 'Karibu kwenye MUUNGANO X 🤝',
    description: 'Gundua chimbuko na urithi wa kihistoria wa Jamhuri ya Muungano wa Tanzania kupitia matukio halisi na utamaduni wetu.',
  },
  {
    title: 'Tazama. Jifunze. Shiriki. ⚡',
    description: 'Explore the Union using short videos, interactive quizzes and daily challenges that test your civic knowledge.',
  },
  {
    title: 'Kuwa Balozi wa Muungano 🌍',
    description: 'Kamilisha misheni mbalimbali, jipatie beji za heshima (badges) na uwe kielelezo cha uzalendo katika jamii yako.',
  },
];

function Onboarding() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const slide = slides[index];

  const handleNext = () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    } else {
      navigate('/login');
    }
  };

  const handleBack = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const handleSkip = () => {
    navigate('/login');
  };

  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col bg-background px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-[430px]">
        <div className="mobile-frame">
          
          {/* Header Area */}
          <div className="mb-4 flex items-center justify-between">
            <div />
            <img src={logoUrl} alt="MUUNGANO X" className="h-36 sm:h-44 logo-float w-auto" />
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Ruka
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="overflow-hidden rounded-[32px] p-6 glass-card sm:p-8"
            >
            
            {/* Picha ya Waasisi kutoka Local Assets */}
            <div className="mb-6 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="flex w-full items-center justify-center rounded-[24px] p-1"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-[20px] border-2 border-emerald-500 bg-slate-100 shadow-md">
                  <img 
                    src={historicalUnionPhoto} 
                    alt="Mwalimu Nyerere na Sheikh Karume" 
                    className="h-full w-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-0.5 text-[10px] text-white tracking-wider font-semibold">
                    Aprili 26, 1964
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Maandishi */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.08 },
                },
              }}
            >
              <motion.h1
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                className="text-2xl font-bold text-dark-text sm:text-3xl tracking-tight"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                className="mt-3 text-sm leading-7 text-slate-600 sm:text-base"
              >
                {slide.description}
              </motion.p>
            </motion.div>

            {/* Dots */}
            <div className="mt-8 flex items-center justify-center gap-3">
              {slides.map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  className={`progress-dot h-2 rounded-full transition-all duration-300 ${
                    dotIndex === index ? 'w-6 bg-emerald-600' : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

          {/* Vifungo vya chini */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBack}
              disabled={index === 0}
              className="btn btn-secondary disabled:opacity-40" 
              style={{ width: '48%' }}
            >
              Nyuma
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 text-white"
              style={{ width: '48%' }}
            >
              {index === slides.length - 1 ? 'Mwisho' : 'Endelea'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Onboarding;