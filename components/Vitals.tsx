
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Plus, History } from 'lucide-react';

const Vitals: React.FC<{ store: any, patient: any }> = ({ store, patient }) => {
  const [formData, setFormData] = useState({
    temp: '', pulse: '', systolic: '', diastolic: '', rr: '', spo2: '', weight: '', height: ''
  });

  const patientVitals = useMemo(() => 
    store.vitals.filter((v: any) => v.patientUhid === patient?.uhid)
  , [store.vitals, patient]);

  const bmi = useMemo(() => {
    const w = Number(formData.weight);
    const h = Number(formData.height) / 100;
    if (w && h) return (w / (h * h)).toFixed(1);
    return '0.0';
  }, [formData.weight, formData.height]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return alert('Select a patient first');
    const newRecord = {
      id: Date.now().toString(),
      patientUhid: patient.uhid,
      temp: Number(formData.temp),
      pulse: Number(formData.pulse),
      bpSystolic: Number(formData.systolic),
      bpDiastolic: Number(formData.diastolic),
      respiratoryRate: Number(formData.rr),
      spo2: Number(formData.spo2),
      weight: Number(formData.weight),
      height: Number(formData.height),
      bmi: Number(bmi),
      recordedBy: store.currentUser.name,
      timestamp: new Date().toISOString()
    };
    store.addVitals(newRecord);
    setFormData({ temp: '', pulse: '', systolic: '', diastolic: '', rr: '', spo2: '', weight: '', height: '' });
  };

  if (!patient) return (
    <div className="flex flex-col items-center justify-center h-64 text-slate-400">
        <Activity className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-lg">Please select a patient from the dashboard to view/record vitals.</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-600" /> New Vitals Entry
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Temp (°F)</label>
              <input type="number" step="0.1" value={formData.temp} onChange={e => setFormData({...formData, temp: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Pulse (bpm)</label>
              <input type="number" value={formData.pulse} onChange={e => setFormData({...formData, pulse: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Systolic</label>
              <input type="number" value={formData.systolic} onChange={e => setFormData({...formData, systolic: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Diastolic</label>
              <input type="number" value={formData.diastolic} onChange={e => setFormData({...formData, diastolic: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Resp Rate</label>
              <input type="number" value={formData.rr} onChange={e => setFormData({...formData, rr: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">SpO₂ (%)</label>
              <input type="number" value={formData.spo2} onChange={e => setFormData({...formData, spo2: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Weight (kg)</label>
              <input type="number" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Height (cm)</label>
              <input type="number" value={formData.height} onChange={e => setFormData({...formData, height: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:border-emerald-500" />
            </div>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center">
            <span className="text-sm font-bold text-slate-600">Calculated BMI</span>
            <span className={`text-xl font-bold ${Number(bmi) > 25 ? 'text-rose-600' : 'text-emerald-600'}`}>{bmi}</span>
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
            Record Shift Vitals
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2"><History className="w-5 h-5 text-emerald-600" /> Vitals History & Trends</span>
            </h3>
            <div className="h-64 w-full">
                {patientVitals.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={patientVitals}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="timestamp" tickFormatter={(ts) => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} />
                            <YAxis />
                            <Tooltip labelFormatter={(ts) => new Date(ts).toLocaleString()} />
                            <Line type="monotone" dataKey="spo2" stroke="#10b981" strokeWidth={2} name="SpO₂" />
                            <Line type="monotone" dataKey="pulse" stroke="#3b82f6" strokeWidth={2} name="Pulse" />
                            <Line type="monotone" dataKey="bpSystolic" stroke="#f43f5e" strokeWidth={2} name="Systolic" />
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center bg-slate-50 border border-dashed rounded-lg text-slate-400">
                        No trend data available yet
                    </div>
                )}
            </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 font-bold text-slate-500 uppercase text-xs">
                    <tr>
                        <th className="px-6 py-4">Time</th>
                        <th className="px-6 py-4">T / P / BP</th>
                        <th className="px-6 py-4">SpO₂ / RR</th>
                        <th className="px-6 py-4">Recorded By</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {patientVitals.map((v: any) => (
                        <tr key={v.id}>
                            <td className="px-6 py-4 text-slate-500">{new Date(v.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</td>
                            <td className="px-6 py-4">
                                <span className="font-bold">{v.temp}°F</span> • {v.pulse} bpm • {v.bpSystolic}/{v.bpDiastolic}
                            </td>
                            <td className="px-6 py-4">
                                <span className={v.spo2 < 95 ? 'text-rose-600 font-bold' : 'text-slate-900'}>{v.spo2}%</span> • {v.respiratoryRate} /min
                            </td>
                            <td className="px-6 py-4 text-xs font-medium text-slate-500 uppercase">{v.recordedBy}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Vitals;
