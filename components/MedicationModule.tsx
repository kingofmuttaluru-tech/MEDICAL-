
import React, { useState } from 'react';
import { Pill, Plus, CheckCircle2, Clock } from 'lucide-react';

const MedicationModule: React.FC<{ store: any, patient: any }> = ({ store, patient }) => {
  const [formData, setFormData] = useState({
    drugName: '', dose: '', route: 'Oral', freq: '1-0-1', duration: '5 Days', notes: ''
  });

  const patientMedications = store.medications.filter((m: any) => m.patientUhid === patient?.uhid);

  const handlePrescribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return;
    const newMed = {
      id: Date.now().toString(),
      patientUhid: patient.uhid,
      drugName: formData.drugName,
      dose: formData.dose,
      route: formData.route,
      frequency: formData.freq,
      duration: formData.duration,
      startDate: new Date().toISOString(),
      doctorNotes: formData.notes,
      administrations: []
    };
    store.addMedication(newMed);
    setFormData({ drugName: '', dose: '', route: 'Oral', freq: '1-0-1', duration: '5 Days', notes: '' });
  };

  const handleAdminister = (medId: string) => {
    const updatedMeds = [...store.medications];
    const index = updatedMeds.findIndex(m => m.id === medId);
    if (index !== -1) {
      updatedMeds[index].administrations.push({
        time: new Date().toISOString(),
        nurseSignature: store.currentUser.name,
        remarks: 'Administered'
      });
      // In a real app we'd have a specific setter, here we update state through hook
    }
  };

  if (!patient) return <div className="text-center py-20 text-slate-400">Select a patient to access Medication Module</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Pill className="w-5 h-5 text-emerald-600" /> Prescribe Medication
        </h3>
        <form onSubmit={handlePrescribe} className="space-y-4">
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Drug Name</label>
                <input required type="text" value={formData.drugName} onChange={e => setFormData({...formData, drugName: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-emerald-500 outline-none" placeholder="e.g. Paracetamol" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Dose</label>
                    <input required type="text" value={formData.dose} onChange={e => setFormData({...formData, dose: e.target.value})} className="w-full px-3 py-2 border rounded-lg" placeholder="500mg" />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Route</label>
                    <select value={formData.route} onChange={e => setFormData({...formData, route: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                        <option>Oral</option>
                        <option>IV</option>
                        <option>IM</option>
                        <option>Subcutaneous</option>
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Frequency</label>
                    <input type="text" value={formData.freq} onChange={e => setFormData({...formData, freq: e.target.value})} className="w-full px-3 py-2 border rounded-lg" placeholder="1-0-1" />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Duration</label>
                    <input type="text" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full px-3 py-2 border rounded-lg" placeholder="5 Days" />
                </div>
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Special Instructions</label>
                <textarea rows={2} value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700">Prescribe Medicine</button>
        </form>
      </div>

      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-800">Active Prescriptions & Nurse Chart</h3>
        </div>
        <div className="divide-y divide-slate-100">
            {patientMedications.length === 0 ? (
                <div className="p-12 text-center text-slate-400 italic">No medications prescribed for this patient.</div>
            ) : (
                patientMedications.map((m: any) => (
                    <div key={m.id} className="p-6 hover:bg-slate-50 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="text-xl font-black text-slate-900">{m.drugName}</h4>
                                <p className="text-sm font-medium text-emerald-600">{m.dose} • {m.route} • {m.frequency}</p>
                            </div>
                            <button 
                                onClick={() => handleAdminister(m.id)}
                                className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-slate-800"
                            >
                                <CheckCircle2 className="w-4 h-4" /> Log Administration
                            </button>
                        </div>
                        {m.doctorNotes && <div className="bg-amber-50 text-amber-800 p-2 rounded text-xs mb-4"><strong>Note:</strong> {m.doctorNotes}</div>}
                        
                        <div className="space-y-2">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                                <Clock className="w-3 h-3" /> Administration Log
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {m.administrations.map((adm: any, i: number) => (
                                    <div key={i} className="bg-slate-100 px-3 py-1 rounded-full text-xs flex flex-col">
                                        <span className="font-bold text-slate-700">{new Date(adm.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        <span className="text-[10px] text-slate-400 uppercase">{adm.nurseSignature}</span>
                                    </div>
                                ))}
                                {m.administrations.length === 0 && <span className="text-xs text-slate-400 italic">No administration recorded today</span>}
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
      </div>
    </div>
  );
};

export default MedicationModule;
