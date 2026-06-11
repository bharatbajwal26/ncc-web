import { useState, useEffect, useCallback } from 'react';
import API from '../services/api';
import { 
  Save, Globe, Shield, RefreshCw, Target, Phone, Upload, Users, Plus, Trash2, ChevronRight
} from 'lucide-react';

const CMSPortal = () => {
  const [content, setContent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('Hero');

  const DEFAULT_CONTENT = [
    { key: 'hero_title', value: 'Youth, Serving the Nation', category: 'Hero' },
    { key: 'hero_tagline', value: 'Developing Character, Comradeship, and Spirit of Selfless Service.', category: 'Hero' },
    { key: 'stat_unit_bn', value: '79', category: 'Stats' },
    { key: 'stat_active_cadets', value: '500+', category: 'Stats' },
    { key: 'stat_rdc_selected', value: '15+', category: 'Stats' },
    { key: 'about_title', value: '79 Uttarakhand Battalion NCC Nainital', category: 'About' },
    { key: 'about_history', value: 'Cornerstone of discipline in the Kumaon region for decades.', category: 'About' },
    { key: 'about_description', value: 'Comprehensive training across educational institutions.', category: 'About' },
    { key: 'mission_text', value: 'Creating organized youth for leadership.', category: 'About' },
    { key: 'vision_text', value: 'Producing motivated, patriotic citizens.', category: 'About' },
    { key: 'leader_governor_name', value: 'Hon\'ble Governor', category: 'Leadership' },
    { key: 'leader_governor_title', value: 'Governor of Uttarakhand', category: 'Leadership' },
    { key: 'leader_governor_image', value: '', category: 'Leadership' },
    { key: 'leader_dgncc_name', value: 'Lt Gen Gurbirpal Singh', category: 'Leadership' },
    { key: 'leader_dgncc_title', value: 'Director General, NCC', category: 'Leadership' },
    { key: 'leader_dgncc_image', value: '', category: 'Leadership' },
    { key: 'leader_co_name', value: 'Commanding Officer', category: 'Leadership' },
    { key: 'leader_co_title', value: 'CO, 79 UK BN', category: 'Leadership' },
    { key: 'leader_co_image', value: '', category: 'Leadership' },
    { key: 'leader_staff_json', value: '[]', category: 'Leadership' },
    { key: 'wing_army_moto', value: 'Unity and Discipline', category: 'Wings' },
    { key: 'wing_army_details', value: 'Focused on infantry training.', category: 'Wings' },
    { key: 'wing_army_image', value: '', category: 'Wings' },
    { key: 'wing_army_achievements', value: '[]', category: 'Wings' },
    { key: 'wing_navy_moto', value: 'Sham No Varunah', category: 'Wings' },
    { key: 'wing_navy_details', value: 'Naval orientation.', category: 'Wings' },
    { key: 'wing_navy_image', value: '', category: 'Wings' },
    { key: 'wing_navy_achievements', value: '[]', category: 'Wings' },
    { key: 'wing_air_moto', value: 'Touch the Sky with Glory', category: 'Wings' },
    { key: 'wing_air_details', value: 'Aviation interest.', category: 'Wings' },
    { key: 'wing_air_image', value: '', category: 'Wings' },
    { key: 'wing_air_achievements', value: '[]', category: 'Wings' },
    { key: 'footer_address', value: 'Mallital, Nainital, Uttarakhand', category: 'Contact' },
    { key: 'footer_phone', value: '+91 05942 XXXXXX', category: 'Contact' },
    { key: 'footer_email', value: 'hq@79ukbn.mil', category: 'Contact' }
  ];

  const fetchContent = useCallback(async () => {
    try {
      const { data } = await API.get('/cms');
      if (data.length === 0) setContent(DEFAULT_CONTENT);
      else {
        const merged = DEFAULT_CONTENT.map(def => {
           const found = data.find((d: any) => d.key === def.key);
           return found || def;
        });
        setContent(merged);
      }
    } catch (err) { setContent(DEFAULT_CONTENT); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchContent(); }, [fetchContent]);

  const handleUpdate = (key: string, value: string) => {
    setContent(prev => prev.map(item => item.key === key ? { ...item, value } : item));
  };

  const handleFileUpload = (e: any, key: string) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => handleUpdate(key, reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.post('/cms/update', { items: content });
      setMessage('Official Nodes Synchronized!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) { alert('Operational Failure.'); }
    finally { setSaving(false); }
  };

  const categories = [
    { id: 'Hero', icon: <Globe size={16} />, label: 'Landing' },
    { id: 'Stats', icon: <Target size={16} />, label: 'Stats' },
    { id: 'About', icon: <Shield size={16} />, label: 'About' },
    { id: 'Leadership', icon: <Users size={16} />, label: 'Leaders' },
    { id: 'Wings', icon: <Shield size={16} />, label: 'Wings' },
    { id: 'Contact', icon: <Phone size={16} />, label: 'Contact' },
  ];

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-ncc-navy border-t-ncc-red rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 pb-20 px-4 sm:px-6 font-sans">
      <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 military-texture">
        <div className="text-center sm:text-left">
          <h1 className="text-xl sm:text-2xl font-black text-ncc-navy uppercase tracking-tight italic leading-none">CMS Command</h1>
          <p className="text-slate-400 text-[8px] sm:text-[10px] font-bold uppercase tracking-widest mt-1">Admin Level Authorization</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="w-full sm:w-auto bg-ncc-navy text-white px-8 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-ncc-navy-dark transition-all shadow-xl font-black text-[10px] uppercase tracking-widest active:scale-95 disabled:opacity-50">
          {saving ? <RefreshCw className="animate-spin" size={14} /> : <Save size={14} />} Commit Changes
        </button>
      </div>

      {message && <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl flex items-center gap-2 justify-center font-black text-[9px] uppercase tracking-widest shadow-sm">{message}</div>}

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:hidden flex overflow-x-auto gap-2 pb-2 no-scrollbar">
           {categories.map(cat => (
             <button key={cat.id} onClick={() => setActiveTab(cat.id)} className={`shrink-0 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${activeTab === cat.id ? 'bg-ncc-navy text-white border-ncc-navy shadow-lg' : 'bg-white text-slate-400 border-slate-100'}`}>
                {cat.label}
             </button>
           ))}
        </div>
        <div className="hidden lg:block lg:w-64 shrink-0">
           <div className="bg-white rounded-2xl border border-slate-200 sticky top-6 p-2 space-y-1">
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setActiveTab(cat.id)} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${activeTab === cat.id ? 'bg-ncc-navy text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}>
                  <div className="flex items-center gap-3">
                     <span className={activeTab === cat.id ? 'text-white' : 'text-slate-400 group-hover:text-ncc-navy'}>{cat.icon}</span>
                     <span className="text-[10px] font-black uppercase tracking-widest">{cat.label}</span>
                  </div>
                  {activeTab === cat.id && <ChevronRight size={14} />}
                </button>
              ))}
           </div>
        </div>
        <div className="flex-1 space-y-6">
           <div className="bg-white p-6 sm:p-10 rounded-[1.5rem] border border-slate-200 shadow-sm min-h-[400px]">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
                 <div className="p-3 bg-ncc-navy/5 text-ncc-navy rounded-xl">{categories.find(c => c.id === activeTab)?.icon}</div>
                 <div className="text-left"><h2 className="text-lg font-black text-ncc-navy uppercase tracking-tight italic">{activeTab} Sector</h2><p className="text-slate-400 text-[8px] font-bold uppercase tracking-widest mt-0.5">Edit sector nodes</p></div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                 {content.filter(item => item.category === activeTab).map(item => (
                   <div key={item.key} className="space-y-3 text-left">
                      <div className="flex justify-between items-end"><label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">{item.key.replace(/_/g, ' ')}</label>
                         {item.key.includes('image') && (
                            <div className="relative overflow-hidden group/upload">
                               <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, item.key)} className="absolute inset-0 opacity-0 cursor-pointer z-10" /><button className="text-[7px] font-black text-ncc-red uppercase bg-red-50 px-2 py-1 rounded border border-red-100">Change Signal</button>
                            </div>
                         )}
                      </div>
                      {item.key.includes('json') || item.key.includes('achievements') ? (
                         <ListEditor value={item.value} onChange={(val) => handleUpdate(item.key, val)} type={item.key.includes('staff') ? 'staff' : 'achievement'} />
                      ) : (
                         <div className="relative"><textarea value={item.value} onChange={(e) => handleUpdate(item.key, e.target.value)} className={`w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:ring-4 focus:ring-ncc-navy/5 outline-none transition-all resize-none text-[11px] leading-relaxed ${item.key.includes('description') || item.key.includes('text') || item.key.includes('history') || item.key.includes('details') ? 'h-32' : 'h-11'}`} />
                            {item.key.includes('image') && item.value && (<div className="mt-3 w-32 h-20 rounded-lg overflow-hidden border-2 border-slate-100"><img src={item.value} className="w-full h-full object-cover" /></div>)}
                         </div>
                      )}
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const ListEditor = ({ value, onChange, type }: { value: string, onChange: (val: string) => void, type: 'staff' | 'achievement' }) => {
   const [items, setItems] = useState<any[]>([]);
   useEffect(() => { try { setItems(JSON.parse(value || '[]')); } catch (e) { setItems([]); } }, [value]);
   const updateItems = (newItems: any[]) => { setItems(newItems); onChange(JSON.stringify(newItems)); };
   const addItem = () => updateItems([...items, type === 'staff' ? { name: '', title: '', image: '' } : { name: '', achievement: '', year: '2025', image: '', description: '' }]);
   const updateItem = (index: number, field: string, val: string) => { const newItems = [...items]; newItems[index][field] = val; updateItems(newItems); };
   const removeItem = (index: number) => updateItems(items.filter((_, i) => i !== index));
   const handleImg = (e: any, index: number) => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => updateItem(index, 'image', reader.result as string); reader.readAsDataURL(file); } };
   return (
      <div className="space-y-4">
         {items.map((item, idx) => (
            <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4 relative group/item">
               <button onClick={() => removeItem(idx)} className="absolute top-3 right-3 text-slate-300 hover:text-ncc-red"><Trash2 size={14} /></button>
               <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-14 h-14 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0 relative group/img mx-auto sm:mx-0">
                     {item.image ? <img src={item.image} className="w-full h-full object-cover" /> : <Users className="w-full h-full p-3 text-slate-200" />}
                     <input type="file" accept="image/*" onChange={(e) => handleImg(e, idx)} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all"><Upload size={12} className="text-white" /></div>
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-3"><div className="space-y-1"><label className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Name</label><input value={item.name} onChange={(e) => updateItem(idx, 'name', e.target.value)} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-[10px] font-bold outline-none" placeholder="Name" /></div><div className="space-y-1"><label className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Desc</label><input value={type === 'staff' ? item.title : item.achievement} onChange={(e) => updateItem(idx, type === 'staff' ? 'title' : 'achievement', e.target.value)} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-[10px] font-bold outline-none" placeholder="Desc" /></div></div>
               </div>
            </div>
         ))}
         <button onClick={addItem} className="w-full py-2.5 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-ncc-navy hover:text-ncc-navy transition-all flex items-center justify-center gap-2 font-black text-[8px] uppercase tracking-widest"><Plus size={14} /> Append Entry</button>
      </div>
   );
};

export default CMSPortal;
