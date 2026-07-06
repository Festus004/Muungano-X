import { motion } from 'framer-motion';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import MissionCard from './MissionCard.jsx';

function WeeklyChallenges({ items = [] }) {
  return (
    <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <SectionTitle title="Weekly challenges" description="Bigger impact missions with higher XP and unlock value." />
      {items.length ? (
        <div className="space-y-4">
          {items.map((item) => (
            <MissionCard mission={item} key={item.id} />
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/80 p-6 text-center shadow-soft backdrop-blur-lg">
          <p className="text-sm font-semibold text-slate-700">No weekly challenges ready yet</p>
          <p className="mt-2 text-sm text-slate-500">Complete more daily missions to unlock advanced weekly gameplay.</p>
        </div>
      )}
    </motion.section>
  );
}

export default WeeklyChallenges;
