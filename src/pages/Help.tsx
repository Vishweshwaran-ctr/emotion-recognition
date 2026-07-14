import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, MessageSquare, ExternalLink } from 'lucide-react';

export default function Help() {
  const faqs = [
    { q: 'How does the emotion detection work?', a: 'We use a hybrid CNN-LSTM deep learning model to extract MFCC features and Mel Spectrograms from the audio wave, which are then classified into 8 core emotional states.' },
    { q: 'What audio formats are supported?', a: 'Currently, the system fully supports WAV and MP3 formats up to 10MB in size. 16kHz sample rate is recommended.' },
    { q: 'Is my voice data saved?', a: 'By default, audio files are processed in-memory and immediately discarded. You can change this behavior in the Settings page.' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="mb-8">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight"
        >
          Help & Documentation
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 dark:text-slate-400"
        >
          Find answers, read the API documentation, or get support.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 cursor-pointer hover:border-slate-300 dark:hover:border-white/20 transition-all group"
        >
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BookOpen className="text-blue-500" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">User Guide</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Learn how to upload audio, read reports, and interpret confidence scores.</p>
          <span className="text-sm font-medium text-blue-600 dark:text-blue-400 flex items-center">Read Guide <ExternalLink size={14} className="ml-1" /></span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6 cursor-pointer hover:border-slate-300 dark:hover:border-white/20 transition-all group"
        >
          <div className="w-12 h-12 bg-purple-50 dark:bg-purple-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Code className="text-purple-500" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">API Documentation</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Integrate the Emotion Recognition model directly into your own applications.</p>
          <span className="text-sm font-medium text-purple-600 dark:text-purple-400 flex items-center">View Docs <ExternalLink size={14} className="ml-1" /></span>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-panel p-8"
      >
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center">
          <MessageSquare className="mr-3 text-slate-400" /> Frequently Asked Questions
        </h2>
        
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-slate-100 dark:border-white/5 pb-4 last:border-0 last:pb-0">
              <h4 className="font-medium text-slate-900 dark:text-white mb-2">{faq.q}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
