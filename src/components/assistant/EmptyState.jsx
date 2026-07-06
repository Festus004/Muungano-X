import { motion } from 'framer-motion';

function EmptyState({ title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[36px] border border-white/15 bg-white/10 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl"
    >
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-300">MUUNGANO AI</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">{description}</p>
        </div>
        <div className="relative h-44 w-full overflow-hidden rounded-[32px] bg-gradient-to-br from-primary to-secondary p-6 shadow-lg">
          <div className="absolute inset-0 opacity-20" />
          <div className="absolute bottom-0 left-0 h-24 w-full rounded-t-[40px] bg-white/10" />
          <div className="relative flex h-full items-center justify-center text-white">
            <span className="text-7xl font-semibold">✨</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default EmptyState;
