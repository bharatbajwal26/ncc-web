import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import NCCLogo from '../components/NCCLogo';
import { Lock, ChevronRight, AlertCircle, ArrowLeft, CheckCircle } from 'lucide-react';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { token } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }
    setLoading(true);
    setError('');
    try {
      await API.put(`/auth/resetpassword/${token}`, { password });
      setMessage('Password reset successful. Redirecting to login...');
      setTimeout(() => navigate('/login'), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong. Link may be expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 font-sans py-20">
      <div className="w-full max-w-md">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200">
          <div className="text-center mb-10">
             <NCCLogo size={60} className="mx-auto mb-6 text-ncc-navy" />
             <h2 className="text-2xl font-black text-ncc-navy uppercase tracking-tight">Set New Access Key</h2>
             <p className="text-slate-500 text-sm mt-2 font-medium">Create a strong password for your account</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-lg mb-6 text-sm font-medium flex items-center gap-2">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {message && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 p-4 rounded-lg mb-6 text-sm font-medium flex items-center gap-2">
              <CheckCircle size={16} />
              {message}
            </div>
          )}

          {!message && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-ncc-navy/20 focus:border-ncc-navy outline-none transition-all text-sm font-medium"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Confirm New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-ncc-navy/20 focus:border-ncc-navy outline-none transition-all text-sm font-medium"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-ncc-navy text-white py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-ncc-navy-dark active:scale-95 transition-all shadow-md shadow-ncc-navy/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Reset Access Key'} <ChevronRight size={18} />
              </button>
            </form>
          )}

          <div className="mt-10 pt-8 border-t border-slate-100 text-center">
             <Link to="/login" className="text-xs font-bold text-slate-400 hover:text-ncc-navy flex items-center justify-center gap-2 transition-colors">
                <ArrowLeft size={14} /> Back to Login
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
