import { motion } from 'framer-motion';
import Button from '../../components/ui/Button.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';
import Card from '../../components/ui/Card.jsx';

function LessonDetails({ mission, onStart, onBack }) {
  if (!mission) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div className="flex items-center justify-between gap-3 rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-soft backdrop-blur-xl">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Mission details</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950">{mission.title}</h2>
          <p className="mt-2 text-sm text-slate-500">{mission.objective}</p>
        </div>
        <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
          {mission.difficulty}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[32px] bg-slate-950 text-white shadow-xl">
        <img src={mission.cover} alt={mission.title} className="h-64 w-full object-cover object-center opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 rounded-[24px] border border-white/20 bg-white/10 p-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Estimated Time</p>
              <p className="mt-2 text-xl font-semibold">{mission.duration}</p>
            </div>
            <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg">
              +{mission.xp} XP
            </div>
          </div>
        </div>
      </div>

      <Card className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[24px] bg-slate-50 p-4 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Objective</p>
            <p className="mt-2 text-sm text-slate-700">{mission.objective}</p>
          </div>
          <div className="rounded-[24px] bg-slate-50 p-4 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Difficulty</p>
            <p className="mt-2 text-sm text-slate-700">{mission.difficulty}</p>
          </div>
          <div className="rounded-[24px] bg-slate-50 p-4 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Reward</p>
            <p className="mt-2 text-sm text-slate-700">+{mission.xp} XP</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SectionTitle title="Mission objective" description={mission.description} />
          <div className="flex gap-3">
            <Button variant="ghost" className="w-full sm:w-auto" onClick={onBack}>
              Back to missions
            </Button>
            <Button className="w-full sm:w-auto" onClick={onStart}>
              Start learning
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default LessonDetails;
