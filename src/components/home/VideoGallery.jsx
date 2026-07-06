import PremiumVideoCard from './PremiumVideoCard.jsx';
import { motion } from 'framer-motion';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Tumepokea onNavigate prop hapa
function VideoGallery({ videos, onNavigate }) {
  return (
    <motion.div initial="hidden" animate="visible" variants={container} className="mb-0">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-slate-500 font-semibold">Short Videos</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">Quick Learnings</h2>
        </div>
        {/* Kitufe cha "See all" sasa kiko hai kuelekea ukurasa wa video */}
        <button 
          onClick={() => onNavigate && onNavigate('videos')}
          className="text-sm font-bold text-primary uppercase tracking-[0.08em] hover:opacity-80 transition"
        >
          See all
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-3">
        {videos.map((video) => (
          <motion.div key={video.id} className="flex-shrink-0" variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}>
            {/* Tunapitisha onNavigate kwenda kwenye PremiumVideoCard */}
            <PremiumVideoCard video={video} onNavigate={onNavigate} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default VideoGallery;