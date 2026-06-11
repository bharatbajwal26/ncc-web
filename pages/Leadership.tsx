import { useState, useEffect } from 'react';
import API from '../services/api';
import NCCLogo from '../components/NCCLogo';
import { 
  Users,
  Award,
  ShieldCheck
} from 'lucide-react';

const LeaderSection = ({ name, title, image, bio, reverse, distinction }: any) => (
  <div className={`py-16 sm:py-24 lg:py-32 ${reverse ? 'bg-slate-50' : 'bg-white'} overflow-hidden relative`}>
     {reverse && <div className="absolute top-0 right-0 w-1/3 h-full bg-white -skew-x-12 translate-x-32 pointer-events-none opacity-50 hidden lg:block"></div>}
     <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse text-center lg:text-right' : 'lg:flex-row text-center lg:text-left'} gap-12 sm:gap-20 lg:gap-32 items-center`}>
           <div className="w-full lg:w-2/5">
              <div className="relative group max-w-sm mx-auto lg:mx-0">
                 <div className={`absolute -inset-4 sm:-inset-8 ${reverse ? 'bg-ncc-red' : 'bg-ncc-navy'} opacity-5 blur-[100px] rounded-full`}></div>
                 <div className="relative z-10 aspect-[3/4] overflow-hidden rounded-[2rem] sm:rounded-[3rem] shadow-2xl border-4 border-white group-hover:scale-[1.02] transition-transform duration-700">
                    {image ? (
                      <img src={image} alt={name} className="w-full h-full object-cover grayscale sm:grayscale group-hover:grayscale-0 transition-all duration-700" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-200">
                         <Users size={80} />
                      </div>
                    )}
                 </div>
                 <div className={`absolute ${reverse ? '-bottom-4 -left-4 sm:-bottom-6 sm:-left-6' : '-bottom-4 -right-4 sm:-bottom-6 sm:-right-6'} bg-ncc-navy text-white px-5 py-4 sm:px-8 sm:py-6 rounded-xl sm:rounded-2xl shadow-2xl z-20`}>
                    <Award size={20} className="text-ncc-gold mb-1 mx-auto sm:w-8" />
                    <p className="font-black text-[10px] sm:text-sm tracking-tighter uppercase italic leading-none">{distinction || 'Honored'}</p>
                 </div>
              </div>
           </div>
           <div className="w-full lg:w-3/5 space-y-6 sm:space-y-8">
              <div className="space-y-4">
                 <span className={`text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-ncc-red block`}>Official Command Profile</span>
                 <h2 className="text-3xl sm:text-6xl font-black text-ncc-navy uppercase tracking-tighter leading-none">{name}</h2>
                 <p className="text-lg sm:text-2xl font-bold text-ncc-navy/60 uppercase tracking-widest leading-tight">{title}</p>
                 <div className={`w-16 h-2 bg-ncc-red rounded-full ${reverse ? 'lg:ml-auto mx-auto' : 'lg:mr-auto mx-auto'}`}></div>
              </div>
              <p className={`text-base sm:text-2xl text-slate-500 leading-relaxed font-medium italic border-ncc-navy/10 py-4 ${reverse ? 'lg:border-r-[8px] lg:pr-12' : 'lg:border-l-[8px] lg:pl-12'}`}>
                 {bio || "Committed to the excellence and development of the National Cadet Corps, fostering leadership and discipline."}
              </p>
              <div className={`flex gap-4 pt-4 ${reverse ? 'justify-center lg:justify-end' : 'justify-center lg:justify-start'}`}>
                 <div className="p-4 sm:p-6 bg-white rounded-2xl border border-slate-100 shadow-xl flex items-center gap-4 group">
                    <div className="p-2 sm:p-4 bg-slate-50 rounded-xl text-ncc-gold group-hover:bg-ncc-gold group-hover:text-white transition-all shadow-inner"><ShieldCheck size={20} className="sm:w-6" /></div>
                    <div className="text-left"><p className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest">Commission</p><p className="text-[10px] sm:text-xs font-black text-ncc-navy uppercase tracking-tight">Distinguished Service</p></div>
                 </div>
              </div>
           </div>
        </div>
     </div>
  </div>
);

