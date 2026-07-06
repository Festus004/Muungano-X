import { motion } from 'framer-motion';

function AssistantHomeCard({ title, description, icon, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-[28px] border border-white/20 bg-white/10 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur-xl ${className}`}
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/10 text-white shadow-sm">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-200">{description}</p>
    </motion.div>
  );
}

export default AssistantHomeCard;
