import { useState, useEffect } from 'react';
import API from '../services/api';
import NCCLogo from '../components/NCCLogo';
import { 
  Shield, 
  Zap, 
  Globe, 
  Award, 
  ArrowLeft,
  ArrowRight,
  Users
} from 'lucide-react';

const Wings = () => {
  const [cms, setCms] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [activeWing, setActiveWing] = useState<string | null>(null);

  useEffect(() => {
    const fetchCMS = async () => {
      try {
        const { data } = await API.get('/cms');
        const cmsMap: any = {};
        data.forEach((item: any) => {
          cmsMap[item.key] = item.value;
        });
        setCms(cmsMap);
      } catch (err) {
        console.error('Failed to fetch CMS');
      } finally {
        setLoading(false);
      }
    };
    fetchCMS();
    window.scrollTo(0, 0);
  }, []);

  const t = (key: string, def: string) => cms[key] || def;

  const WINGS_DATA = [
    {
      id: 'army',
      title: 'Army Wing',
      moto: t('wing_army_moto', 'Unity and Discipline'),
      details: t('wing_army_details', 'Core strength of 79 UK BN, land-based tactical training, weapon handling, and drills. classic khaki uniform represents resilience.'),
      image: 'https://images.unsplash.com/photo-1620067644265-d06443c683b7?auto=format&fit=crop&q=80&w=1200',
      achievements: t('wing_army_achievements', '[]'),
      color: 'bg-ncc-red',
      icon: <Shield size={32} className="sm:w-8 sm:h-8" />
    },
    {
      id: 'navy',
      title: 'Naval Wing',
      moto: t('wing_navy_moto', 'Sham No Varunah'),
      details: t('wing_navy_details', 'Mastering blue horizons through seamanship, boat pulling, and naval orientation. White uniform represents seafaring discipline.'),
      image: 'https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=1200',
      achievements: t('wing_navy_achievements', '[]'),
      color: 'bg-ncc-navy',
      icon: <Zap size={32} className="sm:w-8 sm:h-8" />
    },
    {
      id: 'air',
      title: 'Air Wing',
      moto: t('wing_air_moto', 'Touch the Sky with Glory'),
      details: t('wing_air_details', 'Aviation interest through flying, aero-modeling, and aviation basics. Light blue uniform signifies ambition and precision.'),
      image: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=1200',
      achievements: t('wing_air_achievements', '[]'),
      color: 'bg-ncc-sky',
      icon: <Globe size={32} className="sm:w-8 sm:h-8" />
    }
  ];

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
       <NCCLogo size={80} className="text-ncc-navy animate-pulse" />
       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Loading Wing Intelligence...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-ncc-navy selection:text-white">
      {!activeWing ? (
        <div className="animate-fade-in">
           <header className="pt-24 pb-32 sm:py-32 bg-ncc-navy-dark text-white relative overflow-hidden -mt-24 sm:-mt-32">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
              <div className="absolute inset-0">
                 <img src="https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-10 grayscale" alt="Wings" />
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-ncc-red/10 to-transparent"></div>
              <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-6 sm:space-y-8 pt-16 sm:pt-0">
                 <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.5em] text-ncc-gold">Operational Structure</span>
                 <h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">Command Wings</h1>
                 <p className="text-slate-400 text-sm sm:text-xl max-w-2xl mx-auto italic font-medium">
                    The specialized training nodes of the National Cadet Corps. Select a wing to explore intelligence.
                 </p>
              </div>
           </header>

           <section className="py-16 sm:py-48 bg-white relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 relative z-10">
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
                    {WINGS_DATA.map((wing) => (
                       <button 
                         key={wing.id} 
                         onClick={() => { setActiveWing(wing.id); window.scrollTo(0, 0); }}
                         className="group relative h-[400px] sm:h-[600px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] text-left"
                       >
                          <img 
                            src={wing.image || "https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=800"} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                            alt={wing.title}
                          />
                          <div className={`absolute inset-0 ${wing.color} opacity-40 mix-blend-multiply group-hover:opacity-60 transition-opacity`}></div>
                          <div className="absolute inset-0 bg-gradient-to-t from-ncc-navy via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                          
                          <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end items-start space-y-4 sm:space-y-6">
                             <div className="p-3 sm:p-4 bg-white rounded-xl sm:rounded-2xl text-ncc-navy shadow-2xl group-hover:scale-110 transition-transform">
                                {wing.icon}
                             </div>
                             <div>
                                <p className="text-[8px] sm:text-[10px] font-black text-ncc-gold uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-1 sm:mb-2">{wing.moto}</p>
                                <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter leading-none">{wing.title}</h2>
                             </div>
                             <p className="text-slate-300 text-[10px] sm:text-sm font-medium line-clamp-3 leading-relaxed opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all transform sm:translate-y-4 sm:group-hover:translate-y-0">
                                {wing.details}
                             </p>
                             <div className="pt-4 sm:pt-6 border-t border-white/20 w-full flex items-center justify-between text-white font-black text-[8px] sm:text-[10px] uppercase tracking-widest">
                                <span>Deep Intelligence</span>
                                <ArrowRight size={16} className="group-hover:translate-x-3 transition-transform sm:w-5 sm:h-5" />
                             </div>
                          </div>
                       </button>
                    ))}
                 </div>
              </div>
           </section>
        </div>
      ) : (
        <div className="animate-fade-in">
           {WINGS_DATA.filter(w => w.id === activeWing).map((wing) => {
              let achList = [];
              try { achList = JSON.parse(wing.achievements || '[]'); } catch(e) {}

              return (
                 <div key={wing.id}>
                    <header className="relative h-[50vh] sm:h-[70vh] min-h-[400px] sm:min-h-[500px] overflow-hidden flex items-center">
                       <img src={wing.image || "https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=1200"} className="absolute inset-0 w-full h-full object-cover" alt="Wing details" />
                       <div className={`absolute inset-0 ${wing.color} opacity-60 mix-blend-multiply`}></div>
                       <div className="absolute inset-0 bg-ncc-navy/40 backdrop-blur-[2px]"></div>
                       
                       <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                          <button 
                            onClick={() => setActiveWing(null)}
                            className="inline-flex items-center gap-2 sm:gap-3 text-white font-black text-[8px] sm:text-[10px] uppercase tracking-widest mb-8 sm:mb-12 hover:text-ncc-gold transition-colors bg-white/10 px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl backdrop-blur-xl border border-white/20"
                          >
                             <ArrowLeft size={14} className="sm:w-4 sm:h-4" /> Back to Selection
                          </button>
                          
                          <div className="space-y-4 sm:space-y-6">
                             <div className="p-3 sm:p-5 bg-white rounded-xl sm:rounded-[2rem] text-ncc-navy shadow-2xl w-fit">
                                {wing.icon}
                             </div>
                             <div className="space-y-1 sm:space-y-2 text-left">
                                <p className="text-ncc-gold font-black text-lg sm:text-xl uppercase tracking-[0.3em] sm:tracking-[0.4em] italic">{wing.moto}</p>
                                <h1 className="text-4xl sm:text-7xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none">{wing.title}</h1>
                             </div>
                             <div className="h-2 sm:h-4 w-16 sm:w-32 bg-ncc-red rounded-full"></div>
                          </div>
                       </div>
                    </header>

                    <section className="py-16 sm:py-32 bg-white relative overflow-hidden">
                       <div className="max-w-7xl mx-auto px-6 relative z-10">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-24">
                             <div className="lg:col-span-7 space-y-8 sm:space-y-12">
                                <div className="space-y-2 sm:space-y-4">
                                   <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] sm:tracking-[0.5em] text-ncc-red block">Wing Intelligence</span>
                                   <h2 className="text-3xl sm:text-5xl font-black text-ncc-navy uppercase tracking-tighter">Operational Profile</h2>
                                </div>
                                <p className="text-xl sm:text-3xl font-bold text-slate-500 leading-relaxed italic border-l-4 sm:border-l-[12px] border-ncc-navy pl-6 sm:pl-12">
                                   {wing.details}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 pt-8 sm:pt-12">
                                   <div className="p-8 sm:p-10 bg-slate-50 rounded-[1.5rem] sm:rounded-[3rem] border border-slate-200 shadow-inner">
                                      <h4 className="text-sm sm:text-xl font-black text-ncc-navy uppercase mb-2 sm:mb-4">Unit Strength</h4>
                                      <p className="text-3xl sm:text-5xl font-black text-ncc-red">160+</p>
                                      <p className="text-[8px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 sm:mt-2">Active Cadets</p>
                                   </div>
                                   <div className="p-8 sm:p-10 bg-slate-50 rounded-[1.5rem] sm:rounded-[3rem] border border-slate-200 shadow-inner">
                                      <h4 className="text-sm sm:text-xl font-black text-ncc-navy uppercase mb-2 sm:mb-4">Cycle</h4>
                                      <p className="text-3xl sm:text-5xl font-black text-ncc-navy">ANNUAL</p>
                                      <p className="text-[8px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 sm:mt-2">Official Schedule</p>
                                   </div>
                                </div>
                             </div>
                             
                             <div className="lg:col-span-5">
                                <div className="bg-ncc-navy p-8 sm:p-12 rounded-[2rem] sm:rounded-[4rem] shadow-2xl relative overflow-hidden text-white h-fit">
                                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                                   <div className="relative z-10">
                                      <div className="flex justify-between items-center mb-8 sm:mb-12">
                                         <h3 className="text-lg sm:text-2xl font-black uppercase tracking-widest border-b-2 sm:border-b-4 border-ncc-red pb-2 sm:pb-4">Honor Roll</h3>
                                         <Award size={24} className="text-ncc-gold animate-bounce sm:w-8 sm:h-8" />
                                      </div>
                                      
                                      {achList.length > 0 ? (
                                         <div className="space-y-8 sm:space-y-10">
                                            {achList.map((ach: any, idx: number) => (
                                               <div key={idx} className="flex gap-4 sm:gap-6 group items-start border-l-2 border-white/10 pl-4 sm:pl-6 hover:border-ncc-red transition-all">
                                                  <div className="shrink-0">
                                                     <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-white/20 group-hover:border-ncc-gold transition-all shadow-xl">
                                                        {ach.image ? (
                                                          <img src={ach.image} className="w-full h-full object-cover" alt={ach.name} />
                                                        ) : (
                                                          <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/20">
                                                             <Users size={20} className="sm:w-6 sm:h-6" />
                                                          </div>
                                                        )}
                                                     </div>
                                                  </div>
                                                  <div className="space-y-1 sm:space-y-2">
                                                     <div className="flex items-center gap-2 sm:gap-3">
                                                        <h4 className="font-black text-sm sm:text-lg uppercase tracking-tight group-hover:text-ncc-gold transition-colors">{ach.name}</h4>
                                                        <span className="text-[6px] sm:text-[8px] font-black text-ncc-sky bg-white/5 px-1.5 py-0.5 rounded border border-white/10">{ach.year}</span>
                                                     </div>
                                                     <p className="text-[8px] sm:text-[10px] font-black text-ncc-red uppercase tracking-widest">{ach.achievement}</p>
                                                     <p className="text-[10px] sm:text-xs text-slate-400 font-medium leading-relaxed italic">{ach.description}</p>
                                                  </div>
                                               </div>
                                            ))}
                                         </div>
                                      ) : (
                                         <div className="py-12 sm:py-20 text-center space-y-4">
                                            <Award size={32} className="mx-auto text-white/10 sm:w-12 sm:h-12" />
                                            <p className="text-[8px] sm:text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Awaiting Personnel Honors</p>
                                         </div>
                                      )}
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </section>
                 </div>
              );
           })}
        </div>
      )}
    </div>
  );
};

export default Wings;
