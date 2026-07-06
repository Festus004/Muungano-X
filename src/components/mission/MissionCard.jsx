import { motion } from 'framer-motion';
import { Award, CheckCircle2, ChevronRight, Clock3, Flame } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';

const difficultyStyles = {
  Easy: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  Hard: 'bg-rose-100 text-rose-700',
};

function MissionCard({ mission }) {
  const { title, description, xp, duration, difficulty, progress, status, unlocked, badge, meta } = mission;
  const progressLabel = status === 'complete' ? 'Completed' : status === 'locked' ? 'Locked' : `${Math.round(progress * 100)}%`;
  const actionLabel = status === 'locked' ? 'Unlock' : status === 'complete' ? 'View' : 'Continue';
  const actionVariant = status === 'locked' ? 'ghost' : status === 'complete' ? 'secondary' : 'primary';

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card className={`space-y-4 ${status === 'locked' ? 'opacity-90' : ''}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{badge}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{title}</h3>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
            {progressLabel}
          </div>
        </div>

        <p className="text-sm leading-6 text-slate-600">{description}</p>

        <div className="grid gap-2 sm:grid-cols-3">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
            <Award className="h-4 w-4 text-primary" />
            {xp} XP
          </div>
          <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
            <Clock3 className="h-4 w-4 text-slate-500" />
            {duration}
          </div>
          <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold ${difficultyStyles[difficulty] || 'bg-slate-100 text-slate-700'}`}>
            <Flame className="h-4 w-4" />
            {difficulty}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            <span>Progress</span>
            <span>{status === 'complete' ? '100%' : `${Math.round(progress * 100)}%`}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(6, progress * 100)}%` }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className={`h-full rounded-full ${status === 'locked' ? 'bg-slate-300' : 'bg-gradient-to-r from-primary to-secondary'}`}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button className="w-full" variant={actionVariant} onClick={() => typeof mission.onAction === 'function' && mission.onAction(mission)}>
            {actionLabel}
          </Button>
          <ChevronRight className="h-5 w-5 text-slate-500" />
        </div>

        {status === 'complete' ? (
          <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            Mission complete — keep the streak alive
          </div>
        ) : null}

        {status === 'locked' && meta?.unlock ? (
          <p className="text-xs text-slate-500">Unlock: {meta.unlock}</p>
        ) : null}
      </Card>
    </motion.div>
  );
}

export default MissionCard;
