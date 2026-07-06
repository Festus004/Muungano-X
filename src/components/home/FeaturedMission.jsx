import { motion } from 'framer-motion';
import Button from '../../components/ui/Button.jsx';

function FeaturedMission() {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
      <div className="glass-card p-4 flex gap-4 items-center">
        <div className="w-28 h-28 rounded-lg overflow-hidden bg-slate-100">
          <img src="https://images.unsplash.com/photo-1503342452485-86f7f6b0d72f?q=80&w=800&auto=format&fit=crop" alt="mission" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold">Mission of the Day</h4>
          <p className="mt-1 text-sm text-slate-600">Join a local community challenge and earn 50 XP.</p>
          <div className="mt-3 flex items-center gap-3">
            <Button className="btn-primary">Start Mission • 50 XP</Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default FeaturedMission;
