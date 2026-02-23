
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import AnalysisResultDisplay from './components/AnalysisResultDisplay';
import Loader from './components/Loader';
import HomeScreen from './components/HomeScreen';
import { analyzeMedia } from './services/geminiService';
import { FileData, AnalysisResult } from './types';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [showApp, setShowApp] = useState(false);
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback(async (data: FileData) => {
    setFileData(data);
    setResult(null);
    setError(null);
    setIsAnalyzing(true);

    try {
      const analysisResult = await analyzeMedia(data.base64, data.mimeType, data.file.name);
      setResult(analysisResult);
    } catch (err: any) {
      // Extract the most meaningful error message
      const message = typeof err === 'string' ? err : err.message || 'Analysis failed due to a server error.';
      setError(message);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const reset = () => {
    setFileData(null);
    setResult(null);
    setError(null);
    setIsAnalyzing(false);
  };

  const retry = () => {
    if (fileData) {
      handleFileSelect(fileData);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <AnimatePresence mode="wait">
        {!showApp ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <HomeScreen onStart={() => setShowApp(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col min-h-screen"
          >
            <Header onBack={() => setShowApp(false)} />

            <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
          
          {/* Initial State */}
          {!fileData && (
            <div className="max-w-2xl mx-auto w-full space-y-8 py-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                  AI Image <span className="text-blue-500">Detector</span>
                </h2>
                <p className="text-slate-400 text-lg">
                  Detect SynthID watermarks and AI-generated segments with deep forensic analysis.
                </p>
              </div>
              <FileUploader onFileSelect={handleFileSelect} isLoading={isAnalyzing} />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: 'fa-shield-halved', title: 'Forensic Check', desc: 'Embedded watermark detection' },
                  { icon: 'fa-timeline', title: 'Video Segments', desc: 'Frame-by-frame analysis' },
                  { icon: 'fa-microchip', title: 'Synthetic AI', desc: 'Identify generative sources' }
                ].map((feature, i) => (
                  <div key={i} className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/50">
                    <i className={`fas ${feature.icon} text-blue-500 mb-2`}></i>
                    <h4 className="text-xs font-bold text-white uppercase">{feature.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Analysis Content */}
          {fileData && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Media Preview Column */}
              <div className="md:col-span-5 space-y-4 sticky top-24">
                <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl ring-1 ring-white/5">
                  <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                    <span className="text-xs font-mono text-slate-400 truncate max-w-[200px]">
                      {fileData.file.name}
                    </span>
                    <button 
                      onClick={reset}
                      className="text-slate-500 hover:text-white transition-colors"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                  <div className="aspect-square bg-black flex items-center justify-center">
                    {fileData.mimeType.startsWith('image/') ? (
                      <img src={fileData.previewUrl} className="w-full h-full object-contain" alt="Preview" />
                    ) : (
                      <video src={fileData.previewUrl} className="w-full h-full object-contain" controls />
                    )}
                  </div>
                </div>
                
                {(!isAnalyzing && (result || error)) && (
                  <button 
                    onClick={reset}
                    className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-sm transition-all flex items-center justify-center space-x-2 border border-slate-700"
                  >
                    <i className="fas fa-redo text-xs"></i>
                    <span>ANALYZE ANOTHER FILE</span>
                  </button>
                )}
              </div>

              {/* Analysis Result Column */}
              <div className="md:col-span-7">
                {isAnalyzing ? (
                  <div className="bg-slate-900/50 rounded-2xl border border-slate-800 h-full min-h-[400px] flex flex-col justify-center">
                    <Loader />
                  </div>
                ) : error ? (
                  <div className="bg-red-500/10 border border-red-500/50 rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-300">
                    <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Analysis Failed</h3>
                    <p className="text-red-400 mb-6 text-sm max-w-sm mx-auto">
                      {error}
                    </p>
                    <div className="flex flex-col space-y-3">
                      <button 
                        onClick={retry}
                        className="px-6 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all active:scale-95 shadow-lg shadow-red-500/20"
                      >
                        Try Again
                      </button>
                      <button 
                        onClick={reset}
                        className="text-slate-500 hover:text-slate-300 text-xs font-semibold uppercase tracking-widest"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : result ? (
                  <AnalysisResultDisplay result={result} />
                ) : null}
              </div>
            </div>
          )}
        </div>
      </main>

            <footer className="py-6 border-t border-slate-900 text-center">
              <p className="text-[10px] text-slate-600 uppercase tracking-widest font-medium">
                Powered by Selva • Advanced Synthetic Media Forensic Suite
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
