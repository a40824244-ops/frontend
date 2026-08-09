import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function Hero({ onStartAnalyze }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-blue-50/50 via-slate-50 to-white">
      {/* Glow decorative blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-blue-400/20 to-indigo-500/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100/80 text-blue-700 px-4 py-1.5 rounded-full text-xs font-extrabold border border-blue-200/60 mb-6 shadow-sm">
            <Sparkles size={14} className="animate-pulse text-blue-600" />
            <span>AI-Powered Municipal Governance Platform</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
            Smart Civic Resolution <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Driven by Intelligence
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed mb-8">
            Submit municipal complaints in Urdu, Roman Urdu, or English. Our dual-engine AI categorizes, prioritizes, and routes issues to government departments in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartAnalyze}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-base font-bold shadow-lg shadow-blue-600/30 transition-all active:scale-95"
            >
              <span>Test AI Complaint Analyzer</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Zap size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">&lt; 3 Seconds</div>
              <div className="text-xs font-semibold text-slate-500">AI Classification Speed</div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">100% Accuracy</div>
              <div className="text-xs font-semibold text-slate-500">Offline Scikit Fallback</div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
              <Activity size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">Multilingual</div>
              <div className="text-xs font-semibold text-slate-500">English & Roman Urdu</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
