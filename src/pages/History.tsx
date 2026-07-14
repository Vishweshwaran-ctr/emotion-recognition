import React from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '../components/ui/DataTable';
import { Download, Trash2, Search } from 'lucide-react';

export default function History() {
  const mockData = [
    { id: '1', filename: 'audio_test_1.wav', emotion: 'Happy', confidence: 0.94, duration: '4.2s', timestamp: '2026-07-02 10:45 AM' },
    { id: '2', filename: 'user_voice_002.mp3', emotion: 'Sad', confidence: 0.81, duration: '2.1s', timestamp: '2026-07-02 09:12 AM' },
    { id: '3', filename: 'meeting_clip.wav', emotion: 'Angry', confidence: 0.89, duration: '12.5s', timestamp: '2026-07-01 04:30 PM' },
    { id: '4', filename: 'voicemail.mp3', emotion: 'Neutral', confidence: 0.76, duration: '8.0s', timestamp: '2026-07-01 02:15 PM' },
  ];

  const columns = [
    { key: 'filename', header: 'File Name' },
    { 
      key: 'emotion', 
      header: 'Emotion',
      render: (val: string) => (
        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400">
          {val}
        </span>
      )
    },
    { 
      key: 'confidence', 
      header: 'Confidence',
      render: (val: number) => <span className="font-medium text-slate-700 dark:text-slate-300">{(val * 100).toFixed(1)}%</span>
    },
    { key: 'duration', header: 'Duration' },
    { key: 'timestamp', header: 'Date & Time' },
    {
      key: 'actions',
      header: '',
      render: () => (
        <div className="flex space-x-3 items-center justify-end">
          <button className="text-slate-400 hover:text-blue-500 transition-colors"><Download size={16} /></button>
          <button className="text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight"
          >
            Prediction History
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 dark:text-slate-400"
          >
            Review and export past emotion detection results.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex space-x-3 w-full md:w-auto"
        >
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search files..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 dark:border-white/10 rounded-xl bg-white/50 dark:bg-black/20 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <button className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm shrink-0">
            <Download size={16} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <DataTable columns={columns} data={mockData} />
      </motion.div>
    </div>
  );
}
