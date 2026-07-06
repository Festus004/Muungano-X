import { motion } from 'framer-motion';
import { Award, CheckCircle2, Flame } from 'lucide-react';
import Card from '../../components/ui/Card.jsx';

function MissionProgressPanel({ overview }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] border border-slate-200 bg-white/85 p-5 shadow-soft backdrop-blur-xl">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[24px] bg-slate-50 p-4 text-center">
          <Award className="mx-auto h-6 w-6 text-primary" />
          <p className="mt-3 text-sm text-slate-500">XP earned</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{overview.earnedXP}</p>
        </div>
        <div className="rounded-[24px] bg-slate-50 p-4 text-center">
          <CheckCircle2 className="mx-auto h-6 w-6 text-emerald-500" />
          <p className="mt-3 text-sm text-slate-500">Completed</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{overview.completedMissions}/{overview.totalMissions}</p>
        </div>
        <div className="rounded-[24px] bg-slate-50 p-4 text-center">
          <Flame className="mx-auto h-6 w-6 text-amber-500" />
          <p className="mt-3 text-sm text-slate-500">Current streak</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{overview.currentStreak} days</p>
        </div>
      </div>

      <div className="mt-5 rounded-[24px] bg-slate-950/5 p-4">
        <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-700">
          <span>{overview.status}</span>
          <span>{Math.round(overview.progress * 100)}% complete</span>
        </div>
        <div className="mt-3 h-3 rounded-full bg-slate-200 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(6, overview.progress * 100)}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
          />
        </div>
        <p className="mt-3 text-xs text-slate-500">{overview.goalLabel}</p>
      </div>
    </motion.div>
  );
}

export default MissionProgressPanel;
