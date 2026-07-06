import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowUpRight } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';

// Tunapokea story na onNavigate prop kuelekeza mtumiaji
function EditorialStoryCard({ story, onNavigate }) {
  // Kama kwa bahati mbaya data isipopatikana, tunajaza default data kuzuia error
  const currentStory = story || {
    id: 's1',
    title: 'Youth-led change in action',
    excerpt: 'Discover how emerging leaders are driving community growth across East Africa.',
    readTime: '3 min',
    cover: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=1200&auto=format&fit=crop'
  };

  const handleReadMore = () => {
    if (onNavigate) {
      // Inampeleka mtumiaji kwenye mission au somo linalohusiana na story hii
      onNavigate('mission'); 
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative overflow-hidden rounded-[32px] bg-white border border-slate-100 p-5 shadow-[0_16px_32px_rgba(0,0,0,0.04)]"
    >
      <div className="grid gap-5 md:grid-cols-[1fr_200px]">
        
        {/* Upande wa Maelezo ya Story */}
        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            {/* Tag ya Juu */}
            <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-[0.1em]">
              <BookOpen className="h-3.5 w-3.5" />
              Featured Article
            </div>
            
            {/* Kichwa cha Habari */}
            <h3 className="text-xl font-bold tracking-tight text-slate-950 leading-snug group-hover:text-primary transition duration-200">
              {currentStory.title}
            </h3>
            
            {/* Muhtasari */}
            <p className="text-sm leading-relaxed text-slate-600">
              {currentStory.excerpt}
            </p>
          </div>

          {/* Sehemu ya Chini: Muda na Kitufe */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {currentStory.readTime} read
            </div>
            
            {/* Kitufe kiko hai sasa */}
            <Button 
              onClick={handleReadMore}
              variant="ghost" 
              className="group/btn inline-flex items-center gap-1 text-sm font-bold text-primary p-0 hover:bg-transparent"
            >
              Continue reading 
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Button>
          </div>
        </div>

        {/* Upande wa Picha ya Kadi */}
        <div className="relative aspect-[16/10] md:aspect-square overflow-hidden rounded-[24px] bg-slate-100 shadow-inner">
          <img 
            src={currentStory.cover} 
            alt={currentStory.title} 
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
        </div>

      </div>
    </motion.div>
  );
}

export default EditorialStoryCard;