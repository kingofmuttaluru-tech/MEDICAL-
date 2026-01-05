
import React, { useState } from 'react';
import { generateClinicalSummary } from '../services/geminiService';
import { FileText, Sparkles, Printer, Save, Loader2 } from 'lucide-react';

const DischargeModule: React.FC<{ store: any, patient: any }> = ({ store, patient }) => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [notes, setNotes] = useState('');

  const handleGenerateAI = async () => {
    if (!notes) return alert('Please enter some clinical notes first');
    setLoading(true);
    try {
      const result = await generateClinicalSummary(notes);
      setSummary(result);
    } catch (e) {
      console.error(e);
      alert('AI Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!patient) return <div className="text-center py-20 text-slate-400">Select a patient for discharge</div>;

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6 no-print">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" /> Clinical Notes for Discharge
            </h3>
            <p className="text-sm text-slate-500 mb-4">Paste clinical observations, diagnosis, and treatment history here for the AI to summarize.</p>
            <textarea 
                rows={10} 
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Patient presented with acute abdominal pain. CT scan showed appendicitis. Laparoscopic appendectomy performed on Day 2. Post-op recovery was uneventful..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
            />
            <button 
                onClick={handleGenerateAI}
                disabled={loading}
                className="w-full mt-4 bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all"
            >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                Draft Discharge Summary with AI
            </button>
        </div>
      </div>

      <div className="bg-white p-10 rounded-xl border border-slate-200 shadow-xl print:shadow-none print:border-none min-h-[800px] flex flex-col">
        <div className="border-b-2 border-slate-900 pb-6 mb-8 text-center flex justify-between items-center">
            <div className="text-left">
                <h1 className="text-2xl font-black text-slate-900">THANIVITA HOSPITAL</h1>
                <p className="text-xs font-bold text-slate-500">ISO 9001:2015 CERTIFIED • MULTISPECIALITY CARE</p>
            </div>
            <button onClick={() => window.print()} className="no-print bg-slate-900 text-white p-3 rounded-lg flex items-center gap-2">
                <Printer className="w-4 h-4" /> Print
            </button>
        </div>

        <div className="grid grid-cols-2 gap-4 text-[10px] mb-8 uppercase font-bold text-slate-600">
            <div>
                <p>Patient: <span className="text-slate-900">{patient.name}</span></p>
                <p>UHID: <span className="text-slate-900">{patient.uhid}</span></p>
                <p>Age/Sex: <span className="text-slate-900">{patient.age} / {patient.gender}</span></p>
            </div>
            <div className="text-right">
                <p>Admission: <span className="text-slate-900">{new Date(patient.admissionDate).toLocaleDateString()}</span></p>
                <p>Discharge: <span className="text-slate-900">{new Date().toLocaleDateString()}</span></p>
                <p>Doctor: <span className="text-slate-900">{patient.doctorName}</span></p>
            </div>
        </div>

        <div className="flex-1 whitespace-pre-wrap font-serif text-sm text-slate-800 leading-relaxed">
            {summary || (
                <div className="text-slate-300 italic flex items-center justify-center h-full border-2 border-dashed rounded-xl">
                    Discharge summary content will appear here...
                </div>
            )}
        </div>

        <div className="mt-12 pt-10 grid grid-cols-2 gap-20">
            <div className="text-center">
                <div className="h-1 bg-slate-200 mb-2"></div>
                <p className="text-xs font-bold uppercase">Patient Signature</p>
            </div>
            <div className="text-center">
                <div className="h-1 bg-slate-200 mb-2"></div>
                <p className="text-xs font-bold uppercase">Consultant Physician</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DischargeModule;
