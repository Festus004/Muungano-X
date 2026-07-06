import { motion } from 'framer-motion';
import { Trophy, Star, Sparkles } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';

function Confetti() {
  const dots = Array.from({ length: 18 }, (_, index) => (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 0, scale: 0.7 }}
      animate={{ opacity: [0, 1, 0], y: [0, -180], scale: [0.7, 1, 0.8] }}
      transition={{ duration: 1.4, delay: index * 0.05, repeat: Infinity, repeatDelay: 2 }}
      className={`absolute h-2 w-2 rounded-full ${['bg-primary', 'bg-secondary', 'bg-amber-400', 'bg-emerald-400'][index % 4]}`}
      style={{ left: `${10 + (index * 5)}%`, top: '80%' }}
    />
  ));

  return <div className="pointer-events-none absolute inset-0">{dots}</div>;
}

function ChallengeResults({ results, onComplete }) {
  const scorePercentage = Math.round((results.correctCount / results.totalQuestions) * 100);
  const badge = scorePercentage >= 80 ? 'Union Spark Badge' : 'Explorer Insight Badge';
  const message = scorePercentage >= 80 ? 'You nailed the challenge with flying colors.' : 'Great effort — keep sharpening your knowledge.';

  return (
    <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 text-white shadow-[0_40px_80px_rgba(15,23,42,0.3)]">
      <Confetti />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative">
        <div className="rounded-[32px] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Mission Completed</p>
              <h1 className="mt-3 text-3xl font-semibold">Knowledge Score</h1>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-200">
              <Sparkles className="h-4 w-4" />
              {scorePercentage}%
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Card className="rounded-[28px] bg-white/10 p-4 text-white shadow-none">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300">XP earned</p>
              <p className="mt-3 text-2xl font-semibold">+{results.xpEarned}</p>
            </Card>
            <Card className="rounded-[28px] bg-white/10 p-4 text-white shadow-none">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Badge</p>
              <p className="mt-3 text-2xl font-semibold">{badge}</p>
            </Card>
            <Card className="rounded-[28px] bg-white/10 p-4 text-white shadow-none">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Time taken</p>
              <p className="mt-3 text-2xl font-semibold">{results.elapsedTime}</p>
            </Card>
          </div>

          <div className="mt-6 rounded-[28px] bg-slate-950/80 p-5">
            <div className="flex items-center gap-3 text-emerald-300">
              <Trophy className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.24em]">Next reward unlocked</p>
            </div>
            <p className="mt-3 text-base leading-7 text-slate-100">{message} Keep your streak alive by completing the final mission wrap-up and returning home with full rewards.</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Final step</p>
            <p className="mt-2 text-xl font-semibold">Finish strong and claim your completion rewards.</p>
          </div>
          <Button onClick={onComplete} className="w-full sm:w-auto">
            Complete mission
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default ChallengeResults;
