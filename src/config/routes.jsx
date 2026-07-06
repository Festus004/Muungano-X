import { lazy } from 'react';

const Splash = lazy(() => import('../pages/Splash.jsx'));
const Onboarding = lazy(() => import('../pages/Onboarding.jsx'));
const Login = lazy(() => import('../pages/Login.jsx'));
const Register = lazy(() => import('../pages/Register.jsx'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword.jsx'));
const Home = lazy(() => import('../pages/Home.jsx'));
const Mission = lazy(() => import('../pages/Mission.jsx'));
const Shorts = lazy(() => import('../pages/Shorts.jsx')); // Tumeongeza hii kuzuia error ya "Shorts is not defined"
const Quiz = lazy(() => import('../pages/Quiz.jsx'));
const Assistant = lazy(() => import('../pages/Assistant.jsx'));
const Leaderboard = lazy(() => import('../pages/Leaderboard.jsx'));
const Profile = lazy(() => import('../pages/Profile.jsx'));

export const routes = [
  { path: '/', element: <Splash /> },
  { path: '/onboarding', element: <Onboarding /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/forgot-password', element: <ForgotPassword /> },
  { path: '/home', element: <Home /> },
  { path: '/mission', element: <Mission /> },
  {
    path: '/shorts',
    element: <Shorts />
  },
  { path: '/quiz', element: <Quiz /> },
  { path: '/assistant', element: <Assistant /> },
  { path: '/leaderboard', element: <Leaderboard /> },
  { path: '/profile', element: <Profile /> },
];