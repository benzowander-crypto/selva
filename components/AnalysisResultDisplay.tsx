
import React from 'react';
import { AnalysisResult, AnalysisVerdict } from '../types';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
}

const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ result }) => {
  const getVerdictStyle = (verdict: AnalysisVerdict) => {
    switch (verdict) {
      case AnalysisVerdict.CREATED_BY_AI:
      case AnalysisVerdict.EDITED_BY_AI:
        return "bg-amber-500/10 border-amber-500/50 text-amber-500";
      case AnalysisVerdict.NO_WATERMARK:
        return "bg-emerald-500/10 border-emerald-500/50 text-emerald-500";
      default:
        return "bg-slate-500/10 border-slate-500/50 text-slate-500";
    }
  };

  const getVerdictIcon = (verdict: AnalysisVerdict) => {
    switch (verdict) {
      case AnalysisVerdict.CREATED_BY_AI:
      case AnalysisVerdict.EDITED_BY_AI:
        return "fa-robot";
      case AnalysisVerdict.NO_WATERMARK:
        return "fa-check-circle";
      default:
        return "fa-question-circle";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Verdict Hero Card */}
      <div className={`p-6 border rounded-2xl ${getVerdictStyle(result.verdict)}`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 ${getVerdictStyle(result.verdict)}`}>
              <i className={`fas ${getVerdictIcon(result.verdict)} text-xl`}></i>
            </div>
            <div>
              <h2 className="text-xl font-bold uppercase tracking-tight">{result.verdict.replace(/_/g, ' ')}</h2>
              <p className="text-sm opacity-90">{result.summary}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase opacity-60">Confidence</div>
            <div className="text-2xl font-black">{Math.round(result.confidenceScore * 100)}%</div>
          </div>
        </div>
      </div>

      {/* Media Description Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-widest flex items-center">
          <i className="fas fa-image mr-2"></i> Media Description
        </h3>
        <p className="text-slate-300 leading-relaxed italic">
          "{result.mediaDescription}"
        </p>
      </div>

      {/* Details Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-widest flex items-center">
          <i className="fas fa-search-plus mr-2"></i> Forensic Details
        </h3>
        <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
          {result.details}
        </p>
      </div>

      {/* Segments (Video Only) */}
      {result.segments && result.segments.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-4 bg-slate-800/50 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest">
              Detected Segments
            </h3>
            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[10px] font-bold rounded">
              {result.segments.length} ANOMALIES
            </span>
          </div>
          <div className="divide-y divide-slate-800">
            {result.segments.map((segment, idx) => (
              <div key={idx} className="p-4 hover:bg-slate-800/30 transition-colors group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono font-bold bg-slate-800 px-2 py-1 rounded text-blue-400 border border-slate-700">
                      {segment.startTime} — {segment.endTime}
                    </span>
                    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                      segment.type === 'visual' ? 'bg-purple-500/20 text-purple-400' : 
                      segment.type === 'audio' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-pink-500/20 text-pink-400'
                    }`}>
                      {segment.type}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                  {segment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Information Box */}
      {result.verdict === AnalysisVerdict.NO_WATERMARK && (
        <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex items-start space-x-3">
          <i className="fas fa-info-circle text-blue-400 mt-0.5"></i>
          <p className="text-xs text-blue-400 leading-normal">
            Note: The absence of a SynthID watermark indicates this media was likely not created by common synthetic generative models, but it does not rule out the use of AI from other obscure sources.
          </p>
        </div>
      )}
    </div>
  );
};

export default AnalysisResultDisplay;
