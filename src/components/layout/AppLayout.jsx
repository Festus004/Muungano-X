import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-dark-text">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <motion.main
          className="flex-1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Outlet />
        </motion.main>
        {/* Hide bottom placeholder on splash, onboarding and auth screens */}
        {(() => {
          const hideOn = ['/', '/onboarding', '/login', '/register', '/forgot-password'];
          const { pathname } = useLocation();
          return hideOn.includes(pathname) ? null : (
            <footer className="mt-8 rounded-[20px] border border-slate-200 bg-white/80 p-4 shadow-soft backdrop-blur-lg">
              <div className="text-center text-sm font-medium text-slate-600">Bottom navigation placeholder</div>
            </footer>
          );
        })()}
      </div>
    </div>
  );
}

export default AppLayout;
