import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { Flame, Sparkles } from 'lucide-react';

function CircularProgressHero({ percent = 68, xp = 420, streak = 5, goal = 22 }) {
  const r = 48;
  const c = 2 * Math.PI * r;
  const dash = (percent / 100) * c;
  const motionXP = useMotionValue(0);
  const springXP = useSpring(motionXP, { stiffness: 90, damping: 16 });
  const roundedXP = useTransform(springXP, (value) => Math.round(value));

  useEffect(() => {
    motionXP.set(xp);
  }, [motionXP, xp]);

  return (
    <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 relative overflow-hidden rounded-[32px] bg-white/85 shadow-[0_30px_60px_rgba(15,23,42,0.12)] border border-white/70 backdrop-blur-md">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
      <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-primary/20 blur-2xl" />
      <div className="absolute right-6 bottom-10 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
      <div className="relative grid gap-4 p-5 sm:grid-cols-[120px_1fr] sm:items-center">
        <div className="relative flex items-center justify-center">
          <svg width="120" height="120" viewBox="0 0 120 120" className="progress-svg">
            <defs>
              <linearGradient id="hero-g" x1="0" x2="1">
                <stop offset="0" stopColor="#1E88E5" />
                <stop offset="1" stopColor="#00ACC1" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(15,23,42,0.08)" strokeWidth="10" />
            <circle cx="60" cy="60" r={r} fill="none" stroke="url(#hero-g)" strokeWidth="10" strokeDasharray={`${dash} ${c - dash}`} strokeLinecap="round" transform="rotate(-90 60 60)" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-sm text-slate-500">Progress</p>
            <motion.p className="text-2xl font-semibold" style={{ display: 'inline-flex' }}>{roundedXP}</motion.p>
            <span className="text-xs text-slate-500">%</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <motion.span animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2.4 }}>
              {xp} XP
            </motion.span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{goal} XP goal</span>
          </div>
          <div className="grid gap-3 rounded-[24px] bg-white/85 p-4 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Weekly streak</p>
                <p className="mt-1 font-semibold">{streak} days</p>
              </div>
              <div className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                <Flame className="h-4 w-4" />
                Hot streak
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Sparkles className="h-4 w-4 text-primary animate-bounce" />
              <span>Daily goal progress: {goal} XP</span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default CircularProgressHero;
