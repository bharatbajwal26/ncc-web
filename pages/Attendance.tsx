import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Shield, Calendar, Download, Search, History, RefreshCw, CheckCircle, Printer, Users, UserCheck, UserMinus, Clock, AlertTriangle, TrendingUp, Save, QrCode, X, ArrowLeft
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

interface Cadet { _id: string; name: string; enrollmentNumber: string; rank?: string; }
interface Stats { total: number; present: number; absent: number; late: number; }

const Attendance = () => {
  const [cadets, setCadets] = useState<Cadet[]>([]);
  const [myAttendance, setMyAttendance] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [date, setDate] = useState(new Date().toLocaleDateString('en-CA'));
  const [type, setType] = useState<'OFFICIAL' | 'UNOFFICIAL'>('UNOFFICIAL');
  const [attendance, setAttendance] = useState<Record<string, 'PRESENT' | 'ABSENT'>>({});
  const [stats, setStats] = useState<Stats>({ total: 0, present: 0, absent: 0, late: 0 });
  const [loading, setLoading] = useState(true);
  const [qrLoading, setQrLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [qrData, setQrData] = useState<any>(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [searchTerm, setSearchTerm] = useState('');
  const [historySearchTerm, setHistorySearchTerm] = useState('');
  const timerRef = useRef<any>(null);
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';
  const isManagement = isAdmin || user?.role === 'SUB_ADMIN';

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await API.get(`/attendance/stats?date=${date}&type=${type}`);
      setStats(data);
    } catch (err) { console.error("Stats failed"); }
  }, [date, type]);

  const fetchHistory = useCallback(async () => {
    try {
      const { data } = await API.get('/attendance/all');
      setHistory(data);
    } catch (err) { console.error("History failed"); }
  }, []);

  const generateQR = async () => {
    setQrLoading(true);
    try {
      const { data } = await API.post('/attendance/qr/generate');
      setQrData(data);
      setTimeLeft(60);
    } catch (err) { console.error('Signal failed'); }
    finally { setQrLoading(false); }
  };

  useEffect(() => {
    if (showQrModal && !qrLoading) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => { if (prev <= 1) { generateQR(); return 60; } return prev - 1; });
      }, 1000);
    } else { if (timerRef.current) clearInterval(timerRef.current); }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [showQrModal, qrLoading]);

  const handlePrintQR = () => {
    if (qrData?.token) {
      const printWindow = window.open('', '_blank');
      if (!printWindow) return;
      printWindow.document.write(`<html><head><title>NCC ATTENDANCE SIGNAL</title><style>body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; text-align: center; color: #0A1F44; } .container { border: 10px solid #D32F2F; padding: 40px; border-radius: 40px; max-width: 600px; } h1 { font-size: 48px; font-weight: 900; margin: 0; } .qr-box { margin: 30px auto; padding: 20px; border: 2px dashed #CBD5E1; }</style></head><body><div class="container"><div>NATIONAL CADET CORPS</div><h1>79UK BN NCC</h1><div class="qr-box" id="qr"></div><div>VALID FOR: ${new Date().toLocaleDateString('en-IN').toUpperCase()}</div></div><script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script><script>new QRCode(document.getElementById("qr"), { text: "${qrData.token}", width: 350, height: 350 }); setTimeout(() => { window.print(); window.close(); }, 1500);</script></body></html>`);
      printWindow.document.close();
    }
  };

  const downloadCSV = () => {
    const dataToExport = history.filter(r => r.cadetId?.name?.toLowerCase().includes(historySearchTerm.toLowerCase()) || r.cadetId?.enrollmentNumber?.toLowerCase().includes(historySearchTerm.toLowerCase()));
    const headers = ['Personnel Identity', 'Enrolment no', 'Attendance Type', 'Duty Date', 'Status', 'Authority'];
    const rows = dataToExport.map(r => [`"${r.cadetId?.rank || 'CADET'} ${r.cadetId?.name || 'N/A'}"`, `"${r.cadetId?.enrollmentNumber || 'N/A'}"`, r.type === 'OFFICIAL' ? 'STAFF' : 'CADET', new Date(r.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(), r.status, `"${r.markedBy?.rank || 'OFFICER'} ${r.markedBy?.name || 'ADMIN'}"`]);
    const csvString = "\uFEFF" + headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.setAttribute("download", `NCC_Attendance_Report.csv`); link.style.display = 'none'; document.body.appendChild(link);
    setTimeout(() => { link.click(); setTimeout(() => { document.body.removeChild(link); URL.revokeObjectURL(url); }, 100); }, 0);
  };

  const fetchCadets = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/auth/cadets'); setCadets(data);
      const initialAttendance: Record<string, 'PRESENT' | 'ABSENT'> = {};
      data.forEach((cadet: Cadet) => { initialAttendance[cadet._id] = 'ABSENT'; });
      try {
        const { data: existingRecords } = await API.get(`/attendance/date/${date}?type=${type}`);
        existingRecords.forEach((record: any) => { if (record.cadetId?._id) initialAttendance[record.cadetId._id] = record.status; });
      } catch (err) {}
      setAttendance(initialAttendance);
    } catch (err) {}
    finally { setLoading(false); }
  }, [date, type]);

  const fetchMyAttendance = useCallback(async () => {
    try { const { data } = await API.get('/attendance/my'); setMyAttendance(data); } catch (err) {}
    finally { setLoading(false); }
  }, []);

  useEffect(() => {
    if (isManagement) { fetchCadets(); fetchStats(); if (showHistory) fetchHistory(); }
    else { fetchMyAttendance(); }
  }, [fetchCadets, fetchMyAttendance, fetchStats, fetchHistory, isManagement, date, type, showHistory]);

  const toggleStatus = (id: string) => { setAttendance(prev => ({ ...prev, [id]: prev[id] === 'PRESENT' ? 'ABSENT' : 'PRESENT' })); };

  const handleSave = async () => {
    setMessage('');
    try {
      const attendanceData = Object.entries(attendance).map(([cadetId, status]) => ({ cadetId, status }));
      await API.post('/attendance/mark', { date, type, attendanceData });
      setMessage('Attendance Registry Synchronized!');
      fetchStats();
    } catch (err) { alert('Sync aborted.'); }
  };

  const filteredCadets = cadets.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.enrollmentNumber?.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredHistory = history.filter(r => r.cadetId?.name?.toLowerCase().includes(historySearchTerm.toLowerCase()) || r.cadetId?.enrollmentNumber?.toLowerCase().includes(historySearchTerm.toLowerCase()));

  const groupRecordsByDate = (records: any[]) => {
    return records.reduce((groups: any, record) => {
      const d = new Date(record.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
      if (!groups[d]) groups[d] = []; groups[d].push(record); return groups;
    }, {});
  };

  if (!isManagement) {
     const groupedMyAttendance = groupRecordsByDate(myAttendance);
     return (
        <div className="max-w-7xl mx-auto animate-fade-in space-y-6 font-sans px-4 pb-32 text-left">
           <div className="bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 relative overflow-hidden group military-texture">
              <div className="absolute top-0 right-0 w-24 h-24 bg-ncc-navy/5 rounded-full -ml-12 -mt-12 transition-transform group-hover:scale-110"></div>
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 relative z-10">
                 <div className="space-y-2">
                    <h1 className="text-xl sm:text-4xl font-black text-ncc-navy uppercase italic">Personnel Attendance</h1>
                    <div className="flex items-center gap-2"><span className="w-1 h-3 bg-ncc-red rounded-full"></span><p className="text-[7px] sm:text-[10px] text-slate-500 font-black uppercase tracking-widest">Individual Service Record</p></div>
                 </div>
                 <Link to="/scan-attendance" className="bg-ncc-red text-white px-8 py-3.5 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-ncc-navy active:scale-95 shadow-xl transition-all flex items-center gap-2"><QrCode size={16} /> Scan Daily Signal</Link>
              </div>
           </div>
           <div className="space-y-6">
             {Object.keys(groupedMyAttendance).length > 0 ? (
               Object.entries(groupedMyAttendance).map(([dateLabel, records]: [string, any]) => (
                 <div key={dateLabel} className="space-y-4 animate-fade-in text-left">
                    <div className="flex items-center gap-3 ml-2"><div className="h-px bg-slate-200 flex-1"></div><span className="bg-white px-4 py-2 rounded-full border border-slate-100 text-[7px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">{dateLabel}</span><div className="h-px bg-slate-200 flex-1"></div></div>
                    <div className="grid grid-cols-1 gap-3">
                       {records.map((record: any) => (
                         <div key={record._id} className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-slate-200 flex justify-between items-center hover:bg-slate-50/50 transition-colors military-texture">
                            <div className="flex items-center gap-4"><div className="p-2 bg-ncc-navy/5 rounded-lg text-ncc-navy"><Clock size={16} /></div><div><p className="font-black text-ncc-navy uppercase text-[10px] sm:text-sm tracking-widest">Duty Authorized</p><p className="text-[7px] sm:text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Verified via Unit Command</p></div></div>
                            <span className={`px-4 py-2 rounded-lg text-[8px] sm:text-[10px] font-black uppercase tracking-widest border ${record.status === 'PRESENT' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-ncc-red/5 text-ncc-red border-ncc-red/10'}`}>{record.status}</span>
                         </div>
                       ))}
                    </div>
                 </div>
               ))
             ) : (
               <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-slate-200 flex flex-col items-center justify-center space-y-4 military-texture"><AlertTriangle size={32} className="text-slate-100" /><div className="space-y-1"><p className="text-slate-300 font-black uppercase text-xs italic">Attendance Signal Absence</p><p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">No attendance records found.</p></div></div>
             )}
           </div>
        </div>
     );
  }

  const groupedHistory = groupRecordsByDate(filteredHistory);

  return (
    <div className="max-w-7xl mx-auto animate-fade-in space-y-6 sm:space-y-10 font-sans px-4 pb-32 text-left">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 sm:gap-8 bg-white p-6 sm:p-10 rounded-[2rem] shadow-sm border border-slate-200 relative overflow-hidden military-texture group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-ncc-navy/5 rounded-full -ml-12 -mt-12 transition-transform group-hover:scale-110"></div>
        <div className="space-y-2 text-left relative z-10"><h1 className="text-xl sm:text-4xl font-black text-ncc-navy tracking-tight italic leading-none">Attendance Command</h1><div className="flex items-center gap-2"><span className="w-1 h-3 bg-ncc-red rounded-full"></span><p className="text-[8px] sm:text-[10px] text-slate-500 font-black uppercase tracking-widest">Battalion Personnel Authorization</p></div></div>
        <div className="flex flex-wrap items-center gap-3 relative z-10 w-full sm:w-auto">
          <button onClick={() => setShowHistory(true)} className="flex-1 sm:flex-none bg-white border-2 border-slate-100 text-slate-400 px-5 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-all font-black text-[9px] uppercase tracking-widest active:scale-95 shadow-sm"><History size={16} /> Logs</button>
          {qrData ? (
             <div className="flex gap-2 w-full sm:w-auto"><button onClick={() => setShowQrModal(true)} className="flex-1 bg-ncc-red text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-ncc-red/90 shadow-xl font-black text-[9px] uppercase tracking-widest active:scale-95"><QrCode size={16} /> Signal</button><button onClick={handlePrintQR} className="flex-1 bg-ncc-navy text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-ncc-navy-dark shadow-xl font-black text-[9px] uppercase tracking-widest active:scale-95"><Printer size={16} /> Print</button></div>
          ) : (
             <button onClick={generateQR} disabled={qrLoading} className="flex-1 sm:flex-none bg-ncc-red text-white px-8 py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-ncc-red/90 shadow-xl font-black text-[9px] uppercase tracking-widest active:scale-95 disabled:opacity-50">{qrLoading ? <RefreshCw className="animate-spin" size={16} /> : <QrCode size={16} />} Generate Signal</button>
          )}
          <button onClick={handleSave} className="flex-1 sm:flex-none bg-ncc-navy text-white px-8 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-ncc-navy-dark shadow-xl font-black text-[9px] uppercase tracking-widest active:scale-95"><Save size={16} /> Sync</button>
          <button onClick={() => { fetchCadets(); fetchStats(); }} className="p-3 text-slate-400 hover:text-ncc-navy rounded-xl border border-slate-100 bg-white"><RefreshCw size={18} className={loading ? 'animate-spin' : ''} /></button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
         <StatsCard label="Strength" value={stats.total} icon={<Users className="text-ncc-navy" size={20} />} />
         <StatsCard label="Present" value={stats.present} icon={<UserCheck className="text-emerald-500" size={20} />} />
         <StatsCard label="Absent" value={stats.absent} icon={<UserMinus className="text-ncc-red" size={20} />} />
         <StatsCard label="Late" value={stats.late} icon={<Clock className="text-amber-500" size={20} />} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-6 sm:p-10 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden military-texture text-left">
         <div className="space-y-4">
            <div className="flex items-center gap-2"><Shield size={14} className="text-ncc-navy/40" /><label className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance Protocol</label></div>
            <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full bg-slate-50 px-6 py-4 rounded-xl border border-slate-200 text-[10px] font-black uppercase outline-none focus:ring-4 focus:ring-ncc-navy/5 cursor-pointer shadow-inner relative z-10"><option value="UNOFFICIAL">CADET ATTENDANCE</option>{isAdmin && <option value="OFFICIAL">STAFF PARADE</option>}</select>
         </div>
         <div className="space-y-4">
            <div className="flex items-center gap-2"><Calendar size={14} className="text-ncc-navy/40" /><label className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Date</label></div>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-slate-50 px-6 py-4 rounded-xl border border-slate-200 text-[10px] font-black outline-none focus:ring-4 focus:ring-ncc-navy/5 shadow-inner uppercase relative z-10" />
         </div>
      </div>

      {message && <div className="p-4 rounded-xl border-2 border-emerald-100 bg-emerald-50 text-emerald-700 flex items-center gap-3 animate-fade-in font-black text-[9px] uppercase shadow-sm"><CheckCircle size={20} /> {message}</div>}

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden relative">
        <div className="p-4 sm:p-8 border-b border-slate-100 bg-slate-50/30">
           <div className="relative w-full max-w-xl mx-auto sm:mx-0"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} /><input type="text" className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-ncc-navy/5 outline-none text-xs font-bold transition-all shadow-sm" placeholder="Search registry..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
        </div>
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left">
            <thead><tr className="bg-slate-50/80 border-b border-slate-100"><th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Personnel Identity</th><th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Duty Status</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCadets.map((cadet) => (
                <tr key={cadet._id} className="hover:bg-slate-50/50 transition-colors group/row">
                  <td className="px-10 py-8"><div className="flex items-center gap-6"><div className="w-12 h-12 rounded-xl bg-ncc-navy text-white flex items-center justify-center font-black text-lg shadow-lg group-hover/row:rotate-6 transition-transform">{cadet.name.charAt(0)}</div><div><p className="font-black text-ncc-navy text-sm uppercase italic leading-none">Jai Hind {cadet.rank || 'CADET'} {cadet.name}</p><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 flex items-center gap-1.5"><TrendingUp size={10} className="text-ncc-red/30" /> {cadet.enrollmentNumber || 'ID-PENDING'}</p></div></div></td>
                  <td className="px-10 py-8 text-center"><div className="flex justify-center"><button onClick={() => toggleStatus(cadet._id)} className={`min-w-[140px] flex items-center justify-center gap-3 px-8 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border shadow-sm ${attendance[cadet._id] === 'PRESENT' ? 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100' : 'bg-ncc-red/5 text-ncc-red border-ncc-red/10 hover:bg-ncc-red/10'} active:scale-95`}>{attendance[cadet._id] === 'PRESENT' ? <CheckCircle size={14} /> : <X size={14} />} {attendance[cadet._id]}</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="sm:hidden divide-y divide-slate-100">
          {filteredCadets.map((cadet) => (
            <div key={cadet._id} className="p-5 space-y-4 military-texture text-left"><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-lg bg-ncc-navy text-white flex items-center justify-center font-black text-base shadow-lg">{cadet.name.charAt(0)}</div><div className="flex-1 min-w-0"><p className="font-black text-ncc-navy uppercase text-xs truncate italic">Jai Hind {cadet.rank || 'CADET'} {cadet.name}</p><p className="text-[8px] text-slate-400 font-bold uppercase mt-1 truncate">{cadet.enrollmentNumber || 'ID-PENDING'}</p></div></div><button onClick={() => toggleStatus(cadet._id)} className={`w-full flex items-center justify-center gap-3 py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all border shadow-sm ${attendance[cadet._id] === 'PRESENT' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-ncc-red/5 text-ncc-red border-ncc-red/20'} active:scale-95`}>{attendance[cadet._id] === 'PRESENT' ? <CheckCircle size={12} /> : <X size={12} />} {attendance[cadet._id]}</button></div>
          ))}
        </div>
      </div>

      {showHistory && (
        <div className="fixed inset-0 bg-ncc-navy-dark/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-10 z-[100] animate-fade-in">
           <div className="bg-white rounded-[2rem] max-w-5xl w-full max-h-[95vh] flex flex-col border border-white/10 relative overflow-hidden shadow-2xl">
              <div className="p-6 sm:p-10 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white z-10 shrink-0 gap-6">
                <div className="flex items-center gap-4"><button onClick={() => setShowHistory(false)} className="p-3 bg-slate-50 text-ncc-navy hover:text-ncc-red rounded-xl border border-slate-100 transition-all"><ArrowLeft size={20} /></button><div className="text-left border-l-2 border-slate-100 pl-4 space-y-1"><h2 className="text-xl sm:text-3xl font-black text-ncc-navy uppercase tracking-tighter italic leading-none">Archives</h2><p className="text-[7px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest">Official Records Node</p></div></div>
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto"><div className="relative flex-1 sm:min-w-[240px]"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} /><input type="text" placeholder="Filter..." className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[9px] font-bold outline-none" value={historySearchTerm} onChange={(e) => setHistorySearchTerm(e.target.value)} /></div><button onClick={downloadCSV} className="bg-ncc-navy text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-ncc-navy-dark shadow-xl font-black text-[9px] uppercase active:scale-95"><Download size={14} /> Export</button></div>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#FAFAFA] p-4 sm:p-8 military-texture">
                 {Object.keys(groupedHistory).length > 0 ? (
                    <div className="space-y-8">{Object.entries(groupedHistory).map(([dateLabel, records]: [string, any]) => (
                          <div key={dateLabel} className="space-y-4 text-left"><div className="flex items-center gap-3"><span className="bg-ncc-navy text-white px-4 py-1.5 rounded-lg text-[7px] sm:text-[9px] font-black uppercase shadow-lg">{dateLabel}</span><div className="h-px bg-slate-200 flex-1"></div></div><div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"><div className="overflow-x-auto"><table className="w-full text-left min-w-[700px]"><thead><tr className="bg-slate-50/80"><th className="px-6 py-4 text-[7px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest">Personnel</th><th className="px-6 py-4 text-[7px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest">ID</th><th className="px-6 py-4 text-[7px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th><th className="px-6 py-4 text-[7px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest">Auth</th></tr></thead><tbody className="divide-y divide-slate-100">{records.map((record: any) => (<tr key={record._id} className="hover:bg-slate-50/30 transition-colors"><td className="px-6 py-4"><p className="font-black text-ncc-navy uppercase text-[9px] sm:text-xs italic truncate max-w-[140px]">Jai Hind {record.cadetId?.rank || 'CADET'} {record.cadetId?.name || 'N/A'}</p></td><td className="px-6 py-4"><p className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase">{record.cadetId?.enrollmentNumber || 'NO-ID'}</p></td><td className="px-6 py-4 text-center"><span className={`px-3 py-1 rounded-full text-[7px] sm:text-[8px] font-black uppercase tracking-widest border ${record.status === 'PRESENT' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>{record.status}</span></td><td className="px-6 py-4"><p className="text-[7px] sm:text-[9px] font-black text-ncc-navy uppercase truncate max-w-[120px]">Jai Hind {record.markedBy?.rank || 'OFFICER'} {record.markedBy?.name || 'ADMIN'}</p></td></tr>))}</tbody></table></div></div></div>
                       ))}</div>
                 ) : (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center"><Search size={32} className="text-slate-200 mx-auto" /><p className="text-slate-400 font-black uppercase text-[9px] sm:text-xs">Registry Clear</p></div>
                 )}
              </div>
           </div>
        </div>
      )}

      {showQrModal && qrData?.token && (
        <div className="fixed inset-0 bg-ncc-navy-dark/95 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-fade-in"><div className="bg-white rounded-[2.5rem] p-8 sm:p-12 max-w-lg w-full text-center relative overflow-hidden shadow-2xl border border-white/20"><div className="absolute top-0 left-0 w-full h-1 bg-ncc-red shadow-[0_0_15px_#D32F2F]"></div><button onClick={() => setShowQrModal(false)} className="absolute top-6 right-6 p-2.5 bg-slate-50 text-slate-300 hover:text-ncc-red rounded-xl active:scale-90 transition-all"><X size={20} /></button><div className="flex flex-col items-center gap-8 text-center"><div className="space-y-2"><h2 className="text-2xl sm:text-3xl font-black text-ncc-navy uppercase tracking-tighter italic leading-none">Command Signal</h2><p className="text-[8px] sm:text-[10px] font-black text-ncc-red uppercase tracking-[0.4em] animate-pulse">Authorized Active</p></div><div className="relative group p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner"><QRCodeCanvas value={String(qrData.token)} size={240} level="M" includeMargin={true} /><div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-ncc-navy text-white px-6 py-2 rounded-full font-black text-[7px] sm:text-[9px] uppercase tracking-widest shadow-xl flex items-center gap-2"><Clock size={10} className="text-ncc-gold animate-spin" /> {timeLeft}s</div></div><div className="grid grid-cols-2 gap-4 w-full"><button onClick={handlePrintQR} className="bg-ncc-navy text-white py-4 rounded-xl font-black text-[9px] uppercase tracking-widest active:scale-95 shadow-xl"><Printer size={16} className="mx-auto mb-1" /> Print</button><button onClick={generateQR} disabled={qrLoading} className="bg-white border-2 border-slate-100 text-slate-400 py-4 rounded-xl font-black text-[9px] uppercase active:scale-95"><RefreshCw size={16} className={`mx-auto mb-1 ${qrLoading ? 'animate-spin' : ''}`} /> Refresh</button></div></div></div></div>
      )}
    </div>
  );
};

const StatsCard = ({ label, value, icon }: { label: string, value: number | string, icon: React.ReactNode }) => (
   <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500 military-texture text-left"><div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-[2rem] opacity-5 group-hover:opacity-10 transition-opacity bg-current`}></div><div className="flex flex-col gap-3 relative z-10"><div className="flex justify-between items-start"><div className="p-2 bg-slate-50 rounded-xl border border-slate-100 shadow-inner group-hover:rotate-12 transition-transform">{icon}</div><span className="text-[6px] sm:text-[8px] font-black text-slate-300 uppercase tracking-widest">Active</span></div><div className="space-y-0.5"><p className="text-xl sm:text-3xl font-black text-ncc-navy leading-none truncate">{value}</p><p className="text-[7px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p></div></div></div>
);

export default Attendance;
