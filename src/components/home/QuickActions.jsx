import Button from '../../components/ui/Button.jsx';
import { Play, Award, Users } from 'lucide-react';

function QuickActions({ onNavigate }) {
  return (
    <div className="mb-6 grid grid-cols-3 gap-3">
      {/* 1. Kitufe cha Missions */}
      <Button 
        variant="ghost" 
        onClick={() => onNavigate && onNavigate('mission')}
        className="flex flex-col items-center gap-2 rounded-[24px] border border-slate-200 bg-white/80 py-4 shadow-soft transition hover:-translate-y-1"
      >
        <div className="rounded-full bg-primary/10 p-3 text-primary shadow-sm">
          <Users className="h-5 w-5" />
        </div>
        <span className="text-xs font-semibold text-slate-700">Missions</span>
      </Button>

      {/* 2. Kitufe cha Videos */}
      <Button 
        variant="ghost" 
        onClick={() => onNavigate && onNavigate('videos')}
        className="flex flex-col items-center gap-2 rounded-[24px] border border-slate-200 bg-white/80 py-4 shadow-soft transition hover:-translate-y-1"
      >
        <div className="rounded-full bg-secondary/10 p-3 text-secondary shadow-sm">
          <Play className="h-5 w-5" />
        </div>
        <span className="text-xs font-semibold text-slate-700">Videos</span>
      </Button>

      {/* 3. Kitufe cha Badges */}
      <Button 
        variant="ghost" 
        onClick={() => onNavigate && onNavigate('profile')}
        className="flex flex-col items-center gap-2 rounded-[24px] border border-slate-200 bg-white/80 py-4 shadow-soft transition hover:-translate-y-1"
      >
        <div className="rounded-full bg-amber-100 p-3 text-amber-600 shadow-sm">
          <Award className="h-5 w-5" />
        </div>
        <span className="text-xs font-semibold text-slate-700">Badges</span>
      </Button>
    </div>
  );
}

export default QuickActions;