import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import logoUrl from '../assets/logo/handshake.svg';

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/onboarding');
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative flex min-h-[calc(100vh-3rem)] items-center justify-center overflow-hidden bg-gradient-to-br from-primary to-secondary px-4 py-6 text-white sm:min-h-screen">
      <div className="absolute inset-0 overflow-hidden">
        <motion.span
          className="absolute left-1/4 top-16 h-24 w-24 rounded-full bg-white/10 blur-3xl"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute right-10 top-24 h-16 w-16 rounded-full bg-white/15 blur-3xl"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute left-10 bottom-20 h-20 w-20 rounded-full bg-white/10 blur-3xl"
          animate={{ x: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="mobile-frame relative z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: [1, 1.05, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.75 }}
          className="mb-6 flex items-center justify-center"
        >
          <img src={logoUrl} alt="MUUNGANO X" className="h-36 sm:h-44 logo-float" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl"
        >
          MUUNGANO X
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-4 text-center text-base font-semibold text-white/90 sm:text-lg"
        >
          Don't Learn It. Live It.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-2 max-w-md text-center text-sm text-white/80 sm:text-base"
        >
          Discover the story. Build the future.
        </motion.p>
      </motion.div>
    </div>
  );
}

export default Splash;
