import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { 
  User, Camera, Save, Shield, CheckCircle, RefreshCw, Mail, AlertCircle, Key, Lock, Command
} from 'lucide-react';

const Profile = () => {
  const { user, login } = useAuth();
  const [formData, setFormData] = useState({ name: '', profilePicture: '', rank: '', post: '', enrollmentNumber: '' });
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [passMessage, setPassMessage] = useState('');
  const [passError, setPassError] = useState('');
  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        profilePicture: (user as any).profilePicture || '',
        rank: user.rank || '',
        post: (user as any).post || '',
        enrollmentNumber: user.enrollmentNumber || ''
      });
    }
  }, [user]);

  const handleFileUpload = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, profilePicture: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: any = { ...formData };
      if (!payload.enrollmentNumber) payload.enrollmentNumber = null;
      const res = isAdmin 
        ? await API.put(`/auth/users/${user?._id}`, payload)
        : await API.put('/auth/me', { name: formData.name, profilePicture: formData.profilePicture });
      const token = localStorage.getItem('token');
      login({ ...res.data, token });
      setMessage('Profile Synchronized!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) { alert('Update failed.'); }
    finally { setLoading(false); }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) return setPassError('Passwords mismatch');
    setPassLoading(true); setPassError(''); setPassMessage('');
    try {
      await API.put('/auth/updatepassword', { currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword });
      setPassMessage('Passkey updated!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setPassMessage(''), 3000);
    } catch (err: any) { setPassError(err.response?.data?.message || 'Update failed'); }
    finally { setPassLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-10 animate-fade-in font-sans px-4 sm:px-6 pb-32">
      <div className="bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 relative overflow-hidden military-texture group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-ncc-navy/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 relative z-10">
          <div className="relative shrink-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl sm:rounded-[2.5rem] bg-ncc-navy text-white flex items-center justify-center text-3xl sm:text-5xl font-black overflow-hidden shadow-2xl border-4 border-white group-hover:rotate-3 transition-transform">
              {formData.profilePicture ? <img src={formData.profilePicture} className="w-full h-full object-cover" /> : user?.name.charAt(0)}
            </div>
            <label className="absolute -bottom-2 -right-2 p-2 sm:p-3 bg-ncc-red text-white rounded-xl shadow-lg cursor-pointer hover:bg-ncc-navy transition-all active:scale-90 border-2 border-white">
              <Camera size={16} /><input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
            </label>
          </div>
          <div className="text-center sm:text-left space-y-2">
            <h1 className="text-xl sm:text-4xl font-black text-ncc-navy uppercase tracking-tighter italic leading-none">Jai Hind {user?.rank} {user?.name}</h1>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
               <span className="px-3 py-1 bg-ncc-red/5 text-ncc-red text-[8px] sm:text-[10px] font-black uppercase tracking-widest rounded-lg border border-ncc-red/10">{user?.role}</span>
               <span className="px-3 py-1 bg-slate-100 text-slate-400 text-[8px] sm:text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-200">{user?.unit || '79UK BN'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-10">
        <div className="bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 military-texture">
           {message && <div className="mb-8 p-4 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl flex items-center gap-3 animate-fade-in font-black text-[9px] uppercase tracking-widest shadow-sm"><CheckCircle size={16} /> {message}</div>}
           <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                 <div className="sm:col-span-2 flex items-center gap-3 border-b border-slate-100 pb-4">
                    <div className="p-2 bg-ncc-navy/5 rounded-lg text-ncc-navy"><User size={16} /></div>
                    <h3 className="text-[10px] font-black text-ncc-navy uppercase tracking-widest">Personnel Intelligence</h3>
                 </div>
                 <div className="space-y-1.5 text-left">
                    <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none font-bold text-xs transition-all uppercase" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                 </div>
                 <div className="space-y-1.5 text-left opacity-60">
                    <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Official ID (Secure)</label>
                    <div className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl font-bold text-xs flex items-center gap-3"><Mail size={14} className="text-slate-400" /> {user?.email}</div>
                 </div>
                 <div className="sm:col-span-2 flex items-center gap-3 border-b border-slate-100 pb-4 pt-6">
                    <div className="p-2 bg-ncc-red/5 rounded-lg text-ncc-red"><Shield size={16} /></div>
                    <h3 className="text-[10px] font-black text-ncc-navy uppercase tracking-widest">Command Assignment</h3>
                 </div>
                 <div className="space-y-1.5 text-left">
                    <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Military Rank</label>
                    <input type="text" disabled={!isAdmin} className={`w-full px-4 py-3 border rounded-xl font-bold text-xs transition-all outline-none uppercase ${isAdmin ? 'bg-slate-50 border-slate-200 focus:ring-4' : 'bg-slate-100 border-slate-100 text-slate-400'}`} value={formData.rank} onChange={(e) => setFormData({ ...formData, rank: e.target.value })} />
                 </div>
                 <div className="space-y-1.5 text-left">
                    <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Enrolment ID</label>
                    <input type="text" disabled={!isAdmin} className={`w-full px-4 py-3 border rounded-xl font-bold text-xs transition-all outline-none uppercase ${isAdmin ? 'bg-slate-50 border-slate-200 focus:ring-4' : 'bg-slate-100 border-slate-100 text-slate-400'}`} value={formData.enrollmentNumber} onChange={(e) => setFormData({ ...formData, enrollmentNumber: e.target.value })} />
                 </div>
              </div>
              <div className="pt-6 border-t border-slate-100 flex justify-end">
                 <button type="submit" disabled={loading} className="w-full sm:w-auto bg-ncc-navy text-white px-10 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-ncc-navy-dark active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2">
                    {loading ? <RefreshCw className="animate-spin" size={16} /> : <Save size={16} />} Commit Changes
                 </button>
              </div>
           </form>
        </div>
        <div className="bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 military-texture">
           <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-8">
              <div className="p-2 bg-ncc-red/5 rounded-lg text-ncc-red"><Key size={16} /></div>
              <h3 className="text-[10px] font-black text-ncc-navy uppercase tracking-widest">Authentication Node</h3>
           </div>
           {passMessage && <div className="mb-8 p-3 bg-emerald-50 text-emerald-700 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2"><CheckCircle size={14} /> {passMessage}</div>}
           {passError && <div className="mb-8 p-3 bg-red-50 text-red-600 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2"><AlertCircle size={14} /> {passError}</div>}
           <form onSubmit={handlePasswordSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                 {['currentPassword', 'newPassword', 'confirmPassword'].map((field) => (
                    <div key={field} className="space-y-1.5 text-left">
                       <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">{field.replace(/([A-Z])/g, ' $1')}</label>
                       <div className="relative group">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-3.5 group-focus-within:text-ncc-navy transition-colors" size={14} />
                          <input type="password" required className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none font-bold text-xs" value={(passwordData as any)[field]} onChange={(e) => setPasswordData({ ...passwordData, [field]: e.target.value })} />
                       </div>
                    </div>
                 ))}
              </div>
              <div className="flex justify-end pt-4"><button type="submit" disabled={passLoading} className="w-full sm:w-auto bg-ncc-red text-white px-8 py-3 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-ncc-navy active:scale-95 transition-all shadow-xl">Update Signal</button></div>
           </form>
        </div>
      </div>
      <p className="text-center mt-8 text-[8px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-3"><Command size={10} /> Personnel ID: {user?.enrollmentNumber || 'UNIDENTIFIED'}</p>
    </div>
  );
};

export default Profile;
