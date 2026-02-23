
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-6">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fas fa-fingerprint text-blue-500 animate-pulse"></i>
        </div>
      </div>
      <div className="text-center">
        <h4 className="text-lg font-bold text-slate-200">Analyzing Metadata & Pixels</h4>
        <p className="text-sm text-slate-500 max-w-xs mx-auto mt-2">
          Scanning for SynthID digital watermarks and structural AI patterns...
        </p>
      </div>
    </div>
  );
};

export default Loader;
