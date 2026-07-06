import { motion } from 'framer-motion';

function Achievements({ badges = [] }) {
  return (
    <div className="mb-4">
      <h4 className="text-lg font-semibold mb-3">Achievements</h4>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {badges.map((b, i) => (
          <div key={b.id} className={`w-20 h-20 rounded-xl flex-shrink-0 flex items-center justify-center badge-shine ${b.unlocked ? 'bg-gradient-to-br from-yellow-300 to-yellow-500' : 'bg-slate-100'}`}>
            {b.unlocked ? <span className="text-sm font-bold">{b.name}</span> : <span className="text-xs text-slate-600">Locked</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Achievements;
