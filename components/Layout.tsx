import { useState } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NCCLogo from './NCCLogo';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  LogOut, 
  Menu, 
  X, 
  Shield, 
  User as UserIcon,
  Activity,
  Command,
  Mail,
  Zap
} from 'lucide-react';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAdmin = user?.role === 'ADMIN';
  const isSubAdmin = user?.role === 'SUB_ADMIN';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const NavItem = ({ to, icon, label, active, onClick }: any) => (
    <Link
      to={to}
      onClick={onClick}
      className={`
        flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden
        ${active 
          ? 'bg-ncc-navy text-white shadow-xl shadow-ncc-navy/20' 
          : 'text-slate-400 hover:bg-slate-50 hover:text-ncc-navy'}
      `}
    >
      <div className={`transition-transform duration-500 group-hover:scale-110 ${active ? 'text-ncc-gold' : ''}`}>
        {icon}
      </div>
      <span className="font-black text-[10px] uppercase tracking-widest">{label}</span>
      {active && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-ncc-red rounded-l-full shadow-[0_0_10px_#D32F2F]"></div>
      )}
    </Link>
  );

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans selection:bg-ncc-navy selection:text-white overflow-hidden">
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 relative z-30 military-texture">
        <div className="p-8 border-b border-slate-100 flex items-center gap-4">
           <div className="relative group">
              <div className="absolute inset-0 bg-ncc-navy blur-xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <NCCLogo size={40} className="text-ncc-navy relative z-10 transition-transform group-hover:rotate-6" />
           </div>
           <div className="text-left">
              <h1 className="text-lg font-black text-ncc-navy uppercase tracking-tighter leading-none italic">Command HQ</h1>
              <p className="text-[7px] font-black text-ncc-red uppercase tracking-[0.4em] mt-1">79 Uttarakhand BN</p>
           </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto no-scrollbar">
          <NavItem to="/dashboard" icon={<LayoutDashboard size={20} />} label="Operational Hub" active={location.pathname === '/dashboard'} />
          {(isAdmin || isSubAdmin) && (
            <NavItem to="/attendance" icon={<Users size={20} />} label="Attendance" active={location.pathname === '/attendance' || location.pathname === '/scan-attendance'} />
          )}
          {(isAdmin || isSubAdmin) && (
            <NavItem to="/recruitments" icon={<Zap size={20} />} label="Induction" active={location.pathname === '/recruitments'} />
          )}
          {(isAdmin || isSubAdmin) && (
            <NavItem to="/messages" icon={<Mail size={20} />} label="Signals" active={location.pathname === '/messages'} />
          )}
          <NavItem to="/camps" icon={<FileText size={20} />} label="Briefings" active={location.pathname === '/camps'} />
          {isAdmin && (
             <NavItem to="/cms" icon={<Activity size={20} />} label="Intelligence" active={location.pathname === '/cms'} />
          )}
          {isAdmin && (
            <NavItem to="/admin" icon={<Shield size={20} />} label="Authority" active={location.pathname === '/admin'} />
          )}
          <NavItem to="/profile" icon={<UserIcon size={20} />} label="Personnel File" active={location.pathname === '/profile'} />
        </nav>

        <div className="p-6 mt-auto border-t border-slate-100 bg-slate-50/50">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-6 py-4 text-slate-400 hover:text-ncc-red hover:bg-red-50 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="lg:hidden h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-40 shrink-0">
          <div className="flex items-center gap-3">
             <NCCLogo size={32} className="text-ncc-navy" />
             <h1 className="text-sm font-black text-ncc-navy uppercase tracking-tighter italic">Command HQ</h1>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2.5 bg-slate-100 text-ncc-navy rounded-xl border border-slate-200 active:scale-95 transition-all">
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 bg-ncc-navy-dark/95 backdrop-blur-md z-[100] p-6 flex flex-col animate-fade-in">
             <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                   <NCCLogo size={32} className="text-white" />
                   <h1 className="text-sm font-black text-white uppercase tracking-tighter italic">Command HQ</h1>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2.5 bg-white/10 text-white rounded-xl border border-white/10"><X size={20} /></button>
             </div>
             <nav className="space-y-2 flex-1 overflow-y-auto no-scrollbar">
                <NavItem to="/dashboard" icon={<LayoutDashboard size={20} />} label="Operational Hub" active={location.pathname === '/dashboard'} onClick={() => setIsMobileMenuOpen(false)} />
                {(isAdmin || isSubAdmin) && (
                   <NavItem to="/attendance" icon={<Users size={20} />} label="Attendance" active={location.pathname === '/attendance'} onClick={() => setIsMobileMenuOpen(false)} />
                )}
                <NavItem to="/camps" icon={<FileText size={20} />} label="Briefings" active={location.pathname === '/camps'} onClick={() => setIsMobileMenuOpen(false)} />
                <NavItem to="/profile" icon={<UserIcon size={20} />} label="Personnel File" active={location.pathname === '/profile'} onClick={() => setIsMobileMenuOpen(false)} />
             </nav>
             <div className="mt-6 pt-6 border-t border-white/10">
                <button onClick={handleLogout} className="w-full flex items-center gap-4 px-6 py-4 text-white hover:text-ncc-red transition-all font-black text-[10px] uppercase tracking-widest"><LogOut size={20} /> Sign Out</button>
             </div>
          </div>
        )}

        <main className="flex-1 overflow-y-auto p-4 sm:p-10 bg-[#F8FAFC] relative custom-scrollbar scroll-smooth min-h-0">
          <div className="relative z-10 max-w-7xl mx-auto">
             <div className="hidden sm:flex items-center justify-between mb-8 pb-6 border-b border-slate-200/60">
                <div className="flex items-center gap-3 text-slate-400">
                   <Command size={14} />
                   <span className="text-[10px] font-black uppercase tracking-[0.4em]">{location.pathname.split('/')[1] || 'Home Center'}</span>
                   <span className="text-ncc-red font-black">/ /</span>
                   <span className="text-ncc-navy font-black text-[10px] uppercase tracking-widest animate-pulse">Session Active</span>
                </div>
                <div className="px-5 py-2.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-3 text-[10px] font-black text-ncc-navy uppercase tracking-widest">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10B981]"></div>
                   Jai Hind {(user as any)?.post && (user as any)?.post !== 'NONE' ? (user as any)?.post : user?.rank} {user?.name}
                </div>
             </div>
             <Outlet />
          </div>
          <div className="fixed bottom-[-10vw] right-[-10vw] w-[40vw] h-[40vw] bg-ncc-navy/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
