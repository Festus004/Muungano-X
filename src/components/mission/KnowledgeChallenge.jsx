import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, XCircle, Sparkles } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';

function KnowledgeChallenge({ mission, challenge, onComplete }) {
  const questions = challenge?.questions || [];
  const totalQuestions = questions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [xpPulse, setXpPulse] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [orderAnswer, setOrderAnswer] = useState([]);

  const currentQuestion = questions[currentIndex] || null;
  const totalXp = useMemo(() => questions.reduce((sum, question) => sum + question.xp, 0), [questions]);
  const progressValue = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const progressLabel = `${currentIndex + 1} of ${totalQuestions} questions`;
  const answerCardAnimation = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((seconds) => seconds + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (submitted && isCorrect && currentQuestion) {
      setXpEarned((current) => current + currentQuestion.xp);
      setXpPulse(true);
      const timeout = setTimeout(() => setXpPulse(false), 650);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [submitted, isCorrect, currentQuestion]);

  const resetQuestion = () => {
    setSelected(null);
    setSubmitted(false);
    setIsCorrect(false);
    setOrderAnswer([]);
  };

  const handleSelect = (index) => {
    if (submitted || currentQuestion?.type === 'order') return;
    setSelected(index);
    const correct = index === currentQuestion.answerIndex;
    setIsCorrect(correct);
    if (correct) setCorrectCount((count) => count + 1);
    setSubmitted(true);
  };

  const handleOrderSelect = (index) => {
    if (submitted) return;
    if (orderAnswer.includes(index)) {
      setOrderAnswer(orderAnswer.filter((item) => item !== index));
      return;
    }
    if (orderAnswer.length < currentQuestion.options.length) {
      setOrderAnswer([...orderAnswer, index]);
    }
  };

  const handleSubmitOrder = () => {
    if (submitted || orderAnswer.length !== currentQuestion.options.length) return;
    const correct = JSON.stringify(orderAnswer) === JSON.stringify(currentQuestion.answerOrder);
    setIsCorrect(correct);
    if (correct) setCorrectCount((count) => count + 1);
    setSubmitted(true);
  };

  const handleContinue = () => {
    if (currentIndex + 1 >= totalQuestions) {
      onComplete({
        totalQuestions,
        correctCount,
        xpEarned,
        elapsedSeconds,
      });
      return;
    }

    setCurrentIndex(currentIndex + 1);
    resetQuestion();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? `0${secs}` : secs}s`;
  };

  if (!currentQuestion) return null;

  const answerFeedback = submitted
    ? isCorrect
      ? 'Correct! Great instinct.'
      : 'That one was close — here is the right answer.'
    : 'Select the best answer to keep the challenge moving.';

  const canSubmitOrder = currentQuestion.type === 'order' && orderAnswer.length === currentQuestion.options.length;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[32px] border border-slate-200 bg-white/90 p-5 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Union Challenge</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">{mission.title}</h1>
            <p className="mt-2 text-sm text-slate-600">Dive into the Knowledge Challenge and earn premium XP for every correct response.</p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Total reward</p>
            <p className={`mt-1 text-xl transition duration-300 ${xpPulse ? 'scale-105 text-amber-500' : ''}`}>+{totalXp} XP</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="rounded-[28px] bg-slate-950 p-4 text-white shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Question</p>
                <p className="mt-2 text-3xl font-semibold">{currentIndex + 1}</p>
              </div>
              <div className="rounded-3xl bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-200">
                {formatTime(elapsedSeconds)}
              </div>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800/60">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressValue}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
            <p className="mt-3 text-sm text-slate-400">{progressLabel} of questions</p>
          </div>

          <div className="rounded-[28px] bg-slate-50 p-4 text-slate-700 shadow-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Challenge pace</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{progressValue}% complete</p>
            <p className="mt-1 text-sm text-slate-500">{currentIndex + 1} of {totalQuestions} questions</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[36px] border border-slate-200 bg-gradient-to-br from-white/90 via-slate-50 to-slate-100 p-6 shadow-[0_40px_80px_rgba(15,23,42,0.1)]"
      >
        <div className="mb-4 flex items-center justify-between gap-4 rounded-[28px] bg-slate-950 p-5 text-white shadow-lg">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-300">{currentQuestion.type === 'trueFalse' ? 'True / False' : currentQuestion.type === 'order' ? 'Arrange events' : currentQuestion.type === 'match' ? 'Match the answer' : 'Multiple choice'}</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight">{currentQuestion.prompt}</h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200">
            <Sparkles className="h-4 w-4" />
            +{currentQuestion.xp} XP
          </div>
        </div>

        <div className="grid gap-3">
          {currentQuestion.type === 'order' ? (
            <div className="space-y-4">
              <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Tap the cards in the correct order</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {orderAnswer.length ? (
                    orderAnswer.map((answerIndex, index) => (
                      <span key={answerIndex} className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                        {index + 1}. {currentQuestion.options[answerIndex]}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">Build your sequence to submit the answer.</p>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {currentQuestion.options.map((option, index) => {
                    const selectedOrder = orderAnswer.includes(index);
                    return (
                      <motion.button
                        key={option}
                        type="button"
                        onClick={() => handleOrderSelect(index)}
                        {...answerCardAnimation}
                        className={`rounded-[20px] border px-4 py-3 text-sm font-semibold text-left transition ${selectedOrder ? 'border-primary bg-primary/10 text-primary' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'}`}
                      >
                        {option}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button className="w-full sm:w-auto" onClick={handleSubmitOrder} disabled={!canSubmitOrder || submitted}>
                  {submitted ? 'Answer submitted' : 'Submit answer'}
                </Button>
                <button type="button" onClick={resetQuestion} className="text-sm font-semibold text-slate-600 hover:text-slate-900">
                  Reset order
                </button>
              </div>
            </div>
          ) : (
            currentQuestion.options.map((option, index) => {
              const isSelected = selected === index;
              const isCorrectAnswer = submitted && index === currentQuestion.answerIndex;
              const isIncorrectSelected = submitted && isSelected && !isCorrect;

              return (
                <motion.button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(index)}
                  {...answerCardAnimation}
                  className={`w-full rounded-[24px] border px-5 py-4 text-left text-sm font-semibold transition duration-200 ${
                    submitted
                      ? isCorrectAnswer
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 shadow-emerald-200/70'
                        : isIncorrectSelected
                        ? 'border-rose-300 bg-rose-50 text-rose-900 shadow-rose-200/70'
                        : 'border-slate-200 bg-white text-slate-700'
                      : isSelected
                      ? 'border-primary bg-primary/10 text-slate-900 shadow-primary/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {option}
                </motion.button>
              );
            })
          )}
        </div>

        {submitted ? (
          <Card className="mt-4 rounded-[28px] border-slate-200 bg-slate-50 p-5 text-slate-700">
            <div className="flex items-start gap-4">
              <div className={`mt-1 flex h-12 w-12 items-center justify-center rounded-3xl ${isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                {isCorrect ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
              </div>
              <div className="space-y-2">
                <p className="text-base font-semibold text-slate-950">{answerFeedback}</p>
                <p className="text-sm leading-6 text-slate-600">{currentQuestion.explanation}</p>
                <div className="mt-3 rounded-[20px] bg-white p-3 text-sm text-slate-700 shadow-sm">
                  <p className="font-semibold">Correct answer</p>
                  {currentQuestion.type === 'order' ? (
                    <div className="mt-2 space-y-2">
                      {currentQuestion.answerOrder.map((answerIndex, idx) => (
                        <p key={answerIndex} className="text-slate-600">{idx + 1}. {currentQuestion.options[answerIndex]}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-slate-600">{currentQuestion.options[currentQuestion.answerIndex]}</p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ) : null}
      </motion.div>

      <div className="flex justify-end">
        <Button
          className="w-full sm:w-auto"
          onClick={handleContinue}
          disabled={!submitted}
        >
          {currentIndex + 1 >= totalQuestions ? 'See results' : 'Next question'}
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default KnowledgeChallenge;
