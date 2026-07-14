import React from 'react';
import { motion } from 'framer-motion';
import { EmptyState } from '../components/ui/EmptyState';
import { FileText } from 'lucide-react';

export default function Reports() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight"
        >
          Reports & Analytics
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 dark:text-slate-400"
        >
          Generate comprehensive PDF reports of your model's usage and emotional trends.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Weekly Summary', desc: 'Auto-generated every Monday at 9AM', color: 'bg-blue-500' },
          { title: 'Monthly Insights', desc: 'Detailed view of long-term trends', color: 'bg-purple-500' },
          { title: 'Custom Range', desc: 'Select specific dates for a custom report', color: 'bg-emerald-500' }
        ].map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="glass-panel p-6 cursor-pointer hover:border-slate-300 dark:hover:border-white/20 transition-all group"
          >
            <div className={`w-10 h-10 ${card.color} rounded-lg mb-4 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
              <FileText className="text-white w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">{card.title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <EmptyState 
          icon={FileText}
          title="No reports generated yet"
          description="Select a report type above to generate your first emotion analysis report."
          action={
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-sm text-sm">
              Generate Weekly Report
            </button>
          }
        />
      </motion.div>
    </div>
  );
}
