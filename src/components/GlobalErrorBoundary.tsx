import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface FallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export function GlobalErrorBoundaryFallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div className="min-h-[400px] flex items-center justify-center p-8">
      <div className="glass-panel p-8 max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Something went wrong</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            The application encountered an unexpected error.
          </p>
          
          <div className="bg-slate-100 dark:bg-black/40 p-4 rounded-xl text-left overflow-hidden">
            <p className="text-xs font-mono text-red-500 dark:text-red-400 break-all">
              {error.message}
            </p>
          </div>
        </div>

        <button
          onClick={resetErrorBoundary}
          className="flex items-center justify-center space-x-2 w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 rounded-xl transition-colors font-medium shadow-sm"
        >
          <RefreshCcw className="w-4 h-4" />
          <span>Try again</span>
        </button>
      </div>
    </div>
  );
}
