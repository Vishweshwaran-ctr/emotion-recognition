import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from 'react-error-boundary';
import { Toaster } from 'sonner';
import { GlobalErrorBoundaryFallback } from './components/GlobalErrorBoundary';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import { Loader2 } from 'lucide-react';

// Lazy loaded pages for performance
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Prediction = lazy(() => import('./pages/Prediction'));
const History = lazy(() => import('./pages/History'));
const Reports = lazy(() => import('./pages/Reports'));
const Performance = lazy(() => import('./pages/Performance'));
const Settings = lazy(() => import('./pages/Settings'));
const Help = lazy(() => import('./pages/Help'));

const PageLoader = () => (
  <div className="flex-1 flex items-center justify-center min-h-[400px]">
    <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
  </div>
);

const App = () => {
  return (
    <ThemeProvider>
      <Toaster position="top-right" richColors theme="system" closeButton />
      <Router>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-0 md:ml-[280px] p-4 md:p-8 flex flex-col transition-all duration-300">
            <TopNav />
            <div className="flex-1 mt-6">
              <ErrorBoundary FallbackComponent={GlobalErrorBoundaryFallback}>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/predict" element={<Prediction />} />
                    <Route path="/history" element={<History />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/performance" element={<Performance />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/help" element={<Help />} />
                    <Route path="*" element={<div className="p-8 text-slate-400">Page not found...</div>} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </div>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
