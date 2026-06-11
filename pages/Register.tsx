import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { UserPlus, Mail, User, Hash, Lock, ChevronRight, BadgeCheck, ArrowLeft } from 'lucide-react';
import NCCLogo from '../components/NCCLogo';

const RANKS = [
  'CADET',
  'L/CPL',
  'CPL',
  'SGT',
  'UO',
  'SUO'
];

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    enrollmentNumber: '',
    rank: 'CADET'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      if (!payload.enrollmentNumber) (payload as any).enrollmentNumber = null;
      await API.post('/auth/register', payload);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 10000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  if (success) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 font-sans py-20">
        <div className="bg-white p-12 rounded-3xl w-full max-w-[500px] text-center shadow-sm border border-slate-200 animate-fade-in">
          <div className="bg-emerald-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-emerald-100 shadow-sm">
            <UserPlus className="text-emerald-500 w-10 h-10" />
          </div>
          <h1 className="text-3xl font-black text-ncc-navy tracking-tight mb-4 uppercase">Registration Successful</h1>
          <p className="text-slate-600 font-medium mb-10 leading-relaxed">
            Your account for <span className="text-ncc-red font-bold">79UK BN NCC</span> has been created. 
            Access will be granted after <span className="font-bold text-ncc-navy underline decoration-ncc-gold underline-offset-4">Admin Approval</span>. 
            You will be redirected shortly.
          </p>
          <Link to="/login" className="w-full bg-ncc-navy text-white py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-ncc-navy-dark transition-all flex items-center justify-center gap-3 active:scale-95 shadow-lg shadow-ncc-navy/20">
            Proceed to Login <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center relative px-4 py-20 font-sans">
      <div className="w-full max-w-[640px] animate-fade-in">
        <div className="bg-white p-10 sm:p-12 rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="text-center mb-10">
             <NCCLogo size={60} className="mx-auto mb-6 text-ncc-navy" />
             <h1 className="text-3xl font-black text-ncc-navy tracking-tight uppercase">Create Personnel Account</h1>
             <p className="text-slate-500 text-sm mt-2 font-medium">Join the 79 Uttarakhand BN Management Portal</p>
          </div>
          
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl mb-8 text-xs font-bold text-center">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ncc-navy/10 focus:bg-white outline-none text-sm font-bold transition-all"
                    placeholder="Aryan Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Official Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ncc-navy/10 focus:bg-white outline-none text-sm font-bold transition-all"
                    placeholder="cadet@79ukbn.mil"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Enrolment ID</label>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ncc-navy/10 focus:bg-white outline-none text-sm font-bold transition-all"
                    placeholder="UK/SD/23/..."
                    value={formData.enrollmentNumber}
                    onChange={(e) => setFormData({...formData, enrollmentNumber: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Initial Rank</label>
                <div className="relative">
                  <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select 
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ncc-navy/10 focus:bg-white outline-none text-xs font-black uppercase appearance-none cursor-pointer"
                    value={formData.rank}
                    onChange={(e) => setFormData({...formData, rank: e.target.value})}
                  >
                    {RANKS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Secure Passkey</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-ncc-navy/10 focus:bg-white outline-none text-sm font-bold transition-all"
                    placeholder=" Establish strong protection"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-ncc-navy text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-ncc-navy-dark active:scale-[0.98] transition-all shadow-lg shadow-ncc-navy/20 mt-6 flex items-center justify-center gap-3"
            >
              Request Access Clearance
              <ChevronRight size={18} />
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100 text-center">
            <Link to="/login" className="text-xs font-bold text-slate-400 hover:text-ncc-navy flex items-center justify-center gap-2 transition-colors">
              <ArrowLeft size={14} /> Already have clearance? Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
