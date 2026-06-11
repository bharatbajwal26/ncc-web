import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { 
  Users, Calendar, Mail, FileText, CheckCircle, Clock, Shield, TrendingUp, Activity, Fingerprint, ChevronRight, Sunrise, Sun, Sunset, Moon, Zap, Command
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalCadets: 0, activeCamps: 0, pendingEnrollments: 0 });
  const [greeting, setGreeting] = useState('');
  const [greetingIcon, setGreetingIcon] = useState<any>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) { setGreeting('Good Morning'); setGreetingIcon(<Sunrise className="text-ncc-gold" />); }
    else if (hour < 17) { setGreeting('Good Afternoon'); setGreetingIcon(<Sun className="text-ncc-gold" />); }
    else if (hour < 21) { setGreeting('Good Evening'); setGreetingIcon(<Sunset className="text-ncc-gold" />); }
    else { setGreeting('Jai Hind'); setGreetingIcon(<Moon className="text-ncc-sky" />); }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const [cadets, camps, enrollments] = await Promise.all([ API.get('/auth/cadets'), API.get('/camps'), API.get('/recruitments') ]);
      setStats({ totalCadets: cadets.data.length, activeCamps: camps.data.length, pendingEnrollments: enrollments.data.filter((e: any) => e.status === 'PENDING').length });
    } catch (err) { console.error('Dashboard stats failed'); }
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  const isAdmin = user?.role === 'ADMIN';
  const isSubAdmin = user?.role === 'SUB_ADMIN';

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-8 pb-20 font-sans px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-3xl bg-ncc-navy text-white shadow-2xl border-b-8 border-ncc-red group">
        <div className="absolute inset-0 opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"><img src="https://images.unsplash.com/photo-1579401734007-887e59689628?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover" alt="NCC Training" /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-ncc-navy via-ncc-navy/60 to-transparent"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-ncc-red/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="relative z-10 p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-6 max-w-2xl w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md"><div className="w-1.5 h-1.5 bg-ncc-gold rounded-full animate-ping"></div><span className="text-[7px] sm:text-[9px] font-black uppercase tracking-[0.3em] text-ncc-sky italic">Command Signal Active</span></div>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8">
              <div className="relative group">
                <div className="w-16 h-16 sm:w-32 sm:h-32 rounded-xl sm:rounded-[2rem] bg-white/10 border-2 border-white/20 flex items-center justify-center text-2xl sm:text-4xl font-black text-ncc-gold shadow-2xl overflow-hidden relative z-10 transition-transform group-hover:scale-[1.02]">{(user as any)?.profilePicture ? <img src={(user as any).profilePicture} className="w-full h-full object-cover" /> : user?.name.charAt(0)}</div>
                <div className="absolute -bottom-1 -right-1 bg-ncc-red text-white p-1.5 rounded-lg shadow-lg z-20 border border-white/20"><Shield size={10} /></div>
              </div>
              <div className="text-center sm:text-left space-y-1">
                 <div className="flex flex-col sm:flex-row items-center gap-2"><span className="opacity-50">{greetingIcon}</span><p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-ncc-sky">{greeting}, Jai Hind</p></div>
                 <h1 className="text-xl sm:text-4xl md:text-5xl font-black tracking-tighter leading-none italic stencil-text uppercase">{(user as any)?.post && (user as any)?.post !== 'NONE' ? (user as any)?.post : user?.rank} {user?.name}</h1>
                 <p className="text-[7px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-[0.5em] pt-1">79 Uttarakhand Battalion • Nainital Command</p>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex bg-white/5 border border-white/10 p-8 rounded-[3rem] flex-col items-center justify-center text-center w-52 h-52 shadow-lg group hover:bg-white/10 transition-all military-texture">
            <Activity className="w-12 h-12 text-ncc-sky mb-2 group-hover:scale-110 transition-transform animate-pulse" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Combat Status</p>
            <p className="text-2xl font-black text-white uppercase tracking-tighter italic">Operational</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
        <StatCard icon={<Users size={16} />} label="Battalion Force" value={stats.totalCadets} color="navy" trend="Total Active" />
        <StatCard icon={<Calendar size={16} />} label="Mission Briefs" value={stats.activeCamps} color="red" trend={`${stats.activeCamps} Running`} />
        <StatCard icon={<Clock size={16} />} label="Induction Queue" value={stats.pendingEnrollments} color="gold" trend="Urgent Review" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8">
        <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-[1.5rem] sm:rounded-3xl shadow-sm border border-slate-200 overflow-hidden relative military-texture">
          <div className="absolute top-0 right-0 w-48 h-48 bg-ncc-navy/5 rounded-bl-[10rem] pointer-events-none opacity-50"></div>
          <div className="flex items-center justify-between mb-8 sm:mb-12 relative z-10">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-ncc-navy text-white rounded-lg shadow-lg shadow-ncc-navy/20"><Command size={18} /></div>
               <div className="text-left"><h2 className="text-lg sm:text-xl font-black text-ncc-navy uppercase tracking-tight italic leading-none">Command Terminal</h2><p className="text-[7px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-1">Authorized Access Sector</p></div>
            </div>
            <TrendingUp size={16} className="text-slate-200" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 relative z-10">
            {(isAdmin || isSubAdmin) && <CommandButton to="/attendance" icon={<CheckCircle size={18} />} title="Attendance" desc="Daily Signal Mark" color="emerald" />}
            {(isAdmin || isSubAdmin) && <CommandButton to="/messages" icon={<Mail size={18} />} title="Signals" desc="Unit-wide Comms" color="sky" />}
            {(isAdmin || isSubAdmin) && <CommandButton to="/recruitments" icon={<Fingerprint size={18} />} title="Induction" desc="New Asset Review" color="amber" />}
            <CommandButton to="/camps" icon={<FileText size={18} />} title="Field Briefs" desc="Tactical Updates" color="red" />
            {isAdmin && <CommandButton to="/cms" icon={<Zap size={18} />} title="Intelligence" desc="Portal Integrity" color="navy" />}
            {isAdmin && <CommandButton to="/admin" icon={<Shield size={18} />} title="Authority" desc="HOD Clearances" color="navy" />}
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-900 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-3xl border border-slate-800 flex flex-col relative overflow-hidden group shadow-2xl">
          <div className="absolute inset-0 bg-military-texture opacity-5"></div>
          <div className="absolute top-0 right-0 w-1 h-full bg-ncc-red"></div>
          <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3 italic relative z-10"><div className="w-1.5 h-4 bg-ncc-red rounded-full shadow-[0_0_10px_#D32F2F]"></div> Battalion Registry</h2>
          <div className="space-y-3 sm:space-y-4 flex-1 relative z-10">
            <NoticeItem date="30 MAY" text="Attendance algorithms updated for mobile telemetry." isNew />
            <NoticeItem date="28 MAY" text="Annual Training Camp (ATC) mission files localized." />
            <NoticeItem date="24 MAY" text="Force Interface synchronization completed successfully." />
          </div>
          <div className="mt-8 pt-6 border-t border-white/5 text-center relative z-10"><p className="text-[7px] sm:text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Official Command Archive</p></div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color, trend }: any) => {
  const colors: any = { navy: "text-ncc-navy bg-ncc-navy/5", red: "text-ncc-red bg-ncc-red/5", gold: "text-ncc-gold bg-ncc-gold/5" };
  return (
    <div className="bg-white p-4 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 hover:border-ncc-navy/20 transition-all group military-texture overflow-hidden"><div className={`${colors[color]} w-8 h-8 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-6 group-hover:rotate-6 transition-transform shadow-inner`}>{icon}</div><div className="space-y-0.5 sm:space-y-1"><p className="text-[7px] sm:text-[10px] text-slate-400 font-black uppercase tracking-widest">{label}</p><div className="flex items-end justify-between gap-2"><p className="text-xl sm:text-4xl font-[1000] text-ncc-navy truncate tracking-tighter italic">{value}</p><span className="text-[6px] sm:text-[8px] font-black text-slate-300 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100 uppercase tracking-widest">{trend}</span></div></div></div>
  );
};

