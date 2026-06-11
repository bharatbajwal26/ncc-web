import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { Html5Qrcode } from 'html5-qrcode';
import { 
  ArrowLeft, RefreshCw, CheckCircle, AlertTriangle, Zap, Clock, Command, Camera
} from 'lucide-react';

const ScanAttendance = () => {
  const [scanning, setScanning] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const onScanSuccess = useCallback(async (decodedText: string) => {
    if (loading) return;
    setLoading(true);
    setScanning(false);
    setError('');
    try {
      await API.post('/attendance/qr/scan', { token: decodedText });
      setMessage('Attendance Marked Successfully! Jai Hind.');
      const scanner = new Html5Qrcode("reader");
      if (scanner.isScanning) await scanner.stop();
      setTimeout(() => navigate('/attendance'), 2500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Unauthorized signal detected.');
      setLoading(false);
    }
  }, [loading, navigate]);

  const startScanner = async () => {
    setScanning(true);
    setError('');
    setMessage('');
    setTimeout(() => {
      const html5QrCode = new Html5Qrcode("reader");
      html5QrCode.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 250, height: 250 } }, onScanSuccess, () => {}).catch(() => {
        setError('Camera Access Denied.');
        setScanning(false);
      });
    }, 100);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 font-sans py-12 sm:py-20 military-texture min-h-[85vh]">
      <div className="w-full max-w-lg animate-fade-in">
        <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-200 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-ncc-red shadow-[0_0_10px_#D32F2F]"></div>
          <div className="p-6 sm:p-10 border-b border-slate-100 flex items-center justify-between bg-white relative z-10">
             <div className="text-left space-y-1">
                <h2 className="text-lg sm:text-xl font-black text-ncc-navy uppercase tracking-tight italic leading-none">Signal Processor</h2>
                <p className="text-slate-400 text-[8px] font-black uppercase tracking-[0.4em]">Personnel Authorization</p>
             </div>
             <Link to="/attendance" className="p-2 sm:p-3 bg-slate-50 text-slate-400 hover:text-ncc-red rounded-xl border border-slate-100 transition-all"><ArrowLeft size={20} /></Link>
          </div>
          <div className="p-6 sm:p-10 bg-[#FAFAFA] military-texture">
             {message ? (
               <div className="py-12 sm:py-20 text-center space-y-6 animate-fade-in">
                  <div className="w-20 h-20 bg-emerald-50 rounded-[2rem] flex items-center justify-center mx-auto border-2 border-emerald-100 shadow-xl shadow-emerald-500/10 animate-bounce"><CheckCircle size={40} className="text-emerald-500" /></div>
                  <div className="space-y-2"><p className="text-ncc-navy font-black uppercase text-xl sm:text-2xl tracking-tighter italic">{message}</p><p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">Registry Synchronized • Redirecting...</p></div>
               </div>
             ) : error ? (
               <div className="py-12 sm:py-20 text-center space-y-6 animate-fade-in">
                  <div className="w-20 h-20 bg-red-50 rounded-[2rem] flex items-center justify-center mx-auto border-2 border-red-100 shadow-xl shadow-red-500/10"><AlertTriangle size={40} className="text-red-500" /></div>
                  <div className="space-y-4"><p className="text-ncc-red font-black uppercase text-lg sm:text-xl tracking-tight leading-tight">{error}</p><button onClick={startScanner} className="inline-flex items-center gap-2 bg-ncc-navy text-white px-8 py-3 rounded-xl font-black text-[9px] uppercase tracking-widest active:scale-95 transition-all shadow-lg"><RefreshCw size={14} /> Retry Signal</button></div>
               </div>
             ) : !scanning ? (
               <div className="py-12 sm:py-20 text-center space-y-8 animate-fade-in">
                  <div className="relative inline-block"><div className="absolute inset-0 bg-ncc-red blur-3xl opacity-10 animate-pulse"></div><div className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-[2.5rem] flex items-center justify-center mx-auto border border-slate-100 shadow-2xl relative z-10"><Camera size={40} className="text-slate-300" /></div></div>
                  <div className="space-y-2"><h3 className="text-xl sm:text-2xl font-black text-ncc-navy uppercase tracking-tight leading-none italic">Command Attendance</h3><p className="text-slate-400 text-[9px] font-black uppercase tracking-widest max-w-[240px] mx-auto leading-relaxed">Initiate optical signal recognition to mark presence.</p></div>
                  <button onClick={startScanner} className="w-full bg-ncc-red text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-ncc-navy active:scale-[0.98] transition-all shadow-2xl shadow-ncc-red/20 flex items-center justify-center gap-3 group"><Zap size={16} className="group-hover:animate-pulse" /> Capture Signal</button>
               </div>
             ) : (
               <div className="space-y-8 animate-fade-in">
                  <div id="reader" className="overflow-hidden rounded-2xl border-4 border-ncc-navy shadow-2xl bg-black aspect-square max-w-[320px] mx-auto relative"><div className="absolute inset-0 border-t-2 border-ncc-red animate-[scan_2s_ease-in-out_infinite] z-20"></div></div>
                  <div className="text-center space-y-4">
                     <div className="inline-flex items-center gap-3 px-4 py-2 bg-ncc-navy text-white rounded-full font-black text-[9px] uppercase tracking-widest shadow-xl"><Clock size={12} className="animate-spin" /> Process Active...</div>
                     <p className="text-slate-400 text-[8px] font-black uppercase tracking-widest leading-relaxed italic">Align signal within boundaries.</p>
                     <button onClick={() => setScanning(false)} className="text-ncc-red font-black text-[9px] uppercase tracking-widest border-b border-ncc-red hover:opacity-70 transition-all">Terminate Process</button>
                  </div>
               </div>
             )}
          </div>
        </div>
        <p className="text-center mt-8 text-[8px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-3"><Command size={10} /> Personnel ID: {user?.enrollmentNumber || 'UNIDENTIFIED'}</p>
      </div>
      <style>{`@keyframes scan { 0%, 100% { transform: translateY(0); opacity: 0; } 50% { transform: translateY(320px); opacity: 1; } }`}</style>
    </div>
  );
};

export default ScanAttendance;
