import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const regions = ['Arusha', 'Dar es Salaam', 'Dodoma', 'Mbeya', 'Mwanza', 'Morogoro', 'Zanzibar'];
const ageGroups = ['15–18', '19–24', '25–30', '30+'];
const interests = ['History', 'Culture', 'Tourism', 'Innovation', 'Leadership', 'Environment', 'Sports', 'Technology'];

function WelcomeSetup() {
  const [step, setStep] = useState(1);
  const [region, setRegion] = useState('Dar es Salaam');
  const [ageGroup, setAgeGroup] = useState('19–24');
  const [selectedInterests, setSelectedInterests] = useState(['Culture']);
  const navigate = useNavigate();

  const progress = useMemo(() => (step / 3) * 100, [step]);

  const toggleInterest = (interest) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  const handleContinue = () => {
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    navigate('/home');
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-[#f5f7fa] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-8 rounded-[32px] bg-white/90 p-6 shadow-soft backdrop-blur-xl sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-secondary">STEP {step}</p>
              <h1 className="mt-3 text-3xl font-semibold text-dark-text sm:text-4xl">Karibu MUUNGANO X 👋</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Let's personalize your learning journey.
              </p>
            </div>
            <div className="h-3 w-32 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="rounded-[32px] bg-white/90 p-6 shadow-soft backdrop-blur-xl sm:p-8"
        >
          {step === 1 && (
            <section className="space-y-6">
              <div className="rounded-[28px] bg-gradient-to-br from-primary/10 to-secondary/10 p-6">
                <h2 className="text-2xl font-semibold text-dark-text">Select Region</h2>
                <p className="mt-2 text-sm text-slate-600">Choose the region that best represents your location.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {regions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRegion(item)}
                    className={`rounded-[24px] border px-5 py-5 text-left transition ${region === item ? 'border-primary bg-primary/10 text-dark-text shadow-soft' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/70 hover:bg-white'}`}
                  >
                    <p className="text-lg font-semibold">{item}</p>
                    <p className="mt-2 text-sm text-slate-500">Tanzania region</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="space-y-6">
              <div className="rounded-[28px] bg-gradient-to-br from-secondary/10 to-accent/10 p-6">
                <h2 className="text-2xl font-semibold text-dark-text">Age Group</h2>
                <p className="mt-2 text-sm text-slate-600">Select the category that fits your stage.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {ageGroups.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAgeGroup(item)}
                    className={`rounded-[24px] border px-5 py-5 text-left transition ${ageGroup === item ? 'border-primary bg-primary/10 text-dark-text shadow-soft' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/70 hover:bg-white'}`}
                  >
                    <p className="text-lg font-semibold">{item}</p>
                    <p className="mt-2 text-sm text-slate-500">Growth path selection</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="space-y-6">
              <div className="rounded-[28px] bg-gradient-to-br from-accent/10 to-success/10 p-6">
                <h2 className="text-2xl font-semibold text-dark-text">Choose your interests</h2>
                <p className="mt-2 text-sm text-slate-600">Pick topics that inspire your path.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {interests.map((item) => {
                  const isSelected = selectedInterests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleInterest(item)}
                      className={`rounded-[24px] border p-5 text-left transition ${isSelected ? 'border-primary bg-primary/10 text-dark-text shadow-soft' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/70 hover:bg-white'}`}
                    >
                      <p className="text-lg font-semibold">{item}</p>
                      <p className="mt-2 text-sm text-slate-500">{isSelected ? 'Selected' : 'Tap to choose'}</p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-w-[140px] items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 py-4 text-base font-semibold text-slate-700 shadow-soft transition hover:bg-slate-100 active:scale-[0.98]"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleContinue}
              className="inline-flex min-w-[220px] items-center justify-center rounded-3xl bg-primary px-5 py-4 text-base font-semibold text-white shadow-soft transition hover:bg-sky-600 active:scale-[0.98]"
            >
              Continue Your Journey
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default WelcomeSetup;
