import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

const badges = [
  { id: 'b1', name: 'Community Helper', unlocked: true },
  { id: 'b2', name: 'Impact Maker', unlocked: true },
  { id: 'b3', name: 'Storyteller', unlocked: false },
  { id: 'b4', name: 'Trailblazer', unlocked: false },
];

function AchievementsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
        {badges.map((badge, index) => (
          <motion.div key={badge.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * index }} className={`relative overflow-hidden rounded-[28px] border p-5 shadow-lg transition-all ${badge.unlocked ? 'bg-gradient-to-br from-yellow-300 via-amber-300 to-orange-300 text-slate-900 border-yellow-400/50' : 'bg-slate-100/80 text-slate-500 border-slate-200'}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <p className="text-sm font-bold">{badge.name}</p>
                <p className="text-xs mt-2 uppercase tracking-[0.12em] font-semibold opacity-75">{badge.unlocked ? 'Unlocked' : 'Locked'}</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${badge.unlocked ? 'bg-white/70 shadow-md' : 'bg-slate-200'}`}>
                {badge.unlocked ? <span className="text-base font-bold text-amber-700">✓</span> : <Lock className="h-4 w-4 text-slate-500" />}
              </div>
            </div>
            {badge.unlocked && <div className="absolute inset-x-3 bottom-2 h-0.5 rounded-full bg-white/60" />}
          </motion.div>
        ))}
      </div>
    );
  }

export default AchievementsGrid;
