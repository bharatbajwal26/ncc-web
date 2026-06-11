import { useState, useEffect, useCallback } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, MapPin, Plus, Trash2, X, Heart, FileText, ChevronRight, CheckCircle, Zap, Clock, RefreshCw
} from 'lucide-react';

interface Camp {
  _id: string; title: string; description: string; category: string; startDate: string; endDate: string; location: string;
}

const Camps = () => {
  const [camps, setCamps] = useState<Camp[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState<Camp | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const [formData, setFormData] = useState({ title: '', description: '', category: 'CAMP', startDate: '', endDate: '', location: '' });
  const [applyRemarks, setApplyRemarks] = useState('');
  const canManage = user?.role === 'ADMIN' || user?.role === 'SUB_ADMIN';

  const fetchCamps = useCallback(async () => {
    try {
      const { data } = await API.get('/camps');
      setCamps(data);
    } catch (err) { console.error('Failed to fetch camps'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchCamps(); }, [fetchCamps]);

  const getStatus = (start: string, end: string) => {
    const now = new Date();
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (now < startDate) {
      const diff = Math.ceil((startDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return { label: `Starts in ${diff}d`, color: 'bg-amber-500', icon: <Clock size={10} /> };
    }
    if (now >= startDate && now <= endDate) return { label: 'Active Now', color: 'bg-ncc-red animate-pulse', icon: <Zap size={10} /> };
    return { label: 'Concluded', color: 'bg-slate-400', icon: <CheckCircle size={10} /> };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await API.post('/camps', formData);
      fetchCamps();
      setShowModal(false);
      setFormData({ title: '', description: '', category: 'CAMP', startDate: '', endDate: '', location: '' });
    } catch (err) { alert('Operational Error'); }
    finally { setIsSubmitting(false); }
  };

  const handleApply = async (id: string) => {
    setIsSubmitting(true);
    try {
      await API.post(`/camps/${id}/apply`, { remarks: applyRemarks });
      alert('Interest Logged Successfully!');
      setApplyRemarks('');
      setSelectedCamp(null);
    } catch (err: any) { alert(err.response?.data?.message || 'Failed to express interest.'); }
    finally { setIsSubmitting(false); }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('CRITICAL: Permanently delete this signal?')) {
      try {
        await API.delete(`/camps/${id}`);
        fetchCamps();
      } catch (err) { alert('Deletion Failed.'); }
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-ncc-navy border-t-ncc-red rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-[1400px] mx-auto animate-fade-in pb-32 px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center mb-10 gap-6 bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 relative overflow-hidden military-texture group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-ncc-red/5 rounded-full -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-110"></div>
        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-ncc-red/10 text-ncc-red rounded-lg border border-ncc-red/20">
             <div className="w-1.5 h-1.5 bg-ncc-red rounded-full animate-pulse"></div>
             <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest italic">Operational Signals</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-ncc-navy tracking-tight uppercase leading-none italic">Tactical Briefs</h1>
          <p className="text-slate-400 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.3em] pt-1">Authorized Deployment Intel</p>
        </div>
        {canManage && (
          <button onClick={() => setShowModal(true)} className="w-full lg:w-auto bg-ncc-navy text-white px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest active:scale-95 shadow-xl relative z-10 group">
            <Plus size={18} className="group-hover:rotate-90 transition-transform duration-500" /> Initialize Signal
          </button>
        )}
      </div>

      {camps.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-10">
          {camps.map((camp) => {
            const status = getStatus(camp.startDate, camp.endDate);
            return (
              <div key={camp._id} className="flex flex-col group border-l-[8px] border-l-ncc-navy hover:border-l-ncc-red transition-all duration-500 bg-white rounded-[1.5rem] shadow-sm hover:shadow-xl military-texture overflow-hidden relative text-left">
                <div className="p-6 sm:p-8 flex-1 relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 text-white text-[7px] font-black uppercase tracking-widest rounded bg-ncc-navy shadow-sm`}>{camp.category}</span>
                        <span className={`px-2 py-0.5 text-white text-[7px] font-black uppercase tracking-widest rounded flex items-center gap-1 shadow-sm ${status.color}`}>
                           {status.icon} {status.label}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-ncc-navy uppercase tracking-tight italic group-hover:text-ncc-red transition-colors leading-tight">{camp.title}</h3>
                    </div>
                    {canManage && <button onClick={() => handleDelete(camp._id)} className="p-2 text-slate-200 hover:text-ncc-red transition-all active:scale-90"><Trash2 size={18} /></button>}
                  </div>
                  <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100 mb-6 group-hover:bg-white transition-colors duration-500">
                    <p className="text-slate-600 font-medium text-xs sm:text-sm leading-relaxed italic opacity-80 line-clamp-3">"{camp.description}"</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-slate-100 text-ncc-red shadow-sm group-hover:shadow-md transition-all"><Calendar size={18} /></div>
                       <div className="min-w-0">
                          <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Operation Window</p>
                          <p className="text-[10px] font-bold text-ncc-navy uppercase truncate italic">{new Date(camp.startDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} • {new Date(camp.endDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-slate-100 text-ncc-navy shadow-sm group-hover:shadow-md transition-all"><MapPin size={18} /></div>
                       <div className="min-w-0">
                          <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Attendance Point</p>
                          <p className="text-[10px] font-bold text-ncc-navy uppercase truncate italic">{camp.location}</p>
                       </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                     {!canManage && (
                        <button onClick={() => setSelectedCamp(camp)} className="flex-[2] bg-ncc-red text-white py-3.5 rounded-xl font-black text-[9px] uppercase tracking-[0.2em] hover:bg-ncc-navy transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-ncc-red/20">
                          <Heart size={14} /> Enlist Interest
                        </button>
                     )}
                     <button className="flex-1 bg-slate-50 text-slate-400 border border-slate-100 py-3.5 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-white hover:text-ncc-navy transition-all flex items-center justify-center gap-2 active:scale-95">
                        <FileText size={14} /> Briefing
                     </button>
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-ncc-navy opacity-[0.03] group-hover:scale-150 transition-transform duration-1000 rounded-full"></div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] p-20 text-center border-2 border-dashed border-slate-200 military-texture animate-pulse">
           <Zap size={40} className="text-slate-100 mx-auto mb-4" />
           <p className="text-slate-300 font-black uppercase text-[10px] tracking-[0.5em]">No Active Signals Detected</p>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-ncc-navy-dark/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-10 z-[100] animate-fade-in">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-2xl w-full max-h-[95vh] flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-ncc-red shadow-[0_0_15px_#D32F2F]"></div>
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white z-10 shrink-0">
               <div className="text-left">
                  <h3 className="text-lg sm:text-2xl font-black text-ncc-navy uppercase tracking-tight italic leading-none">Initialize Signal</h3>
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.4em] mt-2">Attendance Input Node</p>
               </div>
               <button onClick={() => setShowModal(false)} className="p-2 bg-slate-50 text-slate-300 hover:text-ncc-red rounded-xl border border-slate-100 transition-all active:scale-90"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 custom-scrollbar bg-[#FAFAFA] military-texture">
               <form id="camp-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1.5 text-left"><label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Mission Heading</label><input type="text" required className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-bold uppercase shadow-sm" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="e.g. ATC Mission-I" /></div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1.5 text-left"><label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label><select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase shadow-sm" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}><option value="CAMP">CAMP</option><option value="RECRUITMENT">RECRUITMENT</option><option value="GENERAL">NOTICE</option></select></div>
                     <div className="space-y-1.5 text-left"><label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Attendance Point</label><input type="text" required className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold shadow-sm" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} placeholder="Location" /></div>
                  </div>
                  <div className="space-y-1.5 text-left"><label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Tactical Brief</label><textarea required className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl h-32 resize-none text-xs font-medium leading-relaxed shadow-sm" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Detailed Mission Objective..." /></div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1.5 text-left"><label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Commencement</label><input type="date" required className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold shadow-sm" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} /></div>
                     <div className="space-y-1.5 text-left"><label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Termination</label><input type="date" required className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold shadow-sm" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} /></div>
                  </div>
               </form>
            </div>
            <div className="p-6 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-3">
               <button type="submit" form="camp-form" disabled={isSubmitting} className="flex-[2] bg-ncc-navy text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-ncc-navy-dark active:scale-95 shadow-xl flex items-center justify-center gap-2 group">
                  {isSubmitting ? <RefreshCw className="animate-spin" size={14} /> : 'Broadcast Signal'} <ChevronRight size={16} />
               </button>
               <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-slate-50 text-slate-400 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest border border-slate-100 active:scale-95">Abort</button>
            </div>
          </div>
        </div>
      )}

      {selectedCamp && !canManage && (
         <div className="fixed inset-0 bg-ncc-navy-dark/95 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-fade-in">
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 max-w-xl w-full relative overflow-hidden shadow-2xl border border-white/20">
               <div className="absolute top-0 left-0 w-full h-1.5 bg-ncc-red shadow-[0_0_10px_#D32F2F]"></div>
               <div className="space-y-8">
                  <div className="text-center space-y-3">
                     <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto border border-red-100 shadow-xl shadow-red-500/5 animate-pulse"><Heart size={32} className="text-ncc-red" /></div>
                     <h2 className="text-xl sm:text-2xl font-black text-ncc-navy uppercase tracking-tight italic">Operational Interest</h2>
                     <div className="px-4 py-1.5 bg-ncc-navy text-white rounded-lg inline-block text-[8px] font-black uppercase tracking-widest">{selectedCamp.title}</div>
                  </div>
                  <div className="space-y-1.5 text-left">
                     <label className="text-[8px] font-black uppercase tracking-widest text-slate-400 ml-1">Motivation Brief</label>
                     <textarea className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-medium h-32 resize-none transition-all shadow-inner" placeholder="Why do you wish to volunteer?" value={applyRemarks} onChange={(e) => setApplyRemarks(e.target.value)}></textarea>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                     <button onClick={() => setSelectedCamp(null)} className="flex-1 py-4 rounded-xl text-slate-400 font-black uppercase text-[10px] tracking-widest border border-slate-200 active:scale-95 transition-all">Cancel</button>
                     <button onClick={() => handleApply(selectedCamp._id)} disabled={isSubmitting} className="flex-[2] bg-ncc-navy text-white py-4 rounded-xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 group">
                        {isSubmitting ? <RefreshCw className="animate-spin" size={14} /> : <Zap size={14} className="group-hover:animate-pulse" />} Transmit Interest
                     </button>
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default Camps;
