import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';

function LessonExperience({ lesson, onContinue }) {
  if (!lesson) return null;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[32px] overflow-hidden bg-slate-950 text-white shadow-xl">
        <div className="relative h-64 overflow-hidden">
          <img src={lesson.video.thumbnail} alt={lesson.video.title} className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-slate-950/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-5">
            <button className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-lg transition hover:scale-105">
              <Play className="h-7 w-7" />
            </button>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-200">Lesson video</p>
              <h2 className="mt-2 text-2xl font-semibold">{lesson.video.title}</h2>
              <p className="mt-1 text-sm text-slate-300">{lesson.video.duration}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <SectionTitle title="Story" description="Read the next chapter of the Union journey with premium narrative styling." />
        <div className="space-y-4 rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-soft backdrop-blur-xl">
          <div className="relative overflow-hidden rounded-[24px] bg-slate-950 text-white">
            <img src={lesson.story.image} alt={lesson.story.title} className="h-52 w-full object-cover object-center opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300">{lesson.story.title}</p>
            </div>
          </div>
          <div className="space-y-3 text-slate-700">
            {lesson.story.paragraphs.map((para, index) => (
              <p key={index} className="text-sm leading-7">{para}</p>
            ))}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-slate-500">
              <span>Reading progress</span>
              <span>{lesson.story.progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${lesson.story.progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <SectionTitle title="Key takeaways" description="Capture the most important ideas with quick, easy-to-scan cards." />
        <div className="grid gap-4 sm:grid-cols-2">
          {lesson.takeaways.map((item, index) => (
            <Card key={index} className="rounded-[28px] border-slate-200 bg-white/85 p-5">
              <p className="text-sm font-semibold text-slate-900">{item.title}</p>
              <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
            </Card>
          ))}
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <SectionTitle title="Did you know?" description="Quick facts to deepen your understanding of the Union story." />
        <div className="grid gap-3">
          {lesson.didYouKnow.map((fact, index) => (
            <div key={index} className="rounded-[24px] border border-slate-200 bg-gradient-to-r from-primary/10 to-secondary/10 p-4 text-sm text-slate-700 shadow-sm">
              <p className="font-semibold text-slate-900">{fact.title}</p>
              <p className="mt-1 text-slate-600">{fact.detail}</p>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <SectionTitle title="Reflection question" description="Pause and think before you continue." />
        <Card className="rounded-[28px] border-slate-200 bg-white/90 p-5">
          <p className="text-base font-semibold text-slate-900">{lesson.reflection}</p>
        </Card>
      </motion.section>

      <div className="flex justify-end">
        <Button className="w-full sm:w-auto" onClick={onContinue}>
          Continue learning
        </Button>
      </div>
    </div>
  );
}

export default LessonExperience;
