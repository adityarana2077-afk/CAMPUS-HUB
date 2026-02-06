
import React, { useState } from 'react';
import { University } from '../../types';

interface Props {
  university: University;
  onBack: () => void;
  onLogin: (email: string) => void;
}

export const LoginForm: React.FC<Props> = ({ university, onBack, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.endsWith(`@${university.domain}`) && !email.includes('university') && !email.includes('college')) {
      setError(`INVALID DOMAIN: MUST END WITH @${university.domain.toUpperCase()}`);
      return;
    }

    if (password.length < 6) {
      setError('SECURITY PROTOCOL: PASSWORD MIN 6 CHARS');
      return;
    }

    onLogin(email);
  };

  return (
    <div className="w-full max-w-md bg-black border border-white/10 p-12 relative">
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/30"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/30"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/30"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/30"></div>

      <button 
        onClick={onBack}
        className="text-[10px] font-bold text-slate-600 hover:text-white mb-12 uppercase tracking-[0.2em] transition-colors"
      >
        ← Return to Archive
      </button>

      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif text-white italic mb-2">{university.name}</h2>
        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em]">Access Restricted Area</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="border border-red-900/50 text-red-700 p-4 text-[10px] font-bold uppercase tracking-widest text-center">
            {error}
          </div>
        )}

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Credentials / Email</label>
          <input
            type="email"
            placeholder={`student@${university.domain}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black border-b border-white/10 py-2 text-white placeholder:text-slate-800 focus:outline-none focus:border-white transition-all tracking-wide"
            required
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Security Phrase / Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border-b border-white/10 py-2 text-white placeholder:text-slate-800 focus:outline-none focus:border-white transition-all"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-white text-black font-bold text-[11px] uppercase tracking-[0.4em] py-4 hover:bg-ivory hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          {isSignUp ? 'CREATE DOSSIER' : 'AUTHORIZE ACCESS'}
        </button>
      </form>

      <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-8">
        <p className="text-[9px] text-slate-600 uppercase tracking-widest">
          {isSignUp ? 'Existing Member?' : 'New Applicant?'}
        </p>
        <button 
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-[10px] font-bold text-white hover:underline underline-offset-4 uppercase tracking-widest"
        >
          {isSignUp ? 'Login' : 'Apply'}
        </button>
      </div>
    </div>
  );
};
