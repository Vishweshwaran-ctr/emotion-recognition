import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Brain, Activity, Target, Zap, Upload, Mic, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatCard } from '../components/ui/StatCard';
import { LoadingSkeletonCard } from '../components/ui/LoadingSkeleton';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { toast } from 'sonner';

interface DashboardStats {
  total_predictions: number;
  average_confidence: number;
  accuracy_estimate: number;
}

interface PredictionRecord {
  id: number;
  filename: string;
  emotion: string;
  confidence: number;
  duration: number;
  timestamp: string;
}

const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4'];

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [history, setHistory] = useState<PredictionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulate network delay to show skeletons
        await new Promise(r => setTimeout(r, 600)); 
        
        const [statsRes, historyRes] = await Promise.all([
          fetch('http://localhost:8000/api/v1/dashboard/stats').catch(() => null),
          fetch('http://localhost:8000/api/v1/history?limit=5').catch(() => null)
        ]);

        if (!statsRes || !historyRes) {
          throw new Error('Backend server is unreachable');
        }

        if (!statsRes.ok || !historyRes.ok) {
          throw new Error('Failed to fetch dashboard data');
        }

        const statsData = await statsRes.json();
        const historyData = await historyRes.json();

        if (statsData.status === 'success') {
          setStats(statsData.data);
        }
        
        if (historyData.status === 'success') {
          setHistory(historyData.data);
        }
      } catch (err: any) {
        console.error('Dashboard fetch error:', err);
        setError(err.message || 'Could not load dashboard data.');
        toast.error('Failed to load dashboard data. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + date.toLocaleDateString();
  };

  const emotionDistribution = useMemo(() => {
    if (!history.length) return [];
    const counts = history.reduce((acc, curr) => {
      acc[curr.emotion] = (acc[curr.emotion] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [history]);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight"
          >
            Dashboard Overview
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 dark:text-slate-400"
          >
            Monitor AI model performance and recent speech emotion predictions.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex space-x-3 mt-4 md:mt-0"
        >
          <Link to="/predict" className="flex items-center space-x-2 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 px-4 py-2 rounded-xl text-slate-700 dark:text-white transition-all shadow-sm">
            <Upload size={18} />
            <span className="font-medium text-sm">Upload</span>
          </Link>
          <Link to="/predict" className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-4 py-2 rounded-xl text-white shadow-md shadow-blue-500/20 transition-all">
            <Mic size={18} />
            <span className="font-medium text-sm">Record</span>
          </Link>
        </motion.div>
      </div>

      {error && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="w-full p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl flex items-start space-x-3 text-red-600 dark:text-red-400">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}. Please ensure the Python FastAPI backend is running.</p>
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          <>
            <LoadingSkeletonCard />
            <LoadingSkeletonCard />
            <LoadingSkeletonCard />
            <LoadingSkeletonCard />
          </>
        ) : (
          <>
            <StatCard 
              title="Total Predictions" 
              value={stats?.total_predictions.toLocaleString() || '0'} 
              icon={Brain}
              trend={{ value: 12, isPositive: true }}
            />
            <StatCard 
              title="Model Accuracy" 
              value={`${((stats?.accuracy_estimate || 0.85) * 100).toFixed(1)}%`} 
              icon={Target}
              trend={{ value: 2.4, isPositive: true }}
            />
            <StatCard 
              title="Avg. Confidence" 
              value={`${((stats?.average_confidence || 0.92) * 100).toFixed(1)}%`} 
              icon={Activity} 
            />
            <StatCard 
              title="Processing Time" 
              value="45ms" 
              icon={Zap} 
            />
          </>
        )}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass-panel p-6 min-h-[400px] flex flex-col"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Emotion Distribution</h3>
          
          <div className="flex-1 min-h-[300px]">
            {loading ? (
               <div className="w-full h-full flex items-center justify-center">
                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
               </div>
            ) : emotionDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={emotionDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {emotionDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <Brain className="h-12 w-12 mb-4 opacity-50" />
                <p>No prediction data available yet.</p>
              </div>
            )}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-6 min-h-[400px]"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
          
          {loading ? (
             <div className="space-y-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="flex items-center space-x-3 p-3">
                     <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse"></div>
                     <div className="space-y-2 flex-1">
                        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4 animate-pulse"></div>
                        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2 animate-pulse"></div>
                     </div>
                  </div>
                ))}
             </div>
          ) : history.length === 0 ? (
            <div className="flex items-center justify-center h-[300px] text-slate-500 text-sm">No predictions yet.</div>
          ) : (
            <div className="space-y-3">
               {history.map((record, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    key={record.id} 
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center border border-blue-100 dark:border-blue-500/20 group-hover:scale-110 transition-transform">
                        <Mic size={16} className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="max-w-[120px] overflow-hidden">
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate" title={record.filename}>{record.filename}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">{formatDate(record.timestamp)}</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-md text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 shrink-0">
                      {record.emotion} ({(record.confidence * 100).toFixed(0)}%)
                    </span>
                  </motion.div>
               ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
