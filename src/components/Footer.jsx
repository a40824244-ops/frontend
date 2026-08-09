import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
              <ShieldAlert size={18} />
            </div>
            <span className="text-white font-bold text-lg">AI Smart Civic Services</span>
          </div>
          <div className="text-xs font-semibold text-slate-500">
            © 2026 AI Smart Civic Services. All rights reserved.
          </div>
          <div className="flex space-x-6 text-xs font-medium">
            <span className="text-slate-400 hover:text-white transition">FastAPI Backend</span>
            <span className="text-slate-400 hover:text-white transition">React + Tailwind</span>
            <span className="text-slate-400 hover:text-white transition">Groq + Scikit AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
