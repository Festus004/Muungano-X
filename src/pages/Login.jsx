import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Lock, Sparkles } from 'lucide-react';
import logoUrl from '../assets/logo/handshake.svg';
import nyerereImg from '../assets/illustrations/union-historical.jpg';

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate('/select-interests');
  };

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-slate-100 px-4 py-8 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="mx-auto w-full max-w-[430px] flex flex-col gap-6">
        
        {/* MOBILE APP FRAME CONTAINER */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 rounded-[32px] bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden text-center relative"
        >
          
          {/* HEADER SECTION WITH NYERERE BACKGROUND ART */}
          <div className="relative h-48 flex flex-col items-center justify-center text-center p-6 text-white overflow-hidden rounded-b-[32px] shadow-md">
            {/* Background Image Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{ backgroundImage: `url(${nyerereImg})` }}
            />
            {/* Dark Gradient Overlay to make text and logo stand out */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-slate-900/70 to-indigo-950/90" />

            {/* Logo inside the background */}
            <div className="relative z-10 w-14 h-14 bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/20 mb-2 flex items-center justify-center shadow-lg animate-pulse">
              <img src={logoUrl} alt="Muungano X Logo" className="w-full h-full object-contain filter invert brightness-200" />
            </div>
            
            <h1 className="relative z-10 text-lg font-black tracking-tight drop-shadow-md">Welcome Back 👋</h1>
            <p className="relative z-10 text-[11px] text-emerald-300 font-bold tracking-wide uppercase drop-shadow-sm">Muungano X learning journey</p>
          </div>

          {/* PREMIUM ACCESS MOTIVATION BOX */}
          <div className="mx-5 mt-5 p-3.5 bg-gradient-to-r from-amber-500/5 to-emerald-500/5 rounded-2xl border border-slate-100 text-left space-y-2">
            <span className="text-[8px] font-black text-amber-600 uppercase tracking-widest block">Premium Access Welcome back</span>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-0.5">
                <h4 className="text-[10px] font-black text-slate-700 flex items-center gap-1">🚀 Fast access</h4>
                <p className="text-[9px] font-medium text-slate-400 leading-tight">Rudi kwenye hadithi na misheni za mkoa wako papo hapo..</p>
              </div>
              <div className="space-y-0.5">
                <h4 className="text-[10px] font-black text-slate-700 flex items-center gap-1">🎯 Curated content</h4>
                <p className="text-[9px] font-medium text-slate-400 leading-tight">Tazama video, jifunze na ufanye quiz au chemsha bongo zilizoandaliwa kwa ajili yako..</p>
              </div>
            </div>
          </div>

          {/* LOGIN FORM AREA */}
          <form onSubmit={handleSubmit} className="p-5 space-y-4 text-left">
            
            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-450 block px-0.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input 
                  type="email" 
                  required
                  placeholder="name@domain.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-450 block px-0.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 px-1.5 py-1 text-[9px] font-black uppercase tracking-wider bg-slate-200/60 rounded-md transition"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex justify-between items-center text-[11px] font-bold pt-1">
              <label className="flex items-center gap-1.5 cursor-pointer text-slate-500 select-none">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-0 accent-emerald-600 h-3.5 w-3.5 border-slate-300" 
                />
                <span>Remember Me</span>
              </label>
              <button type="button" className="text-emerald-600 hover:underline">Forgot Password?</button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition shadow-md active:scale-95 flex items-center justify-center gap-2 mt-4"
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* DIVIDER */}
          <div className="flex items-center my-2 px-5">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="px-3 text-[9px] font-black uppercase tracking-widest text-slate-400">Or continue with</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          {/* GOOGLE SIGN IN */}
          <div className="px-5">
            <button 
              type="button"
              onClick={() => navigate('/select-interests')}
              className="w-full py-3 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-700 hover:bg-slate-50 transition flex items-center justify-center gap-2.5 shadow-sm active:scale-95"
            >
              <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.227C18.26 1.127 15.483 0 12.24 0 5.58 0 0 5.37 0 12s5.58 12 12.24 12c6.96 0 11.57-4.854 11.57-11.77 0-.795-.085-1.4-.195-1.945H12.24z"/>
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>

          {/* TANZANIAN INSPIRATION PANEL */}
          <div className="mx-5 mt-5 p-3 bg-slate-900 text-white rounded-xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-amber-500/10 to-transparent"></div>
            <div className="flex items-center gap-1.5 text-amber-400">
              <Sparkles className="h-3 w-3 fill-amber-400" />
              <h5 className="text-[10px] font-black uppercase tracking-wider">Tanzanian inspiration</h5>
            </div>
            <p className="text-[9px] text-slate-300 font-medium leading-relaxed mt-0.5">
              App iliyojengwa kwa misingi ya mila, desturi,jamii, na kujifunza kwa vitendo kuhusu muungano.
            </p>
          </div>

          {/* BOTTOM REDIRECT TO REGISTER */}
          <div className="text-center my-5 text-xs font-bold text-slate-500">
            <span>New here? </span>
            <button type="button" onClick={() => navigate('/register')} className="text-emerald-600 hover:underline font-black">
              Create Account
            </button>
          </div>

        </motion.section>
      </div>
    </div>
  );
}

export default Login;