const Leadership = () => {
  const [cms, setCms] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCMS = async () => {
      try {
        const { data } = await API.get('/cms');
        const cmsMap: any = {};
        data.forEach((item: any) => { cmsMap[item.key] = item.value; });
        setCms(cmsMap);
      } catch (err) { console.error('Failed to fetch CMS'); }
      finally { setLoading(false); }
    };
    fetchCMS();
  }, []);

  const t = (key: string, def: string) => cms[key] || def;

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
       <NCCLogo size={80} className="text-ncc-navy animate-pulse" />
       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Loading Command Intel...</p>
    </div>
  );

  let staffList = [];
  try { staffList = JSON.parse(t('leader_staff_json', '[]')); } catch(e) {}

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-ncc-navy selection:text-white">
      <header className="pt-24 pb-32 sm:pt-48 sm:pb-48 bg-ncc-navy-dark text-white relative overflow-hidden -mt-24 sm:-mt-32">
         <div className="absolute inset-0 bg-military-texture opacity-20"></div>
         <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-6 pt-16 sm:pt-0">
            <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.6em] text-ncc-gold block">The Chain of Command</span>
            <h1 className="text-4xl sm:text-8xl font-black uppercase tracking-tighter leading-none">Our Leadership</h1>
            <p className="text-slate-400 text-sm sm:text-xl max-w-3xl mx-auto italic font-medium border-y border-white/10 py-6 sm:py-8">Visionaries and officers leading the charge in developing character and discipline.</p>
         </div>
      </header>

      <LeaderSection name={t('leader_governor_name', 'Hon\'ble Governor')} title={t('leader_governor_title', 'Governor of Uttarakhand')} image={t('leader_governor_image', 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&q=80&w=600')} distinction="STATE HEAD" />
      <LeaderSection name={t('leader_dgncc_name', 'Lt Gen Gurbirpal Singh')} title={t('leader_dgncc_title', 'Director General, NCC')} image={t('leader_dgncc_name_image', 'https://images.unsplash.com/photo-1620067644265-d06443c683b7?auto=format&fit=crop&q=80&w=600')} reverse distinction="DIRECTOR GENERAL" />
      <LeaderSection name={t('leader_co_name', 'Commanding Officer')} title={t('leader_co_title', 'CO, 79 UK BN')} image={t('leader_co_image', 'https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=600')} distinction="UNIT COMMANDER" />

      {staffList.length > 0 && (
        <section className="py-24 sm:py-48 bg-white border-t border-slate-100 relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
              <div className="mb-16 sm:mb-32 space-y-4">
                 <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-ncc-red block">Operations Staff</span>
                 <h2 className="text-4xl sm:text-6xl font-black text-ncc-navy uppercase tracking-tighter leading-none">Battalion Personnel</h2>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-12">
                 {staffList.map((member: any, idx: number) => (
                   <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group military-texture">
                      <div className="w-20 h-20 sm:w-32 sm:h-32 bg-slate-50 rounded-full mx-auto mb-6 flex items-center justify-center text-slate-200 overflow-hidden shadow-inner border-4 border-white group-hover:scale-110 transition-transform">
                         {member.image ? <img src={member.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0" alt={member.name} /> : <Users size={32} />}
                      </div>
                      <h4 className="font-black text-ncc-navy uppercase text-sm sm:text-lg tracking-tight mb-1 group-hover:text-ncc-red transition-colors truncate px-2">{member.name}</h4>
                      <p className="text-[7px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest">{member.title}</p>
                   </div>
                 ))}
              </div>
           </div>
        </section>
      )}
    </div>
  );
};

export default Leadership;
