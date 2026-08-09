import React from 'react';
import { ShieldAlert, Sparkles, LayoutDashboard, UserCheck, Cpu, LogOut, User } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, currentUser, onLogout, onAdminPortal }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('hero')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <ShieldAlert size={22} />
          </div>
          <div>
            <span className="text-lg font-black text-slate-900 tracking-tight block leading-none">
              Civic<span className="text-blue-600">AI</span>
            </span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Smart Civic Services</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-1 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/60">
          <button
            onClick={() => setActiveTab('hero')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'hero' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('analyzer')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'analyzer' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles size={14} /> AI Analyzer
          </button>
          <button
            onClick={() => setActiveTab('training')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'training' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cpu size={14} /> Dashboard
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'features' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Features
          </button>

          {/* Admin Portal — sirf logged-in user dekh sakta hai */}
          {currentUser && (
            <button
                onClick={() => onAdminPortal()}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'dashboard' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard size={14} /> Admin Portal
            </button>
          )}
        </nav>

        <div className="flex items-center space-x-2">
          {currentUser ? (
            <>
              {/* Logged-in user email badge */}
              <div className="hidden sm:flex items-center space-x-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center">
                  <User size={13} className="text-white" />
                </div>
                <span className="text-xs font-bold text-blue-800 max-w-[130px] truncate">{currentUser}</span>
              </div>

              {/* Logout button */}
              <button
                onClick={onLogout}
                className="flex items-center space-x-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-600 border border-slate-200 hover:border-red-200 px-3 py-2 rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95"
              >
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => setActiveTab('analyzer')}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 transition-all active:scale-95"
            >
              <UserCheck size={16} />
              <span>Submit Complaint</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
