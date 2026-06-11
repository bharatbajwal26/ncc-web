import { Link } from 'react-router-dom';
import NCCLogo from './NCCLogo';
import { 
  MapPin, Phone, Mail, Share2, MessageSquare, Globe, ShieldCheck
} from 'lucide-react';

interface FooterProps {
  cms?: any;
}

const Footer = ({ cms = {} }: FooterProps) => {
  const t = (key: string, def: string) => cms[key] || def;

  return (
    <footer id="footer" className="bg-white py-12 sm:py-24 border-t border-slate-200 relative overflow-hidden military-texture">
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-ncc-red/5 rounded-full blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6 text-center lg:text-left">
               <div className="flex items-center gap-4 justify-center lg:justify-start">
                  <NCCLogo size={50} className="text-ncc-navy" />
                  <span className="text-2xl font-black text-ncc-navy tracking-tighter uppercase leading-[0.8] block italic">79UK BN <br/> NCC</span>
               </div>
               <p className="text-slate-500 text-xs leading-relaxed font-medium italic border-l-4 border-ncc-red pl-6 max-w-sm mx-auto lg:mx-0 text-left">Official digital command node for the 79 Uttarakhand Battalion NCC, Nainital.</p>
               <div className="flex gap-4 justify-center lg:justify-start">
                  {[Share2, MessageSquare, Globe, Mail].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-ncc-navy hover:bg-ncc-navy hover:text-white transition-all border border-slate-100"><Icon size={16} /></a>
                  ))}
               </div>
            </div>

            <div>
               <h4 className="text-[9px] font-black text-ncc-navy uppercase tracking-[0.4em] mb-8 border-b-2 border-slate-100 pb-3">Command Assets</h4>
               <ul className="space-y-4">
                  {['Home Node', 'Leadership', 'Wings', 'Portal'].map((link) => (
                    <li key={link}><Link to={link === 'Home Node' ? '/' : link === 'Portal' ? '/login' : `/${link.toLowerCase()}`} className="text-[10px] font-bold text-slate-400 hover:text-ncc-navy uppercase tracking-widest transition-all flex items-center gap-2 group"><div className="w-1 h-1 bg-ncc-red rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>{link}</Link></li>
                  ))}
               </ul>
            </div>

            <div>
               <h4 className="text-[9px] font-black text-ncc-navy uppercase tracking-[0.4em] mb-8 border-b-2 border-slate-100 pb-3">HQ Intel</h4>
               <ul className="space-y-6">
                  <li className="flex items-start gap-4 group max-w-xs mx-auto lg:mx-0"><div className="p-2.5 bg-slate-50 rounded-xl text-ncc-red group-hover:bg-ncc-red group-hover:text-white transition-all shrink-0"><MapPin size={16} /></div><span className="text-[11px] text-slate-600 font-bold uppercase tracking-tight leading-relaxed text-left">{t('footer_address', 'Nainital Command HQ, Uttarakhand')}</span></li>
                  <li className="flex items-center gap-4 group max-w-xs mx-auto lg:mx-0"><div className="p-2.5 bg-slate-50 rounded-xl text-ncc-red group-hover:bg-ncc-red group-hover:text-white transition-all shrink-0"><Phone size={16} /></div><span className="text-[11px] text-slate-600 font-bold uppercase tracking-tight leading-relaxed text-left">{t('footer_phone', '+91 05942 XXXXXX')}</span></li>
               </ul>
            </div>

            <div className="space-y-8">
               <div className="bg-ncc-navy p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
                  <ShieldCheck size={32} className="text-ncc-gold mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-[8px] font-black text-slate-400 leading-relaxed uppercase tracking-[0.2em]">Official Property of Ministry of Defence, Government of India.</p>
               </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 text-center">
             <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.4em] leading-relaxed">© 2026 79 Uttarakhand Battalion. All Rights Reserved. Jai Hind.</p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;
