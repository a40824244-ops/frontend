import React, { useState } from 'react';
import { ShieldAlert, Eye, EyeOff, Mail, Lock, UserPlus, LogIn, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';

const API_BASE = 'http://localhost:8000';

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');

    if (!email.trim() || !password.trim()) { setError('Email aur password zaroor bharen.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Valid email address darj karen.'); return; }
    if (password.length < 6) { setError('Password kam az kam 6 characters ka hona chahiye.'); return; }

    setLoading(true);

    try {
      if (mode === 'register' && password !== confirmPassword) {
        setError('Dono passwords match nahi karte.');
        setLoading(false);
        return;
      }

      const endpoint = mode === 'register' ? `${API_BASE}/api/auth/register` : `${API_BASE}/api/auth/login`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.toLowerCase().trim(), password })
      });
      
      const data = await res.json().catch(() => null);
      if (!res.ok) { 
        setError(data?.detail || 'Authentication fail ho gayi.'); 
        setLoading(false); 
        return; 
      }

      // Save token + user to localStorage for session persistence
      localStorage.setItem('civicai_session', JSON.stringify({
        email: data.user.email,
        role: data.user.role,
        token: data.access_token,
        loginAt: new Date().toISOString()
      }));

      setLoading(false);
      onLogin(data.user.email, data.user.role, data.access_token);

    } catch (err) {
      // Fallback to localStorage-only mode if backend is offline
      setError('Server se connection nahi ho paya. Offline mode mein try karen.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-slate-100 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="w-full max-w-md relative z-10">

        {/* LOGO */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/25 mx-auto mb-4">
            <ShieldAlert size={32} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Civic<span className="text-blue-600">AI</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">Smart Municipal Complaint Management</p>
        </div>

        {/* CARD */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl shadow-slate-200/80">

          {/* TAB TOGGLE */}
          <div className="flex bg-slate-100 rounded-2xl p-1 mb-8 border border-slate-200">
            <button
              onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                mode === 'login' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LogIn size={15} /> Login
            </button>
            <button
              onClick={() => { setMode('register'); setError(''); setSuccess(''); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                mode === 'register' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <UserPlus size={15} /> Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email" value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  placeholder="apka@email.com"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-10 pr-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPass ? 'text' : 'password'} value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-10 pr-10 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Password Confirm Karen</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showConfirmPass ? 'text' : 'password'} value={confirmPassword}
                    onChange={e => { setConfirmPassword(e.target.value); setError(''); }}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-10 pr-10 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                  />
                  <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                    {showConfirmPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            {/* ERROR */}
            {error && (
              <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-600 text-xs font-semibold px-4 py-3 rounded-xl animate-in fade-in duration-200">
                <AlertCircle size={15} className="flex-shrink-0" /><span>{error}</span>
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="flex items-center space-x-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-4 py-3 rounded-xl animate-in fade-in duration-200">
                <CheckCircle2 size={15} className="flex-shrink-0" /><span>{success}</span>
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-60 mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z"></path>
                  </svg>
                  Processing...
                </span>
              ) : mode === 'login' ? (
                <span className="flex items-center gap-2"><LogIn size={16} /> Login Karen</span>
              ) : (
                <span className="flex items-center gap-2"><UserPlus size={16} /> Account Banayein</span>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-[11px] mt-6 font-medium">
            {mode === 'login'
              ? <>Account nahi hai? <button onClick={() => { setMode('register'); setError(''); setSuccess(''); }} className="text-blue-600 hover:text-blue-700 font-bold underline underline-offset-2">Register Karen</button></>
              : <>Pehle se account hai? <button onClick={() => { setMode('login'); setError(''); setSuccess(''); }} className="text-blue-600 hover:text-blue-700 font-bold underline underline-offset-2">Login Karen</button></>
            }
          </p>
        </div>

        <p className="text-center text-slate-400 text-[10px] mt-6 font-medium">
          <Sparkles size={10} className="inline mr-1" />
          CivicAI — Smart Civic Services Platform
        </p>
      </div>
    </div>
  );
}
