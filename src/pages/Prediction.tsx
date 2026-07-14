import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Mic, Activity, CheckCircle2, AlertCircle, FileAudio, Download, Square, Play } from 'lucide-react';
import { toast } from 'sonner';

export default function Prediction() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | Blob | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith('audio/')) {
        setFile(droppedFile);
        toast.success(`Selected ${droppedFile.name}`);
      } else {
        toast.error('Please upload an audio file (WAV, MP3).');
      }
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        // Create a fake File object from the blob for UI consistency
        const audioFile = new File([audioBlob], `recording_${new Date().getTime()}.wav`, { type: 'audio/wav' });
        setFile(audioFile);
        
        // Stop all tracks to release mic
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingDuration(0);
      
      timerRef.current = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);

    } catch (err) {
      console.error("Error accessing microphone:", err);
      toast.error('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handlePredict = async () => {
    if (!file) return;
    setIsPredicting(true);
    
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('http://localhost:8000/api/v1/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Failed to analyze audio');
      }

      const data = await response.json();
      
      if (data.status === 'success') {
        setResult({
          emotion: data.data.emotion,
          confidence: data.data.confidence,
          inferenceTime: data.data.duration ? `${(data.data.duration * 1000).toFixed(0)}ms` : '< 100ms',
          features: 'MFCC, Mel Spectrogram',
        });
        toast.success('Prediction complete!');
      } else {
        throw new Error('Unexpected response format');
      }
    } catch (error: any) {
      console.error('Prediction error:', error);
      toast.error(error.message || 'Prediction failed. Please try again.');
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Emotion Detection</h1>
        <p className="text-slate-500 dark:text-slate-400">Upload an audio file or record from your microphone to analyze speech emotions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden"
        >
          <div 
            className={`absolute inset-4 border-2 border-dashed rounded-2xl transition-colors duration-300 ${isDragging ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-500/10' : 'border-slate-300 dark:border-white/20'}`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
          />
          
          <div className="relative z-10 flex flex-col items-center text-center space-y-4 w-full">
            {isRecording ? (
               <div className="flex flex-col items-center justify-center w-full">
                 <div className="w-24 h-24 relative flex items-center justify-center mb-6">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-20 animate-ping"></span>
                    <div className="relative w-16 h-16 bg-red-50 dark:bg-red-500/20 rounded-full flex items-center justify-center border-2 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                      <Mic className="w-8 h-8 text-red-500 animate-pulse" />
                    </div>
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-mono tracking-wider">{formatDuration(recordingDuration)}</h3>
                 <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Recording Audio...
                 </p>
                 <button 
                    onClick={stopRecording}
                    className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 px-8 py-3 rounded-xl font-medium transition-colors shadow-lg"
                 >
                    <Square className="w-4 h-4 fill-current" />
                    <span>Stop Recording</span>
                 </button>
               </div>
            ) : !file ? (
              <>
                <div className="w-20 h-20 bg-blue-50 dark:bg-blue-500/10 rounded-full flex items-center justify-center mb-2">
                  <UploadCloud className="w-10 h-10 text-blue-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Drag & drop audio here</h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Supports WAV, MP3 up to 10MB</p>
                </div>
                <div className="flex items-center space-x-4 mt-6">
                  <label className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 px-6 py-2.5 rounded-xl font-medium cursor-pointer transition-colors shadow-sm">
                    Browse Files
                    <input type="file" className="hidden" accept="audio/*" onChange={handleFileChange} />
                  </label>
                  <button 
                    onClick={startRecording}
                    className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-700 dark:text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Record</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-500/10 rounded-full flex items-center justify-center mb-2">
                  <FileAudio className="w-10 h-10 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white truncate max-w-[250px]">
                    {file instanceof File ? file.name : 'recorded_audio.wav'}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for analysis
                  </p>
                </div>
                <div className="flex items-center space-x-4 mt-6">
                  <button 
                    onClick={handlePredict}
                    disabled={isPredicting}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isPredicting ? (
                      <>
                        <Activity className="w-5 h-5 animate-pulse" />
                        <span>Analyzing...</span>
                      </>
                    ) : (
                      <>
                        <Activity className="w-5 h-5" />
                        <span>Predict Emotion</span>
                      </>
                    )}
                  </button>
                  <button 
                    onClick={() => { setFile(null); setResult(null); }}
                    disabled={isPredicting}
                    className="text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition-colors text-sm font-medium disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-8 flex flex-col min-h-[400px]"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Analysis Results</h3>
          
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                </div>
                <p className="text-slate-500 dark:text-slate-400 max-w-[200px]">Upload and analyze an audio file to view the emotion predictions here.</p>
              </motion.div>
            ) : (
              <motion.div 
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col space-y-6"
              >
                <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium uppercase tracking-widest mb-1">Detected Emotion</p>
                  <h2 className="text-4xl font-bold text-slate-900 dark:text-white">{result.emotion}</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Confidence Score</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{(result.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="bg-blue-500 h-2.5 rounded-full"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-white/10">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Inference Time</p>
                    <p className="font-medium text-slate-900 dark:text-white">{result.inferenceTime}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Features Extracted</p>
                    <p className="font-medium text-slate-900 dark:text-white text-sm truncate" title={result.features}>{result.features}</p>
                  </div>
                </div>

                <button className="mt-auto w-full flex items-center justify-center space-x-2 py-3 bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-white rounded-xl transition-colors font-medium text-sm">
                  <Download className="w-4 h-4" />
                  <span>Download Full Report</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
