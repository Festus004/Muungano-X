import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logoUrl from '../assets/logo/handshake.svg';
import illRecover from '../assets/illustrations/onboard-2.svg';
import { useState } from 'react';

function SuccessMessage() {
  return (
    <div className="rounded-2xl bg-green-50 border border-green-100 p-4 text-center">
      <h3 className="text-sm font-semibold text-green-800">Recovery email sent</h3>
      <p className="mt-2 text-xs text-green-700">Check your inbox for the password reset link.</p>
    </div>
  );
}

function ForgotPassword() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center bg-background px-4 py-8 sm:px-6">
      <div className="mobile-frame">
        <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full rounded-[32px] p-8 glass-card sm:p-10"
      >
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <img src={logoUrl} alt="MUUNGANO X" className="h-36 sm:h-44 logo-float w-auto" />
          <h1 className="mt-2 text-2xl font-semibold text-dark-text sm:text-3xl">Forgot your password?</h1>
          <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">We'll help you get back into your journey.</p>
        </div>

        <div className="mb-4 flex items-center justify-center">
          <img src={illRecover} alt="recovery" className="h-32 w-auto illustration-float" />
        </div>

        {sent ? (
          <SuccessMessage />
        ) : (
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Email</span>
              <div className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 input-field">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-base text-dark-text outline-none placeholder:text-slate-400"
                />
              </div>
            </label>

            <button
              type="submit"
              className="btn btn-primary"
            >
              Send Recovery Link
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-slate-600">
          <Link to="/login" className="font-semibold text-primary hover:text-sky-700">
            Back to Login
          </Link>
        </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ForgotPassword;
