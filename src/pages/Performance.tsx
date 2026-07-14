import React from 'react';
import { motion } from 'framer-motion';
import { StatCard } from '../components/ui/StatCard';
import { Target, Cpu, Activity, Database, Server } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Performance() {
  const lossData = [
    { epoch: 1, train: 0.8, val: 0.85 },
    { epoch: 2, train: 0.6, val: 0.65 },
    { epoch: 3, train: 0.45, val: 0.5 },
    { epoch: 4, train: 0.35, val: 0.42 },
    { epoch: 5, train: 0.25, val: 0.35 },
    { epoch: 6, train: 0.2, val: 0.3 },
    { epoch: 7, train: 0.15, val: 0.28 },
    { epoch: 8, train: 0.12, val: 0.25 },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-8">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight"
        >
          Model Performance
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 dark:text-slate-400"
        >
          Technical metrics, training loss curves, and system inference benchmarks.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Test Accuracy" value="89.4%" icon={Target} />
        <StatCard title="F1 Score" value="0.88" icon={Activity} />
        <StatCard title="Dataset Size" value="14.5K" icon={Database} />
        <StatCard title="GPU Status" value="Idle" icon={Server} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-panel p-6 min-h-[400px]"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Training & Validation Loss</h3>
            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-semibold">ResNet-50 Backend</span>
          </div>
          
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lossData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTrain" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-white/10" />
                <XAxis dataKey="epoch" stroke="currentColor" className="text-slate-400 text-xs" tickLine={false} axisLine={false} />
                <YAxis stroke="currentColor" className="text-slate-400 text-xs" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="train" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorTrain)" />
                <Area type="monotone" dataKey="val" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Model Information</h3>
          
          <div className="space-y-4">
            {[
              { label: 'Architecture', value: 'CNN + LSTM (Hybrid)' },
              { label: 'Framework', value: 'TensorFlow 2.14.0' },
              { label: 'Parameters', value: '24.5M' },
              { label: 'Input Shape', value: '(1, 128, 128, 1)' },
              { label: 'Classes', value: '8 (Anger, Joy, Sad, etc.)' },
              { label: 'Avg Inference', value: '45ms (CPU)' }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-white/5 last:border-0">
                <span className="text-sm text-slate-500 dark:text-slate-400">{item.label}</span>
                <span className="text-sm font-medium text-slate-900 dark:text-white">{item.value}</span>
              </div>
            ))}
          </div>
          
          <button className="mt-8 w-full flex items-center justify-center space-x-2 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 rounded-xl transition-colors font-medium text-sm">
            <Cpu className="w-4 h-4" />
            <span>Retrain Model</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
