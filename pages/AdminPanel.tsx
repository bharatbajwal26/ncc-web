import React, { useState, useEffect, useCallback } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  UserPlus, Trash2, Shield, X, Search, RefreshCw, Users, ChevronRight, Fingerprint, AlertTriangle
} from 'lucide-react';

interface Personnel {
  _id: string; name: string; email: string; role: string; rank: string; post: string; unit: string; isApproved: boolean; enrollmentNumber: string;
}

const AdminPanel = () => {
  const [users, setUsers] = useState<Personnel[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<Personnel | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user: currentUser } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'CADET', rank: 'CADET', post: 'NONE', unit: '79 Uttarakhand BN', enrollmentNumber: '' });

  const fetchData = useCallback(async () => {
    try {
      const { data } = await API.get('/auth/users');
      setUsers(data);
    } catch (err: any) { console.error('Registry Sync Failed'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleOpenModal = (user: Personnel | null = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name, email: user.email, password: '', role: user.role, rank: user.rank, post: user.post || 'NONE', unit: user.unit || '79 Uttarakhand BN', enrollmentNumber: user.enrollmentNumber || ''
      });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', password: '', role: 'CADET', rank: 'CADET', post: 'NONE', unit: '79 Uttarakhand BN', enrollmentNumber: '' });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = { ...formData };
      if (!payload.enrollmentNumber) (payload as any).enrollmentNumber = null;
      if (editingUser) await API.put(`/auth/users/${editingUser._id}`, payload);
      else await API.post('/auth/users', payload);
      fetchData();
      setShowModal(false);
    } catch (err) { alert('Transmission failed.'); }
    finally { setIsSubmitting(false); }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Permanent deletion?')) {
      try { await API.delete(`/auth/users/${id}`); fetchData(); }
      catch (err) { alert('Deletion Failed.'); }
    }
  };

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()) || u.enrollmentNumber?.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loading && users.length === 0) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-ncc-navy border-t-ncc-red rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-10 animate-fade-in font-sans px-4 sm:px-6 pb-32">
      {/* COMMAND HEADER */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 relative overflow-hidden military-texture group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-ncc-navy/5 rounded-full -ml-12 -mt-12 transition-transform group-hover:scale-110"></div>
        <div className="space-y-2 text-left relative z-10">
          <div className="flex items-center gap-3">
             <div className="w-1 h-6 bg-ncc-red rounded-full"></div>
             <h1 className="text-xl sm:text-3xl font-black text-ncc-navy uppercase tracking-tight italic leading-none">HOD Command</h1>
          </div>
          <p className="text-slate-500 text-[8px] sm:text-xs font-black uppercase tracking-[0.3em]">Battalion Intelligence Control</p>
        </div>
        <div className="flex items-center gap-3 relative z-10 w-full sm:w-auto">
           <button onClick={() => handleOpenModal()} className="flex-1 bg-ncc-navy text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-ncc-navy-dark shadow-xl font-black text-[9px] uppercase tracking-widest active:scale-95"><UserPlus size={16} /> Provision</button>
           <button onClick={fetchData} className="p-3 text-slate-400 hover:text-ncc-navy rounded-xl border border-slate-100 bg-white"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /></button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden relative text-left">
        <div className="p-4 sm:p-8 border-b border-slate-100 bg-slate-50/30 flex flex-col sm:flex-row justify-between items-center gap-4">
           <div className="relative w-full max-w-xl mx-auto sm:mx-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
              <input type="text" className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-bold shadow-sm" placeholder="Search registry..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
           </div>
           <div className="hidden sm:flex items-center gap-3">
              <div className="px-4 py-2 bg-ncc-navy text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-ncc-navy/10 flex items-center gap-2">
                 <Users size={12} /> {filteredUsers.length} Units
              </div>
           </div>
        </div>

        <div className="divide-y divide-slate-100">
           {filteredUsers.map((u) => (
             <div key={u._id} className="p-5 sm:p-8 hover:bg-slate-50/50 transition-colors group relative overflow-hidden military-texture">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-ncc-navy text-white flex items-center justify-center font-black text-lg shadow-lg group-hover:rotate-6 transition-transform">
                         {u.name.charAt(0)}
                      </div>
                      <div className="text-left">
                         <p className="font-black text-ncc-navy uppercase text-sm sm:text-base tracking-tight italic leading-none group-hover:text-ncc-red transition-colors">Jai Hind {u.post && u.post !== 'NONE' ? u.post : u.rank} {u.name}</p>
                         <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                            <Fingerprint size={10} className="text-ncc-red/30" /> {u.enrollmentNumber || 'ID-PENDING'} • {u.role}
                         </p>
                      </div>
                   </div>
                   
                   <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-4 sm:pt-0">
                      <div className="text-left sm:text-right hidden sm:block">
                         <span className="text-[9px] font-black text-ncc-red uppercase tracking-[0.2em]">{u.rank}</span>
                         <p className="text-[7px] text-slate-300 font-bold mt-0.5">{u.email}</p>
                      </div>
                      <div className="flex gap-2">
                         <button onClick={() => handleOpenModal(u)} className="p-2.5 bg-slate-50 text-slate-400 hover:text-ncc-navy rounded-xl border border-slate-100 transition-all"><Shield size={16} /></button>
                         {u._id !== currentUser?._id && (
                           <button onClick={() => handleDelete(u._id)} className="p-2.5 bg-slate-50 text-slate-400 hover:text-ncc-red rounded-xl border border-slate-100 transition-all"><Trash2 size={16} /></button>
                         )}
                      </div>
                   </div>
                </div>
                <div className={`absolute top-0 right-0 w-24 h-24 -mr-12 -mt-12 rounded-full blur-2xl opacity-10 ${u.isApproved ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
             </div>
           ))}
        </div>
        
        {filteredUsers.length === 0 && (
           <div className="p-20 text-center space-y-6 bg-slate-50/30 military-texture">
              <AlertTriangle size={32} className="mx-auto text-slate-100" />
              <p className="text-slate-300 font-black uppercase text-[10px] tracking-[0.3em]">Registry Empty</p>
           </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-ncc-navy-dark/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-10 z-[100] animate-fade-in">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] flex flex-col border border-white/10 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-ncc-red"></div>
             <div className="p-6 sm:p-8 flex justify-between items-center bg-white border-b border-slate-100 z-10 shrink-0">
                <div className="text-left">
                   <h2 className="text-lg sm:text-2xl font-black text-ncc-navy uppercase tracking-tighter italic leading-none">{editingUser ? 'Authority Override' : 'Induction Protocol'}</h2>
                   <p className="text-slate-400 font-bold text-[8px] uppercase tracking-[0.3em] mt-2">Command Authorization Node</p>
                </div>
                <button onClick={() => setShowModal(false)} className="p-2.5 bg-slate-50 text-slate-300 hover:text-ncc-red rounded-xl border border-slate-100 transition-all"><X size={20} /></button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar bg-[#FAFAFA] min-h-0 military-texture">
                <form id="hod-form" onSubmit={handleSubmit} className="space-y-6 pb-6">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-1.5 text-left">
                         <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                         <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-bold uppercase transition-all" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                      </div>
                      <div className="space-y-1.5 text-left">
                         <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Official Email</label>
                         <input type="email" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-bold" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                      </div>
                      <div className="space-y-1.5 text-left">
                         <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Access Key</label>
                         <input type="password" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-bold" placeholder={editingUser ? 'No change' : '••••••••'} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required={!editingUser} />
                      </div>
                      <div className="space-y-1.5 text-left">
                         <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Personnel ID</label>
                         <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-black uppercase" placeholder="UK/24/SD/..." value={formData.enrollmentNumber} onChange={(e) => setFormData({...formData, enrollmentNumber: e.target.value})} />
                      </div>
                      <div className="space-y-1.5 text-left">
                         <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Clearance</label>
                         <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-[10px] font-black uppercase" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
                            <option value="CADET">CADET</option>
                            <option value="SUB_ADMIN">SUB-ADMIN</option>
                            <option value="ADMIN">ADMIN</option>
                         </select>
                      </div>
                      <div className="space-y-1.5 text-left">
                         <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Rank</label>
                         <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none text-xs font-black uppercase" value={formData.rank} onChange={(e) => setFormData({...formData, rank: e.target.value})} />
                      </div>
                   </div>
                </form>
             </div>
             
             <div className="p-6 sm:p-8 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-3 shrink-0">
                <button type="submit" form="hod-form" disabled={isSubmitting} className="flex-[2] bg-ncc-navy text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-2">
                   {editingUser ? 'Commit Registry' : 'Authorize Enlistment'} <ChevronRight size={16} />
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-slate-50 text-slate-400 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest border border-slate-100">Abort</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
