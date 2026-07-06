import { useEffect, useMemo, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { CheckCircle2, Star } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';

function MiniChallenge({ activity, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [xpCount] = useState(0);
  const motionXP = useMotionValue(0);
  const displayXP = useTransform(motionXP, (value) => Math.round(value));

  useEffect(() => {
    if (submitted) {
      motionXP.set(0);
      motionXP.animate(activity.xpReward, { duration: 0.8, ease: 'easeOut' });
    }
  }, [submitted, activity.xpReward, motionXP]);

  const isCorrect = useMemo(() => selected === activity.answerIndex, [selected, activity.answerIndex]);

  const handleChoose = (index) => {
    if (submitted) return;
    setSelected(index);
    setSubmitted(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div className="rounded-[32px] border border-slate-200 bg-white/90 p-5 shadow-soft backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Mini challenge</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">{activity.title}</h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <Star className="h-4 w-4" />
            +{activity.xpReward} XP
          </div>
        </div>
        <p className="text-sm leading-7 text-slate-600">{activity.prompt}</p>
      </div>

      <div className="grid gap-3">
        {activity.options.map((option, index) => {
          const isActive = selected === index;
          const showCorrect = submitted && index === activity.answerIndex;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleChoose(index)}
              className={`rounded-[24px] border px-4 py-4 text-left transition duration-200 ${
                submitted
                  ? showCorrect
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : isActive
                    ? 'border-rose-300 bg-rose-50 text-rose-900'
                    : 'border-slate-200 bg-white text-slate-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <p className="text-sm font-semibold">{option}</p>
            </button>
          );
        })}
      </div>

      {submitted ? (
        <Card className="rounded-[28px] border-slate-200 bg-slate-50 p-4 text-slate-700">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold">{isCorrect ? 'Great work!' : 'Almost there'}</p>
              <p className="mt-1 text-sm text-slate-600">
                {isCorrect ? 'You earned your challenge reward.' : 'Review the fact and continue to the Knowledge Challenge.'}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-[24px] bg-white/80 px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm">
            <span>Challenge XP</span>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary"
            >
              +{activity.xpReward}
            </motion.span>
          </div>
        </Card>
      ) : null}

      <div className="flex justify-end">
        <Button className="w-full sm:w-auto" onClick={onComplete} disabled={!submitted}>
          Continue to Knowledge Challenge
        </Button>
      </div>
    </motion.div>
  );
}

export default MiniChallenge;
