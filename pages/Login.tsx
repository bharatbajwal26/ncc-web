import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import NCCLogo from '../components/NCCLogo';
import { Mail, Lock, ChevronRight, AlertCircle, ArrowLeft, Command } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/login', { email, password });
      login(data);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication Failed');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 font-sans py-12 sm:py-20 military-texture min-h-[80vh]">
      <div className="w-full max-w-md animate-fade-in">
        <div className="bg-white p-8 sm:p-12 rounded-[2rem] shadow-2xl border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-ncc-red"></div>
          <div className="text-center mb-8 sm:mb-12">
             <div className="relative inline-block mb-6">
                <NCCLogo size={50} className="text-ncc-navy relative z-10" />
                <div className="absolute inset-0 bg-ncc-navy blur-2xl opacity-10 animate-pulse"></div>
             </div>
             <h2 className="text-xl sm:text-3xl font-black text-ncc-navy uppercase tracking-tight italic leading-none">Personnel Access</h2>
             <p className="text-slate-400 text-[8px] sm:text-[10px] mt-2 font-black uppercase tracking-[0.3em]">Command Center Portal</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl mb-8 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <AlertCircle size={14} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 text-left">
              <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Official ID</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-ncc-navy transition-colors" />
                <input
                  type="email"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none transition-all text-xs font-bold"
                  placeholder="name@unit.mil"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2 text-left">
              <div className="flex justify-between items-center">
                <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Access Key</label>
                <Link to="/forgot-password" title="Recover Password" className="text-[8px] font-black text-ncc-navy hover:text-ncc-red uppercase tracking-widest transition-all">Recover?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-ncc-navy transition-colors" />
                <input
                  type="password"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none transition-all text-xs font-bold"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-ncc-navy text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-ncc-navy-dark active:scale-[0.98] transition-all shadow-xl shadow-ncc-navy/20 flex items-center justify-center gap-3 group"
            >
              Sign In <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
             <Link to="/" className="text-[9px] font-black text-slate-400 hover:text-ncc-navy flex items-center justify-center gap-2 transition-all uppercase tracking-widest">
                <ArrowLeft size={12} /> Return Home
             </Link>
          </div>
        </div>
        
        <p className="text-center mt-8 text-[8px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-3">
           <Command size={10} /> Authorized Personnel Only
        </p>
      </div>
    </div>
  );
};

export default Login;
