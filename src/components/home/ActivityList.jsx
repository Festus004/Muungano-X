import { motion } from 'framer-motion';
import { CheckCircle2, PlayCircle, Sparkles, ShieldCheck } from 'lucide-react';
import Card from '../../components/ui/Card.jsx';

const MOCK = [
  { id: 'a1', type: 'mission', title: 'Completed mission', detail: 'Community Challenge', time: '2h ago' },
  { id: 'a2', type: 'video', title: 'Watched video', detail: 'Intro to Muungano X', time: 'yesterday' },
  { id: 'a3', type: 'badge', title: 'Unlocked badge', detail: 'Community Helper', time: '3 days ago' },
];

const icons = {
  mission: CheckCircle2,
  video: PlayCircle,
  badge: Sparkles,
  default: ShieldCheck,
};

function ActivityList({ items = MOCK }) {
  return (
    <div className="space-y-3">
      {items.map((it, index) => {
        const Icon = icons[it.type] || icons.default;
        return (
          <motion.div key={it.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
            <Card className="flex items-center gap-3 p-4">
              <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{it.title}</p>
                <p className="text-xs text-slate-500">{it.detail}</p>
              </div>
              <p className="text-xs text-slate-400">{it.time}</p>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

export default ActivityList;