const CommandButton = ({ to, icon, title, desc, color }: any) => {
  const colorMap: any = { emerald: "group-hover:bg-emerald-500", sky: "group-hover:bg-ncc-sky", amber: "group-hover:bg-ncc-gold", red: "group-hover:bg-ncc-red", navy: "group-hover:bg-ncc-navy" };
  return (
    <Link to={to} className="group bg-slate-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-200 hover:bg-white hover:shadow-xl transition-all flex items-center justify-between active:scale-[0.98] relative overflow-hidden"><div className="absolute inset-y-0 left-0 w-1 transition-all duration-300 bg-transparent group-hover:w-1.5 group-hover:bg-ncc-red"></div><div className="flex items-center gap-3 sm:gap-4 relative z-10"><div className={`w-8 h-8 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center text-ncc-navy border border-slate-200 shadow-sm transition-all group-hover:text-white ${colorMap[color]}`}>{icon}</div><div className="text-left"><p className="text-xs sm:text-base font-black text-ncc-navy uppercase tracking-tight italic leading-none">{title}</p><p className="text-[7px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1 truncate max-w-[120px]">{desc}</p></div></div><ChevronRight size={14} className="text-slate-300 group-hover:text-ncc-navy group-hover:translate-x-1 transition-all" /></Link>
  );
};

const NoticeItem = ({ date, text, isNew }: any) => (
  <div className={`p-3 sm:p-4 rounded-xl transition-all border ${isNew ? 'bg-white/10 border-ncc-red/30' : 'bg-white/5 border-white/5'} flex gap-3 items-start`}><div className="shrink-0 pt-1"><div className={`w-1.5 h-1.5 rounded-full ${isNew ? 'bg-ncc-red animate-pulse shadow-[0_0_8px_#D32F2F]' : 'bg-slate-700'}`}></div></div><div className="text-left space-y-1"><p className={`text-[7px] font-black uppercase tracking-widest ${isNew ? 'text-ncc-red' : 'text-slate-500'}`}>{date}</p><p className={`text-[9px] sm:text-[11px] font-bold leading-snug uppercase tracking-tight italic ${isNew ? 'text-white' : 'text-slate-400'}`}>{text}</p></div></div>
);

export default Dashboard;
