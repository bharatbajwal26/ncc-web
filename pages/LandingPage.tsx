import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import NCCLogo from '../components/NCCLogo';
import { 
  Award, 
  ArrowRight, 
  Zap,
  Target,
  Shield,
  Users,
  Flag,
  History,
  ShieldCheck,
  TrendingUp,
  Anchor,
  Compass
} from 'lucide-react';

const LandingPage = () => {
  const [cms, setCms] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await API.get('/cms');
        const cmsMap: any = {};
        data.forEach((item: any) => { cmsMap[item.key] = item.value; });
        setCms(cmsMap);
      } catch (err) {} finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const t = (key: string, def: string) => cms[key] || def;

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-6">
       <NCCLogo size={80} className="text-ncc-navy animate-pulse" />
       <div className="space-y-2 text-center">
          <h2 className="text-ncc-navy font-black uppercase tracking-widest text-[10px]">Synchronizing Command Center</h2>
          <div className="flex gap-1 justify-center"><div className="w-1 h-1 bg-ncc-red rounded-full animate-bounce"></div><div className="w-1 h-1 bg-ncc-navy rounded-full animate-bounce [animation-delay:0.2s]"></div><div className="w-1 h-1 bg-ncc-gold rounded-full animate-bounce [animation-delay:0.4s]"></div></div>
       </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-ncc-navy selection:text-white overflow-x-hidden">
      
      {/* 1. HERO SECTOR - HIGH IMPACT */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 overflow-hidden bg-ncc-navy-dark">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=2000" 
             className="w-full h-full object-cover opacity-50 mix-blend-overlay scale-110 animate-[pulse_10s_ease-in-out_infinite]" 
             alt="NCC Drill"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-ncc-navy via-ncc-navy/70 to-transparent"></div>
           <div className="absolute inset-0 bg-military-texture opacity-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
           <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left space-y-8 animate-fade-in">
                 <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mx-auto lg:mx-0">
                    <div className="w-2 h-2 bg-ncc-gold rounded-full shadow-[0_0_15px_#F5B916] animate-pulse"></div>
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-ncc-sky">Unity and Discipline</span>
                 </div>
                 
                 <h1 className="text-4xl sm:text-7xl lg:text-[6rem] font-black text-white leading-[0.9] tracking-tighter uppercase italic">
                    <span className="block">79 Uttarakhand</span>
                    <span className="text-ncc-red stencil-text">Battalion NCC</span>
                 </h1>
                 
                 <p className="text-slate-300 text-sm sm:text-xl font-medium max-w-2xl leading-relaxed italic border-l-4 border-ncc-red pl-6 mx-auto lg:mx-0 text-left opacity-95">
                    {t('hero_tagline', 'Developing Character, Comradeship, and Spirit of Selfless Service through rigorous training and discipline.')}
                 </p>

                 <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start">
                    <Link to="/register-ncc" className="group bg-ncc-red text-white px-10 py-5 rounded-xl font-black uppercase text-[10px] sm:text-xs tracking-[0.2em] hover:bg-white hover:text-ncc-red transition-all shadow-2xl shadow-ncc-red/30 active:scale-95 flex items-center justify-center gap-3">
                       Enlist in Force <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                    <a href="#about" className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-xl font-black uppercase text-[10px] sm:text-xs tracking-[0.2em] hover:bg-white hover:text-ncc-navy transition-all flex items-center justify-center gap-3">
                       Unit Profile
                    </a>
                 </div>
              </div>

              <div className="flex-shrink-0 relative hidden lg:block animate-[fadeIn_1s_ease-out_forwards]">
                 <div className="absolute inset-0 bg-ncc-gold rounded-full blur-[140px] opacity-10 animate-pulse"></div>
                 <div className="relative p-16 bg-white/5 border border-white/10 rounded-[4rem] backdrop-blur-3xl shadow-2xl overflow-hidden group">
                    <NCCLogo size={300} className="relative z-10 transition-transform duration-1000 group-hover:rotate-6 scale-110" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-ncc-red rounded-full blur-[60px] opacity-20"></div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 2. STATS SECTOR */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {[
              { label: 'Unit BN', val: '79', icon: <Shield size={24} /> },
              { label: 'Active Cadets', val: '500+', icon: <Users size={24} /> },
              { label: 'RDC Alumni', val: '15+', icon: <Award size={24} /> },
              { label: 'State Dir.', val: 'UK', icon: <Compass size={24} /> }
            ].map((s, i) => (
              <div key={i} className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-xl text-center group hover:border-ncc-navy/20 transition-all military-texture">
                 <div className="text-ncc-navy/20 mb-4 flex justify-center group-hover:text-ncc-red group-hover:rotate-12 transition-all">{s.icon}</div>
                 <p className="text-2xl sm:text-5xl font-black text-ncc-navy tracking-tighter mb-1 italic">{s.val}</p>
                 <p className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
         </div>
      </div>

      {/* 3. ABOUT SECTOR - PROFESSIONAL */}
      <section id="about" className="py-24 sm:py-48 bg-white relative overflow-hidden text-left">
         <div className="absolute inset-0 bg-military-texture opacity-[0.02]"></div>
         <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 items-center">
               <div className="lg:col-span-5 space-y-10 sm:space-y-16">
                  <div className="space-y-6">
                     <span className="text-[10px] font-black uppercase tracking-[0.6em] text-ncc-red block border-l-4 border-ncc-red pl-4">Battalion Identification</span>
                     <h2 className="text-4xl sm:text-7xl font-black text-ncc-navy uppercase italic leading-none tracking-tighter">Command <br/> Profile</h2>
                  </div>
                  
                  <div className="space-y-8">
                     <div className="flex gap-6 group">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-ncc-red shadow-inner shrink-0 group-hover:bg-ncc-red group-hover:text-white transition-all"><History size={24} /></div>
                        <div>
                           <h4 className="text-lg font-black text-ncc-navy uppercase tracking-tight">Our Heritage</h4>
                           <p className="text-slate-500 text-sm font-medium leading-relaxed opacity-80 mt-1">{t('about_history', 'Cornerstone of discipline in the Kumaon region for decades, training generations of leaders.')}</p>
                        </div>
                     </div>
                     <div className="flex gap-6 group">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-ncc-red shadow-inner shrink-0 group-hover:bg-ncc-red group-hover:text-white transition-all"><Flag size={24} /></div>
                        <div>
                           <h4 className="text-lg font-black text-ncc-navy uppercase tracking-tight">Core Values</h4>
                           <p className="text-slate-500 text-sm font-medium leading-relaxed opacity-80 mt-1">Imparting military training and developing character, comradeship, and selfless service.</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="lg:col-span-7">
                  <div className="relative group">
                     <div className="absolute -inset-4 bg-ncc-navy rounded-[3rem] rotate-3 opacity-5 -z-10 group-hover:rotate-0 transition-transform"></div>
                     <div className="bg-ncc-navy p-10 sm:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden border-t-8 border-ncc-red">
                        <div className="absolute inset-0 bg-military-texture opacity-10"></div>
                        <div className="absolute inset-0">
                           <img src="https://images.unsplash.com/photo-1579401734007-887e59689628?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000 scale-105" alt="NCC Training" />
                        </div>
                        <p className="text-xl sm:text-4xl font-bold text-white leading-relaxed italic border-l-8 border-ncc-red pl-8 mb-16 relative z-10">
                           "{t('about_description', '79 UK BN stands at the forefront of cadet training, ensuring every asset is battle-ready for life.')}"
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-10 border-t border-white/10 relative z-10 text-white">
                           <div className="space-y-3">
                              <h4 className="text-xl font-black text-ncc-sky flex items-center gap-3 uppercase italic"><Target size={20} className="text-ncc-red" /> Mission</h4>
                              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-medium">{t('mission_text', 'Creating organized and motivated youth ready to lead the nation.')}</p>
                           </div>
                           <div className="space-y-3">
                              <h4 className="text-xl font-black text-ncc-sky flex items-center gap-3 uppercase italic"><ShieldCheck size={20} className="text-ncc-red" /> Vision</h4>
                              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-medium">{t('vision_text', 'To produce patriotic and disciplined citizens of character.')}</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 4. WINGS SECTOR - TACTICAL CARDS */}
      <section className="py-24 sm:py-48 bg-ncc-navy-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-military-texture opacity-5 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-ncc-red/10 rounded-full blur-[140px]"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
           <div className="space-y-6 mb-20 sm:mb-32">
              <span className="text-[10px] font-black uppercase tracking-[0.8em] text-ncc-gold">Operational Structure</span>
              <h2 className="text-4xl sm:text-8xl font-black uppercase italic leading-none stencil-text">Command Wings</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
              {[
                { title: 'Army Wing', desc: 'Land-based tactical training and discipline.', icon: <Shield size={32} />, color: 'bg-ncc-red', img: 'https://images.unsplash.com/photo-1620067644265-d06443c683b7?auto=format&fit=crop&q=80&w=800' },
                { title: 'Naval Wing', desc: 'Seamanship and maritime naval orientation.', icon: <Anchor size={32} />, color: 'bg-ncc-navy', img: 'https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=800' },
                { title: 'Air Wing', desc: 'Aviation interest and aerospace basics.', icon: <Zap size={32} />, color: 'bg-ncc-sky', img: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=800' }
              ].map((w, i) => (
                <Link key={i} to="/wings" className="group relative h-[450px] sm:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl transition-all hover:scale-[1.02] text-left">
                   <img src={w.img} className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-110" alt={w.title} />
                   <div className={`absolute inset-0 ${w.color} opacity-40 mix-blend-multiply`}></div>
                   <div className="absolute inset-0 bg-gradient-to-t from-ncc-navy via-ncc-navy/20 to-transparent"></div>
                   <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 mb-6 backdrop-blur-xl group-hover:bg-white group-hover:text-ncc-navy transition-all">{w.icon}</div>
                      <h4 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none mb-3">{w.title}</h4>
                      <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">{w.desc}</p>
                      <div className="flex items-center justify-between border-t border-white/20 pt-6">
                         <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ncc-gold">Mission Briefing</span>
                         <ArrowRight size={16} className="group-hover:translate-x-3 transition-transform" />
                      </div>
                   </div>
                </Link>
              ))}
           </div>
        </div>
      </section>

      {/* 5. GALLERY SECTOR - REALISTIC */}
      <section className="py-24 sm:py-48 bg-slate-50 relative overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <div className="space-y-6 mb-20 sm:mb-32">
              <span className="text-[10px] font-black uppercase tracking-[0.6em] text-ncc-red block">Force Assets</span>
              <h2 className="text-4xl sm:text-7xl font-black text-ncc-navy uppercase italic tracking-tighter leading-none">Command Gallery</h2>
              <div className="w-20 h-2 bg-ncc-red mx-auto rounded-full"></div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
             {[
               'https://images.unsplash.com/photo-1590158612372-803f247c284b?auto=format&fit=crop&q=80&w=800',
               'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=800',
               'https://images.unsplash.com/photo-1620067644265-d06443c683b7?auto=format&fit=crop&q=80&w=800',
               'https://images.unsplash.com/photo-1579401734007-887e59689628?auto=format&fit=crop&q=80&w=800',
               'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
               'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
               'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
               'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
             ].map((img, i) => (
               <div key={i} className="aspect-square rounded-[2rem] overflow-hidden group relative border border-slate-200 shadow-2xl active:scale-95 transition-all">
                  <img src={img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125" alt={`Gallery ${i}`} />
                  <div className="absolute inset-0 bg-ncc-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <TrendingUp className="text-white" size={32} />
                  </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION - ENLISTMENT */}
      <section className="py-24 sm:py-48 bg-white relative overflow-hidden">
         <div className="max-w-5xl mx-auto px-6">
            <div className="bg-ncc-navy rounded-[3rem] p-12 sm:p-24 text-center relative overflow-hidden shadow-[0_40px_100px_rgba(10,31,68,0.3)] border-b-8 border-ncc-red">
               <div className="absolute inset-0 bg-military-texture opacity-10"></div>
               <div className="relative z-10 space-y-10">
                  <NCCLogo size={100} className="mx-auto drop-shadow-[0_0_30px_rgba(245,185,22,0.4)]" />
                  <div className="space-y-4">
                     <h2 className="text-3xl sm:text-6xl font-black text-white uppercase italic leading-tight tracking-tighter">Ready for the Challenge?</h2>
                     <p className="text-slate-400 text-sm sm:text-xl font-medium max-w-xl mx-auto italic">Official Induction Cycle for 2026-27 is now active. Secure your position in the 79UK Battalion.</p>
                  </div>
                  <Link to="/register-ncc" className="inline-flex items-center gap-4 bg-ncc-red text-white px-12 py-6 rounded-2xl font-black uppercase text-xs sm:text-sm tracking-[0.3em] hover:bg-white hover:text-ncc-red transition-all shadow-2xl active:scale-95 group">
                     Enlist Now <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform" />
                  </Link>
               </div>
               <div className="absolute -top-24 -left-24 w-64 h-64 bg-ncc-navy-dark rounded-full blur-[80px] opacity-50"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default LandingPage;
