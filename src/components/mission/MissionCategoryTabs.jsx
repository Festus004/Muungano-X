import { motion } from 'framer-motion';

function MissionCategoryTabs({ categories, selected, onSelect }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 grid gap-3 sm:grid-cols-3">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelect(category.id)}
          className={`rounded-[20px] border px-4 py-3 text-left transition duration-200 ${
            category.id === selected
              ? 'border-primary bg-primary/10 text-primary shadow-soft'
              : 'border-slate-200 bg-white/80 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          <p className="text-sm font-semibold">{category.title}</p>
          <p className="mt-1 text-xs text-slate-500">{category.subtitle}</p>
        </button>
      ))}
    </motion.div>
  );
}

export default MissionCategoryTabs;
