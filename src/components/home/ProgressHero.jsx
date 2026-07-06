import { motion } from 'framer-motion';

function CircularProgress({ percent = 42 }) {
  const r = 44; const c = 2 * Math.PI * r; const dash = (percent / 100) * c;
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" className="progress-svg">
      <g transform="translate(55,55)">
        <circle r={r} cx="0" cy="0" fill="none" stroke="rgba(15,23,42,0.06)" strokeWidth="10" />
        <circle r={r} cx="0" cy="0" fill="none" stroke="url(#g)" strokeWidth="10" strokeDasharray={`${dash} ${c - dash}`} strokeLinecap="round" />
      </g>
      <defs>
        <linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#1E88E5"/><stop offset="1" stopColor="#00ACC1"/></linearGradient>
      </defs>
    </svg>
  );
}

function ProgressHero() {
  return (
    <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
      <div className="glass-card p-5 flex items-center gap-4">
        <div>
          <CircularProgress percent={58} />
        </div>
        <div className="flex-1">
          <p className="text-sm text-slate-600">Current Level</p>
          <h3 className="text-2xl font-bold">Level 4</h3>
          <p className="mt-1 text-sm text-slate-500">420 XP • Weekly streak 🔥 5</p>
          <div className="mt-3">
            <div className="w-full rounded-full bg-slate-100 h-2">
              <div style={{ width: '58%' }} className="h-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
            </div>
            <p className="mt-2 text-xs text-slate-500">Today's goal: 20 XP</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default ProgressHero;
