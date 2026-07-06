import { motion } from 'framer-motion';

function StoryCard({ story }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-3">
      <div className="h-40 w-full overflow-hidden rounded-md">
        <img src={`https://picsum.photos/seed/story-${story.id}/800/400`} alt={story.title} className="w-full h-full object-cover" />
      </div>
      <div className="mt-3">
        <h4 className="text-lg font-semibold">{story.title}</h4>
        <p className="mt-1 text-sm text-slate-600">{story.excerpt}</p>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-slate-500">{story.readTime} • Continue reading</p>
        </div>
      </div>
    </motion.div>
  );
}

export default StoryCard;
