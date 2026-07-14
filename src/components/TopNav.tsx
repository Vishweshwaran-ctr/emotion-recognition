import React, { useState } from 'react';
import { Search, Bell, Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const TopNav = () => {
  const { theme, setTheme, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast.success(`Searched for "${searchQuery}"`);
      // Simulating a navigation or deep search action
      setTimeout(() => {
        toast('Command Palette coming soon!', { icon: '🚀' });
        setSearchQuery('');
      }, 500);
    }
  };

  return (
    <header className="glass-panel mx-0 mt-0 mb-6 p-4 flex justify-between items-center z-40 sticky top-4 rounded-2xl">
      <div className="flex-1 max-w-xl relative group">
        <form onSubmit={handleSearch}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 text-sm border border-slate-200 dark:border-white/10 rounded-xl leading-5 bg-white/50 dark:bg-black/20 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 shadow-sm"
            placeholder="Search reports, predictions, or settings... (Cmd+K)"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {searchQuery ? (
              <button type="submit" className="text-xs font-semibold bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/30 border border-blue-200 dark:border-blue-500/30 rounded px-2 py-0.5 transition-colors cursor-pointer">
                Enter ↵
              </button>
            ) : (
              <span className="text-xs font-semibold text-slate-400 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5">⌘K</span>
            )}
          </div>
        </form>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4 ml-4">
        
        {/* Theme Toggle */}
        <div className="flex bg-slate-100 dark:bg-black/30 p-1 rounded-lg border border-slate-200 dark:border-white/5">
          <button
            onClick={() => setTheme('light')}
            className={`p-1.5 rounded-md transition-all ${
              theme === 'light' ? 'bg-white text-blue-500 shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
            title="Light Mode"
          >
            <Sun size={16} />
          </button>
          <button
            onClick={() => setTheme('system')}
            className={`p-1.5 rounded-md transition-all ${
              theme === 'system' ? (isDark ? 'bg-slate-800 text-blue-400 shadow-sm' : 'bg-white text-blue-500 shadow-sm') : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
            title="System Preference"
          >
            <Laptop size={16} />
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`p-1.5 rounded-md transition-all ${
              theme === 'dark' ? 'bg-slate-800 text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
            title="Dark Mode"
          >
            <Moon size={16} />
          </button>
        </div>

        <button className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-blue-500 ring-2 ring-white dark:ring-[#0B1120]"></span>
        </button>
        
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2" />

        <div className="flex items-center space-x-3 cursor-pointer group rounded-full hover:bg-slate-100 dark:hover:bg-white/5 p-1 pr-3 transition-colors">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 p-[2px]">
            <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="User Avatar" className="h-full w-full rounded-full border border-white dark:border-[#0B1120]" />
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">Admin User</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] text-slate-500 uppercase font-medium">Online</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
