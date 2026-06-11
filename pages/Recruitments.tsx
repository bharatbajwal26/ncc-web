import { useState, useEffect, useCallback } from 'react';
import API from '../services/api';
import { 
  Check, X, Trash2, Anchor, Search, RefreshCw, TrendingUp
} from 'lucide-react';

interface Recruitment {
  _id: string; studentName: string; email: string; phone: string; course: string; wing: string; status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ASSIGNED'; createdAt: string;
}

const Recruitments = () => {
  const [recruitments, setRecruitments] = useState<Recruitment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchRecruitments = useCallback(async () => {
    try {
      const { data } = await API.get('/recruitments');
      setRecruitments(data);
    } catch (err) { console.error('Recruitment fetch failed'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchRecruitments(); }, [fetchRecruitments]);

  const handleStatusUpdate = async (id: string, status: 'APPROVED' | 'REJECTED' | 'ASSIGNED') => {
    try {
      await API.put(`/recruitments/${id}/status`, { status });
      fetchRecruitments();
    } catch (err) { alert('Update failed'); }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete application?')) {
      try {
        await API.delete(`/recruitments/${id}`);
        fetchRecruitments();
      } catch (err) { alert('Deletion Failed'); }
    }
  };

  const filteredRecruitments = recruitments.filter(e => e.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || e.email.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loading && recruitments.length === 0) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-ncc-navy border-t-ncc-red rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto animate-fade-in space-y-6 sm:space-y-10 pb-20 font-sans px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 sm:gap-8 bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 relative overflow-hidden group military-texture">
        <div className="absolute top-0 right-0 w-32 h-32 bg-ncc-navy/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
        <div className="space-y-2 text-left relative z-10">
          <div className="flex items-center gap-3">
             <div className="w-1 h-6 bg-ncc-red rounded-full shadow-[0_0_10px_#D32F2F]"></div>
             <h1 className="text-xl sm:text-3xl font-black text-ncc-navy uppercase tracking-tight italic leading-none">Recruitment Hub</h1>
          </div>
          <p className="text-slate-500 text-[8px] font-black uppercase tracking-[0.3em]">Official Induction Processing</p>
        </div>
        <div className="flex wrap items-center gap-3 relative z-10 w-full sm:w-auto">
           <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
              <input type="text" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-xs font-medium transition-all" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
           </div>
           <button onClick={fetchRecruitments} className="p-3 text-slate-400 hover:text-ncc-navy rounded-xl border border-slate-100 bg-white"><RefreshCw size={18} className={loading ? 'animate-spin' : ''} /></button>
        </div>
      </div>
      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
        <div className="divide-y divide-slate-100">
           {filteredRecruitments.map((en) => (
             <div key={en._id} className="p-5 sm:p-8 hover:bg-slate-50/50 transition-colors group relative overflow-hidden military-texture">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-ncc-navy text-white flex items-center justify-center font-black text-lg shadow-lg group-hover:rotate-6 transition-transform">{en.studentName.charAt(0)}</div>
                      <div className="text-left">
                         <p className="font-black text-ncc-navy uppercase text-sm sm:text-base tracking-tight italic leading-none group-hover:text-ncc-red transition-colors">Jai Hind CADET {en.studentName}</p>
                         <div className="flex items-center gap-3 mt-1.5 text-[8px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest"><span className="flex items-center gap-1.5"><Anchor size={10} className="text-ncc-red/30" /> {en.wing}</span><span className="hidden sm:inline">•</span><span className="truncate max-w-[120px]">{en.course}</span></div>
                      </div>
                   </div>
                   <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-4 sm:pt-0">
                      <span className={`px-4 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest border ${en.status === 'APPROVED' ? 'bg-blue-50 text-blue-600 border-blue-100' : en.status === 'ASSIGNED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : en.status === 'REJECTED' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>{en.status}</span>
                      <div className="flex gap-2">
                        {en.status === 'PENDING' && (
                          <><button onClick={() => handleStatusUpdate(en._id, 'APPROVED')} className="p-2 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100"><Check size={16} /></button><button onClick={() => handleStatusUpdate(en._id, 'REJECTED')} className="p-2 bg-red-50 text-red-600 rounded-lg border border-red-100"><X size={16} /></button></>
                        )}
                        {en.status === 'APPROVED' && <button onClick={() => handleStatusUpdate(en._id, 'ASSIGNED')} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[7px] font-black uppercase tracking-widest border border-blue-100">Assign</button>}
                        <button onClick={() => handleDelete(en._id)} className="p-2 text-slate-300 hover:text-ncc-red transition-all"><Trash2 size={16} /></button>
                      </div>
                   </div>
                </div>
             </div>
           ))}
        </div>
        {filteredRecruitments.length === 0 && (
          <div className="p-20 text-center space-y-4 bg-slate-50/30 military-texture"><TrendingUp size={32} className="text-slate-100 mx-auto" /><p className="text-slate-300 font-black uppercase text-[10px] tracking-[0.3em]">Induction Queue Clear</p></div>
        )}
      </div>
    </div>
  );
};

export default Recruitments;
