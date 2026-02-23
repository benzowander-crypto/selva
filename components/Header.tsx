
import React from 'react';

interface HeaderProps {
  onBack?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBack }) => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={onBack}
        >
          <div className="bg-blue-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
            <i className="fas fa-fingerprint text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              AI Image Detector
            </h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              Advanced Media Analysis
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-sm text-slate-400">System Ready</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
