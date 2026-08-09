import React from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';

export default function Cta({ onStartAnalyze }) {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={36} className="text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
          Ready to Experience AI Municipal Management?
        </h2>
        <p className="text-blue-100 font-medium text-base md:text-lg max-w-2xl mx-auto mb-8">
          Submit complaints, analyze AI predictions in real-time, and manage municipal operations seamlessly.
        </p>
        <button
          onClick={onStartAnalyze}
          className="inline-flex items-center space-x-2 bg-white hover:bg-slate-100 text-blue-600 px-8 py-4 rounded-xl text-base font-bold shadow-xl transition-all active:scale-95"
        >
          <span>Launch AI Classifier</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
