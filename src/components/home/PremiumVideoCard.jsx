import { motion } from 'framer-motion';
import { Play, Heart, Bookmark, Share2 } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';

// Tumepokea onNavigate hapa kutoka kwa mzazi wake (VideoGallery)
function PremiumVideoCard({ video, onNavigate }) {
  // Njia ya mkato ya kuelekeza mtumiaji
  const handleWatch = () => {
    if (onNavigate) {
      onNavigate('quiz'); // Au 'mission' / 'videos' kulingana na muundo wako wa masomo
    }
  };

  return (
    <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} className="min-w-[230px] rounded-[28px] overflow-hidden bg-slate-950 text-white shadow-xl">
      {/* Sehemu ya picha/thumbnail ya video */}
      <div className="group relative h-44 overflow-hidden cursor-pointer" onClick={handleWatch}>
        <img src={video.thumbnail} alt={video.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        <div className="absolute right-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold">{video.duration}</div>
        
        {/* Kitufe cha Play cha katikati kiko hai sasa */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-white/85 p-3 shadow-lg backdrop-blur-sm transition group-hover:scale-110">
            <Play className="h-5 w-5 text-slate-950" />
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold leading-5">{video.title}</p>
            <p className="mt-1 text-xs text-slate-300">{video.description}</p>
          </div>
          <div className="grid gap-2">
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20"><Heart className="h-4 w-4" /></button>
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20"><Bookmark className="h-4 w-4" /></button>
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20"><Share2 className="h-4 w-4" /></button>
          </div>
        </div>

        {/* Kitufe cha "Watch now" kiko hai sasa */}
        <Button 
          onClick={handleWatch}
          className="mt-4 w-full bg-white text-slate-950 hover:bg-slate-100"
        >
          Watch now
        </Button>
      </div>
    </motion.div>
  );
}

export default PremiumVideoCard;