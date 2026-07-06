import { motion } from 'framer-motion';
import { Sparkles, Trophy } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';

// Tunapokea onNavigate hapa ili kuwasha vitufe
function MissionHero({ onNavigate }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative mb-6 overflow-hidden rounded-[32px] shadow-[0_40px_80px_rgba(30,41,59,0.12)]">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/10" />
      <div className="absolute -left-10 top-8 h-44 w-44 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-36 w-36 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative grid gap-6 p-6 sm:grid-cols-[1fr_160px] sm:items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm uppercase tracking-[0.08em]">
            <Trophy className="h-4 w-4 text-yellow-500" />
            50 XP Reward
          </div>
          <h3 className="text-3xl font-bold tracking-tight">Mission of the Day</h3>
          <p className="text-base leading-7 text-slate-600">Complete the neighborhood impact challenge and help your team climb the leaderboard.</p>
          
          <div className="flex flex-wrap gap-3">
            {/* Kitufe cha kuanza jukumu sasa kiko hai */}
            <Button 
              className="btn-primary" 
              onClick={() => onNavigate && onNavigate('mission')}
            >
              Start mission
            </Button>
            
            {/* Kitufe cha kuona maelezo ya jukumu */}
            <Button 
              variant="ghost" 
              onClick={() => onNavigate && onNavigate('mission')}
            >
              View details
            </Button>
          </div>
          
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-950/5 px-3 py-2 text-xs text-slate-600">
            <Sparkles className="h-4 w-4 text-yellow-400 animate-bounce" />
            Streak bonus active • 2x XP
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[28px] bg-slate-950/10 shadow-inner shadow-slate-200/20">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" alt="Mission illustration" className="h-full min-h-[220px] w-full object-cover" />
        </div>
      </div>
    </motion.div>
  );
}

export default MissionHero;