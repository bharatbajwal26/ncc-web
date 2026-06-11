import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NCCLogo from './NCCLogo';
import { Globe, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className="bg-ncc-navy text-white py-1 px-6 border-b border-white/5 relative overflow-hidden z-[70]">
         <div className="absolute inset-0 bg-military-texture opacity-10"></div>
         <div className="max-w-7xl mx-auto flex justify-between items-center relative z-10 text-[7px] sm:text-[9px] font-black uppercase tracking-[0.3em]">
            <div className="flex gap-4 sm:gap-8 items-center">
               <span className="flex items-center gap-1.5 opacity-60"><Globe size={10} /> GOVT. OF INDIA</span>
               <span className="hidden md:inline opacity-60 italic">MINISTRY OF DEFENCE</span>
            </div>
            <div className="flex gap-4 items-center">
               <span className="text-ncc-sky italic hidden sm:inline">Unity and Discipline</span>
               <div className="flex gap-1">
                  {[ 'A-', 'A', 'A+' ].map(btn => (
                    <button key={btn} className="w-5 h-5 flex items-center justify-center rounded bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">{btn}</button>
                  ))}
               </div>
            </div>
         </div>
      </div>

      <nav className={`sticky top-0 w-full z-50 transition-all duration-500 bg-white border-b border-slate-200 shadow-sm py-2 sm:py-3`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
             <div className="relative">
                <div className="absolute inset-0 bg-ncc-navy blur-xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <NCCLogo size={32} className="sm:w-[40px] sm:h-[40px] text-ncc-navy relative z-10 transition-all" />
             </div>
             <div className="text-left leading-none">
                <h1 className="font-black text-ncc-navy tracking-tighter uppercase text-sm sm:text-xl italic leading-none">79UK BN NCC</h1>
                <p className="font-black text-ncc-red uppercase tracking-[0.3em] mt-0.5 text-[6px] sm:text-[8px] leading-none">Nainital Command</p>
             </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
             {[
               { name: 'Home', path: '/' },
               { name: 'Leadership', path: '/leadership' },
               { name: 'Wings', path: '/wings' },
               { name: 'Enrolment', path: '/register-ncc' }
             ].map((link) => (
               <Link 
                key={link.path} 
                to={link.path} 
                className={`text-[10px] font-black uppercase tracking-widest transition-all relative group ${isActive(link.path) ? 'text-ncc-red' : 'text-ncc-navy/60 hover:text-ncc-navy'}`}
               >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-ncc-red transition-all ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
               </Link>
             ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
             <Link to="/login" className="hidden sm:inline-flex font-black text-[9px] uppercase tracking-widest transition-all px-5 py-2 rounded-lg border bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100">Portal</Link>
             <Link to="/register-ncc" className="hidden sm:inline-flex bg-ncc-navy text-white px-6 py-2.5 rounded-lg font-black text-[9px] uppercase tracking-widest hover:bg-ncc-red transition-all shadow-lg active:scale-95">
                Join Force
             </Link>
             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 rounded-lg transition-all bg-slate-100 text-ncc-navy border border-slate-200 active:scale-95">
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
             </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-slate-200 p-6 space-y-2 animate-fade-in shadow-2xl rounded-b-[2rem] z-[100] military-texture max-h-[calc(100vh-80px)] overflow-y-auto">
             {['Home', 'Leadership', 'Wings', 'Enrolment'].map((item) => (
               <Link 
                key={item} 
                to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} 
                onClick={() => setIsMenuOpen(false)} 
                className="block text-xl font-black text-ncc-navy py-4 border-b border-slate-50 uppercase tracking-tighter italic"
               >
                 {item}
               </Link>
             ))}
             <div className="flex gap-3 pt-6">
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex-1 bg-slate-50 border border-slate-200 text-ncc-navy py-3.5 rounded-xl text-center font-black text-[9px] uppercase tracking-widest">Portal</Link>
                <Link to="/register-ncc" onClick={() => setIsMenuOpen(false)} className="flex-1 bg-ncc-red text-white py-3.5 rounded-xl text-center font-black text-[9px] uppercase tracking-widest shadow-lg shadow-ncc-red/20">Enlist</Link>
             </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Header;
