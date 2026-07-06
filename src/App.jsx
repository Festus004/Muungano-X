import React, { Suspense } from 'react'; 
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout.jsx';
import { routes } from './config/routes.jsx';

// SULUHISHO LA KITAALAMU: Tuna-import SelectInterests hapa kwa ajili ya usalama wa root routes
import SelectInterests from './pages/SelectInterests.jsx';

function App() {
  const navigate = useNavigate();

  // Function ya kuelekeza mtumiaji kurasa tofauti ndani ya Muungano X
  const handleNavigation = (path) => {
    const targetPath = path.startsWith('/') ? path : `/${path}`;
    navigate(targetPath);
  };

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-600 font-medium bg-slate-50">Loading...</div>}>
      <Routes>
        
        {/* UKURASA MPYA: Select Interests unakaa hapa juu ya AppLayout ili usilazimishwe kuwa na layout ya kawaida */}
        <Route path="/select-interests" element={<SelectInterests />} />

        {/* Kurasa zinazotumia Layout ya kawaida ya App zinaload hapa */}
        <Route element={<AppLayout />}>
          {routes.map(({ path, element }) => {
            // SULUHISHO: Badala ya cloneElement, tunapitisha onNavigate kupitia React Context au kama kawaida 
            // Lakini kwa usalama wa lazy components, tunai-render component jinsi ilivyo bila kuivuruga
            return (
              <Route 
                key={path} 
                path={path} 
                element={element} // Hapa tunaiacha React Router itatue lazy yenyewe bila kuivunja
              />
            );
          })}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;