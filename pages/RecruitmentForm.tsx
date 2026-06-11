import React, { useState } from 'react';
import API from '../services/api';
import { ShieldCheck, User, Mail, Phone, BookOpen, ChevronRight, ArrowLeft, Anchor, X, Command } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RecruitmentForm = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    studentName: user?.name || '',
    email: user?.email || '',
    phone: '',
    course: '',
    wing: 'ARMY'
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await API.post('/recruitments', formData);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Transmission failed. Please verify your data.');
    }
  };

  if (submitted) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 relative overflow-hidden font-sans py-20 military-texture">
        <div className="bg-white p-8 sm:p-12 rounded-3xl w-full max-w-[500px] text-center border border-slate-100 shadow-2xl relative z-10 animate-fade-in">
          <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-emerald-100">
            <ShieldCheck className="text-emerald-500 w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-ncc-navy tracking-tight mb-3 italic">Signal Logged</h2>
          <p className="text-slate-600 text-xs font-medium mb-8 leading-relaxed italic">
            Your recruitment application for <span className="text-ncc-red font-bold underline">79UK BN</span> has been securely transmitted.
          </p>
          <Link to="/" className="w-full bg-ncc-navy text-white py-3.5 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-ncc-navy-dark transition-all flex items-center justify-center gap-3 active:scale-95 shadow-lg shadow-ncc-navy/20">
            <ArrowLeft size={16} /> Return to Command
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans py-12 sm:py-20 military-texture">
      <div className="w-full max-w-[900px] relative z-10 animate-fade-in">
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col md:flex-row">
          {/* Left Branding Panel */}
          <div className="bg-ncc-navy md:w-2/5 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden shrink-0 border-b-8 md:border-b-0 md:border-r-8 border-ncc-red">
             <div className="absolute inset-0 bg-military-texture opacity-10"></div>
             <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-30 mix-blend-overlay" alt="Recruitment" />
             </div>
             <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                  <Command className="w-6 h-6 text-ncc-gold animate-spin [animation-duration:10s]" />
                </div>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tighter leading-none italic stencil-text">
                  Enlist <br/> Now
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed italic border-l-2 border-ncc-red pl-4 opacity-80">
                  "Unity and Discipline" - Embark on a career of character and national service.
                </p>
             </div>
             
             <div className="relative z-10 mt-10 space-y-3">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                   <p className="text-[7px] font-black text-ncc-sky uppercase tracking-widest mb-0.5">Assigned Unit</p>
                   <p className="text-[10px] font-bold uppercase italic">79 Uttarakhand BN</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                   <p className="text-[7px] font-black text-ncc-red uppercase tracking-widest mb-0.5">Operation</p>
                   <p className="text-[10px] font-bold uppercase italic">Induction 2026</p>
                </div>
             </div>
          </div>
          
          {/* Right Form Panel */}
          <div className="p-8 sm:p-12 md:w-3/5 bg-white">
            <div className="flex justify-between items-start mb-8 sm:mb-12">
               <div className="space-y-1">
                  <h2 className="text-xl sm:text-3xl font-black text-ncc-navy tracking-tight italic leading-none">Recruitment</h2>
                  <p className="text-slate-400 font-bold text-[8px] uppercase tracking-[0.4em]">Official Enrolment Node</p>
               </div>
               <Link to="/" className="p-2.5 bg-slate-50 text-slate-300 hover:text-ncc-red rounded-xl transition-all border border-slate-100">
                  <X size={20} />
               </Link>
            </div>
            
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl mb-8 text-[10px] font-bold flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              <div className="space-y-2 text-left">
                <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Candidate Identity</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-ncc-navy transition-colors" />
                  <input type="text" className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none text-xs font-bold transition-all uppercase" placeholder="Aryan Sharma" value={formData.studentName} onChange={(e) => setFormData({...formData, studentName: e.target.value})} required />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Communication</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-ncc-navy transition-colors" />
                    <input type="email" className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none text-xs font-bold transition-all" placeholder="name@unit.mil" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                  </div>
                </div>
                <div className="space-y-2 text-left">
                  <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Contact Signal</label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-ncc-navy transition-colors" />
                    <input type="tel" className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none text-xs font-bold transition-all" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2 text-left">
                  <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Academic Stream</label>
                  <div className="relative group">
                    <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-ncc-navy transition-colors" />
                    <input type="text" className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none text-xs font-bold transition-all uppercase" placeholder="B.Sc - Year 1" value={formData.course} onChange={(e) => setFormData({...formData, course: e.target.value})} required />
                  </div>
                </div>
                <div className="space-y-2 text-left">
                  <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Target Wing</label>
                  <div className="relative group">
                    <Anchor className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-ncc-navy transition-colors" />
                    <select className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white outline-none text-[10px] font-black uppercase appearance-none cursor-pointer" value={formData.wing} onChange={(e) => setFormData({...formData, wing: e.target.value as any})}>
                      <option value="ARMY">Army Wing (Khaki)</option>
                      <option value="NAVY">Naval Wing (White)</option>
                      <option value="AIR">Air Wing (Sky Blue)</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <button type="submit" className="w-full bg-ncc-navy text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-ncc-red active:scale-[0.98] transition-all shadow-xl shadow-ncc-navy/20 flex items-center justify-center gap-3 group">
                  Transmit Application <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentForm;
