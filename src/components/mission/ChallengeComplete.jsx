import { motion } from 'framer-motion';
import { CheckCircle2, Star, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';

function ChallengeComplete({ totalXp, badge, newLevel }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 rounded-[36px] border border-slate-200 bg-white/90 p-6 shadow-[0_40px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[32px] bg-gradient-to-br from-primary to-secondary p-6 text-white shadow-xl">
        <div className="flex items-start gap-4">
          <div className="rounded-[24px] bg-white/15 p-4 text-amber-100">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-white/80">Mission successfully completed</p>
            <h1 className="mt-3 text-3xl font-semibold">You finished the Knowledge Challenge!</h1>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[28px] bg-white/15 p-4 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/70">XP reward</p>
            <p className="mt-3 text-2xl font-semibold">+{totalXp}</p>
          </div>
          <div className="rounded-[28px] bg-white/15 p-4 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/70">Badge</p>
            <p className="mt-3 text-2xl font-semibold">{badge}</p>
          </div>
          <div className="rounded-[28px] bg-white/15 p-4 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/70">New level</p>
            <p className="mt-3 text-2xl font-semibold">{newLevel}</p>
          </div>
        </div>
      </motion.div>

      <div className="rounded-[32px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
        <div className="flex items-center gap-3 text-amber-300">
          <Sparkles className="h-5 w-5" />
          <p className="text-sm uppercase tracking-[0.24em]">Your impact unlocked</p>
        </div>
        <p className="mt-4 text-base leading-7">You’ve completed the mission, earned your rewards, and built momentum for the next Union challenge. Head home to see your updated rank and celebrate the win.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button onClick={() => navigate('/home')} className="w-full sm:w-auto">
          Return home
        </Button>
        <div className="rounded-[24px] bg-slate-50 p-4 text-slate-700 shadow-sm">
          <p className="text-sm font-semibold">Badge unlocked</p>
          <p className="mt-1 text-sm">{badge}</p>
        </div>
      </div>
    </div>
  );
}

export default ChallengeComplete;
