import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Bot, Hexagon } from 'lucide-react';

export function AuthPage({ mode, onBack, activeTheme }: { mode: 'signin' | 'signup', onBack: () => void, activeTheme: string }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isSignUp, setIsSignUp] = useState(mode === 'signup');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setMessage({ type: 'error', text: 'Supabase failed to initialize. Check the browser console.' });
      return;
    }
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`
          }
        });
        if (error) throw error;
        setMessage({ type: 'success', text: 'Check your email for the confirmation link!' });
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        // Navigation is handled via the onAuthStateChange in App.tsx
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'An error occurred' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans relative overflow-x-hidden overflow-y-auto ${activeTheme === 'glass' ? 'theme-glass text-white bg-slate-950' : activeTheme === 'night' ? 'theme-night text-white bg-black' : activeTheme === 'light' ? 'theme-light text-slate-900 bg-slate-50' : 'bg-[#0B1120] text-white'}`}>
      
      {/* Decorative BG based on theme */}
      {activeTheme === 'glass' ? (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
           <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[140px]" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[140px]" />
        </div>
      ) : activeTheme === 'night' ? (
        <div className="absolute inset-0 bg-[#000000] pointer-events-none z-0"></div>
      ) : (
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      )}

      {/* Header */}
      <div className="relative z-10 flex items-center p-8 w-full max-w-7xl mx-auto">
        <button onClick={onBack} className={`flex items-center gap-2 transition-colors text-sm font-medium ${activeTheme === 'light' ? 'text-slate-500 hover:text-slate-900' : 'text-white/50 hover:text-white'}`}>
          <ArrowLeft className="w-4 h-4" /> Back to home
        </button>
      </div>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative w-12 h-12 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex justify-center items-center shadow-[inset_0_-2px_0_rgba(0,0,0,0.2),0_4px_10px_rgba(59,130,246,0.3)] border border-blue-400/50 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.15)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_3s_infinite_linear]"></div>
                <Hexagon
                  className="w-8 h-8 text-white drop-shadow-md"
                  strokeWidth={2.5}
                />
                <div className="absolute font-black text-white text-xl tracking-tighter mix-blend-overlay">
                  M
                </div>
              </div>
              <div className="flex flex-col text-left">
                <span className={`text-xl font-bold tracking-tight leading-none ${activeTheme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  MECHANE
                </span>
                <span className={`text-[10px] uppercase tracking-[0.3em] mt-1 font-mono transition-colors ${activeTheme === 'light' ? 'text-blue-600' : 'text-blue-400'}`}>
                  LEARN
                </span>
              </div>
            </div>
            <h1 className={`text-3xl font-bold mb-2 ${activeTheme === 'light' ? 'text-slate-900' : 'text-white'}`}>{isSignUp ? 'Join Mechane' : 'Welcome back'}</h1>
            <p className={activeTheme === 'light' ? 'text-slate-500' : 'text-white/50'}>Enter your email and password to {isSignUp ? 'sign up' : 'sign in'}.</p>
          </div>

          <form onSubmit={handleAuth} className={`p-8 rounded-2xl border ${activeTheme === 'glass' ? 'bg-white/[0.03] backdrop-blur-xl border-white/10 shadow-2xl' : 'bg-[#121A2F] border-white/5'} flex flex-col gap-5`}>
            
            {message.text && (
              <div className={`p-4 rounded-lg text-sm font-medium ${message.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                {message.text}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/70">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className={`w-full px-4 py-3 rounded-xl border text-white placeholder-white/30 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${activeTheme === 'glass' ? 'bg-white/5 border-white/10' : 'bg-[#0B1120] border-white/5'}`}
                placeholder="you@school.edu"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white/70">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className={`w-full px-4 py-3 rounded-xl border text-white placeholder-white/30 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${activeTheme === 'glass' ? 'bg-white/5 border-white/10' : 'bg-[#0B1120] border-white/5'}`}
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all mt-2 ${activeTheme === 'glass' ? 'bg-white text-black hover:bg-white/90' : 'bg-blue-600 text-white hover:bg-blue-500'} ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Processing...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
            
          </form>

          <p className={`text-center text-sm mt-8 ${activeTheme === 'light' ? 'text-slate-500' : 'text-white/50'}`}>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              onClick={() => { setIsSignUp(!isSignUp); setMessage({ type: '', text: '' }); }}
              className={`hover:underline transition-all font-medium ${activeTheme === 'light' ? 'text-blue-600' : 'text-white'}`}
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>

        </div>
      </main>
    </div>
  );
}
