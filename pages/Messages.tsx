import React, { useState } from 'react';
import API from '../services/api';
import { Send, Users, Shield, User, ChevronRight, CheckCircle, AlertCircle, Mail, MessageSquare, RefreshCw } from 'lucide-react';

const Messages = () => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    
    try {
      await API.post('/messages/broadcast', { 
        subject, 
        message, 
        targetRole: targetRole || undefined 
      });
      setStatus('Operational Signal Transmitted Successfully!');
      setSubject('');
      setMessage('');
      setTargetRole('');
    } catch (err: any) {
      setStatus(err.response?.data?.message || 'Signal transmission failed. Verify HQ settings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto animate-fade-in space-y-10 px-4 sm:px-6 pb-20 font-sans">
      {/* HEADER */}
      <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-sm border border-slate-200 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-ncc-red/5 rounded-full -mr-16 -mt-16 transition-transform duration-1000 group-hover:scale-110"></div>
        <div className="space-y-4 relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-ncc-red/10 text-ncc-red rounded-xl border border-ncc-red/20">
             <div className="w-2 h-2 bg-ncc-red rounded-full animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-[0.3em]">Secure Communication Node</span>
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-ncc-navy tracking-tight uppercase leading-none italic">Signal Comms</h1>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">Broadcast official orders and tactical updates via secure signals.</p>
          </div>
        </div>
      </div>

      {status && (
        <div className={`p-6 rounded-2xl border-2 flex items-center gap-4 animate-fade-in ${status.includes('Successfully') ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-ncc-red/5 border-ncc-red/20 text-ncc-red'}`}>
          {status.includes('Successfully') ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
          <span className="text-sm font-black uppercase tracking-widest leading-tight">{status}</span>
        </div>
      )}

      <div className="bg-white p-8 sm:p-12 rounded-[3rem] shadow-sm border border-slate-200 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-ncc-navy/5 rounded-full blur-3xl -ml-32 -mb-32"></div>
        
        <form onSubmit={handleSend} className="space-y-10 relative z-10">
          {/* TARGET SELECTOR */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 ml-1">
               <Users size={16} className="text-ncc-navy/40" />
               <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Target Deployment Scope</label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button
                type="button"
                onClick={() => setTargetRole('')}
                className={`flex flex-col items-center justify-center gap-4 p-8 rounded-[2rem] border-2 transition-all duration-500 ${
                  targetRole === '' 
                  ? 'bg-ncc-navy text-white border-ncc-navy shadow-2xl shadow-ncc-navy/20 scale-[1.02]' 
                  : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-ncc-navy/20 hover:bg-white hover:text-ncc-navy'
                }`}
              >
                <Users size={32} className={targetRole === '' ? 'text-ncc-gold' : 'text-slate-200'} />
                <span className="text-xs font-black uppercase tracking-[0.2em]">Entire Unit</span>
              </button>
              <button
                type="button"
                onClick={() => setTargetRole('CADET')}
                className={`flex flex-col items-center justify-center gap-4 p-8 rounded-[2rem] border-2 transition-all duration-500 ${
                  targetRole === 'CADET' 
                  ? 'bg-ncc-navy text-white border-ncc-navy shadow-2xl shadow-ncc-navy/20 scale-[1.02]' 
                  : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-ncc-navy/20 hover:bg-white hover:text-ncc-navy'
                }`}
              >
                <User size={32} className={targetRole === 'CADET' ? 'text-ncc-sky' : 'text-slate-200'} />
                <span className="text-xs font-black uppercase tracking-[0.2em]">Cadets Only</span>
              </button>
              <button
                type="button"
                onClick={() => setTargetRole('SUB_ADMIN')}
                className={`flex flex-col items-center justify-center gap-4 p-8 rounded-[2rem] border-2 transition-all duration-500 ${
                  targetRole === 'SUB_ADMIN' 
                  ? 'bg-ncc-navy text-white border-ncc-navy shadow-2xl shadow-ncc-navy/20 scale-[1.02]' 
                  : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-ncc-navy/20 hover:bg-white hover:text-ncc-navy'
                }`}
              >
                <Shield size={32} className={targetRole === 'SUB_ADMIN' ? 'text-ncc-red' : 'text-slate-200'} />
                <span className="text-xs font-black uppercase tracking-[0.2em]">Staff Only</span>
              </button>
            </div>
          </div>

          {/* MESSAGE FIELDS */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 ml-1">
                 <Mail size={16} className="text-ncc-navy/40" />
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Signal Subject</label>
              </div>
              <input
                type="text"
                className="w-full min-h-[56px] px-6 py-4 bg-slate-50 border border-slate-200 rounded-[1.25rem] focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white focus:border-ncc-navy outline-none text-base font-black uppercase placeholder:text-slate-300 transition-all shadow-sm"
                placeholder="e.g., URGENT: DRILL SCHEDULE MODIFICATION"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 ml-1">
                 <MessageSquare size={16} className="text-ncc-navy/40" />
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Operational Message</label>
              </div>
              <textarea
                className="w-full min-h-[260px] px-6 py-5 bg-slate-50 border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-ncc-navy/5 focus:bg-white focus:border-ncc-navy outline-none text-base font-medium leading-relaxed placeholder:text-slate-300 transition-all shadow-sm resize-y"
                placeholder="ENTER DETAILED SIGNAL INSTRUCTIONS AND COORDINATES..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-6 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-4 shadow-2xl group ${
              loading 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-ncc-navy text-white hover:bg-ncc-red active:scale-[0.98] shadow-ncc-navy/20'
            }`}
          >
            {loading ? (
              <div className="flex items-center gap-4">
                <RefreshCw className="animate-spin" size={20} />
                <span>Transmitting Signal...</span>
              </div>
            ) : (
              <>
                <Send size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                Transmit Tactical Signal
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform opacity-50" />
              </>
            )}
          </button>
        </form>
      </div>
      
      <div className="flex justify-center pb-10">
        <div className="flex items-center gap-8 opacity-20">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-ncc-red"></div>
            <span className="text-[9px] font-black uppercase tracking-widest text-ncc-navy">Encrypted</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-ncc-navy"></div>
            <span className="text-[9px] font-black uppercase tracking-widest text-ncc-navy">Broadcast</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-ncc-sky"></div>
            <span className="text-[9px] font-black uppercase tracking-widest text-ncc-navy">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
