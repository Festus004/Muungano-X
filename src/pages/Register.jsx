import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User } from 'lucide-react';
import logoUrl from '../assets/logo/handshake.svg';

function Register() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');

  const getPasswordStrength = () => {
    if (password.length >= 10 && /[A-Z]/.test(password) && /\d/.test(password)) {
      return { label: 'Strong', color: 'bg-success' };
    }
    if (password.length >= 7) {
      return { label: 'Medium', color: 'bg-accent' };
    }
    return { label: 'Weak', color: 'bg-red-500' };
  };

  const strength = getPasswordStrength();

  const handleSubmit = (event) => {
    event.preventDefault();
    
    // 1. Notify the user of successful registration
    alert('Account successfully registered! Please log in to continue.');
    
    // 2. Redirect to Login page instead of directly to Home
    navigate('/login');
  };

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[430px] flex flex-col gap-6">
        <div className="mobile-frame">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 rounded-[32px] p-8 glass-card sm:p-10"
          >
            <div className="mb-6 flex flex-col items-center gap-4 text-center">
              <img src={logoUrl} alt="MUUNGANO X" className="h-36 sm:h-44 logo-float w-auto" />
              <h1 className="mt-2 text-3xl font-semibold text-dark-text sm:text-4xl">Create your account</h1>
              <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">Join thousands of young people learning about the Union.</p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Full Name</span>
                <div className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 input-field">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full bg-transparent text-base text-dark-text outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Email</span>
                <div className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full bg-transparent text-base text-dark-text outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Password</span>
                <div className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 input-field">
                  <div className="flex items-center gap-3">
                    <Lock className="h-5 w-5 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Create a password"
                      className="w-full bg-transparent text-base text-dark-text outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Confirm Password</span>
                <div className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 input-field">
                  <div className="flex items-center gap-3">
                    <Lock className="h-5 w-5 text-slate-400" />
                    <input
                      type="password"
                      required
                      placeholder="Confirm your password"
                      className="w-full bg-transparent text-base text-dark-text outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </label>

              <div className="rounded-3xl bg-slate-100 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-800">Password strength</span>
                  <span className="text-sm font-semibold text-slate-700">{strength.label}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-200">
                  <div className={`h-full rounded-full ${strength.color} transition-all`} style={{ width: strength.label === 'Strong' ? '100%' : strength.label === 'Medium' ? '60%' : '30%' }} />
                </div>
              </div>

              <label className="inline-flex items-center gap-3 text-sm text-slate-600">
                <input
                  type="checkbox"
                  required
                  className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                />
                I agree to the Terms
              </label>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Create Account
              </button>

              <button
                type="button"
                className="btn btn-secondary inline-flex items-center gap-3"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Sign up with Google
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-primary hover:text-sky-700">
                Login.
              </Link>
            </div>
          </motion.section>

          <motion.section
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#e3f2fd] via-[#e0f7fa] to-[#fff8e1] p-6 shadow-soft sm:p-10 mt-4"
          >
            <div className="absolute -right-6 top-8 h-32 w-32 rounded-full bg-white/30 blur-3xl" />
            <div className="absolute left-8 top-24 h-24 w-24 rounded-full bg-white/25 blur-3xl" />
            <div className="h-full rounded-[32px] border border-white/50 bg-white/60 p-6 backdrop-blur-xl sm:p-8">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                Start with a strong foundation
              </div>
              <div className="grid gap-4">
                <div className="rounded-[28px] bg-white p-5 shadow-soft">
                  <p className="text-sm font-semibold text-slate-900">Personalized learning</p>
                  <p className="mt-3 text-sm text-slate-600">
                    Build your learning path and unlock new experiences.
                  </p>
                </div>
                <div className="rounded-[28px] bg-white p-5 shadow-soft">
                  <p className="text-sm font-semibold text-slate-900">Trusted community</p>
                  <p className="mt-3 text-sm text-slate-600">
                    Connect with Tanzanian stories, culture, and challenges.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

export default Register;