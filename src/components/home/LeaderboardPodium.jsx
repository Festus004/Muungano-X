import { motion } from 'framer-motion';

const medalStyles = {
  1: 'from-yellow-400 to-orange-400 text-slate-950 shadow-[0_20px_50px_rgba(249,168,37,0.18)]',
  2: 'from-slate-300 to-slate-400 text-slate-950 shadow-[0_20px_50px_rgba(148,163,184,0.22)]',
  3: 'from-amber-500 to-yellow-500 text-slate-950 shadow-[0_20px_50px_rgba(245,158,11,0.18)]',
};

function LeaderboardPodium({ players }) {
  const podiumHeights = { 1: 'h-48', 2: 'h-40', 3: 'h-36' };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 mb-6 overflow-hidden relative border border-white/60 rounded-[32px] shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
      <div className="absolute inset-x-4 top-0 h-44 rounded-[32px] bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/15 blur-2xl opacity-70" />
      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-slate-500 font-semibold">Leaderboard Podium</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">Top 3 Contributors</h3>
          </div>
          <span className="inline-flex rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-slate-700 uppercase tracking-[0.08em]">Weekly</span>
        </div>

        <div className="grid grid-cols-3 gap-3 items-end text-center">
          {players.map((player) => (
            <motion.div key={player.rank} whileHover={{ y: -6 }} className={`relative rounded-[24px] border border-white/60 bg-white/90 p-4 shadow-soft ${podiumHeights[player.rank]}`}>
              <div className="absolute inset-x-6 -top-7 h-16 w-16 rounded-full border-4 border-white shadow-xl overflow-hidden">
                <img src={player.avatar} alt={player.name} className="h-full w-full object-cover" />
              </div>
              <div className="mt-12 mb-3 flex h-full flex-col items-center justify-between">
                <div className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${medalStyles[player.rank]}`}>
                  <span className="text-lg font-bold">{player.rank}</span>
                </div>
                <div>
                  <p className="font-semibold">{player.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{player.points} XP</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default LeaderboardPodium;
