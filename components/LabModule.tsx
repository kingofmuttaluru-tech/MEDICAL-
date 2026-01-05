
import React, { useState } from 'react';
import { FlaskConical, AlertCircle, FileText, Printer } from 'lucide-react';

const LabModule: React.FC<{ store: any, patient: any }> = ({ store, patient }) => {
  const [formData, setFormData] = useState({
    testName: '', dept: 'Hematology', sampleType: 'Blood', refRange: '', observed: '', units: '', method: '', pathologist: ''
  });

  const patientTests = store.labTests.filter((t: any) => t.patientUhid === patient?.uhid);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return alert('Select patient');
    const newTest = {
      id: Date.now().toString(),
      patientUhid: patient.uhid,
      testName: formData.testName,
      department: formData.dept as any,
      sampleType: formData.sampleType,
      referenceRange: formData.refRange,
      observedValue: formData.observed,
      units: formData.units,
      method: formData.method,
      status: 'Normal' as any, // Simple logic for demo
      pathologist: formData.pathologist,
      reportDate: new Date().toISOString()
    };
    store.addLabTest(newTest);
    setFormData({ testName: '', dept: 'Hematology', sampleType: 'Blood', refRange: '', observed: '', units: '', method: '', pathologist: '' });
  };

  if (!patient) return <div className="text-center py-20 text-slate-400">Select a patient to access Lab Module</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-emerald-600" /> Enter Test Results (NABL Standard)
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1 col-span-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-500">Test Name</label>
                <input required type="text" value={formData.testName} onChange={e => setFormData({...formData, testName: e.target.value})} className="w-full px-3 py-2 border rounded-lg" placeholder="e.g. Hemoglobin" />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Department</label>
                <select value={formData.dept} onChange={e => setFormData({...formData, dept: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                    <option>Hematology</option>
                    <option>Biochemistry</option>
                    <option>Microbiology</option>
                    <option>Pathology</option>
                </select>
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Sample Type</label>
                <input type="text" value={formData.sampleType} onChange={e => setFormData({...formData, sampleType: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Observed Value</label>
                <input required type="text" value={formData.observed} onChange={e => setFormData({...formData, observed: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Units</label>
                <input type="text" value={formData.units} onChange={e => setFormData({...formData, units: e.target.value})} className="w-full px-3 py-2 border rounded-lg" placeholder="g/dL" />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Ref. Range</label>
                <input type="text" value={formData.refRange} onChange={e => setFormData({...formData, refRange: e.target.value})} className="w-full px-3 py-2 border rounded-lg" placeholder="12.0 - 15.0" />
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500">Methodology</label>
                <input type="text" value={formData.method} onChange={e => setFormData({...formData, method: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="space-y-1 col-span-1 md:col-span-3">
                <label className="text-xs font-bold text-slate-500">Authorised Signatory / Pathologist</label>
                <input required type="text" value={formData.pathologist} onChange={e => setFormData({...formData, pathologist: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="flex items-end">
                <button type="submit" className="w-full bg-emerald-600 text-white py-2 rounded-lg font-bold hover:bg-emerald-700">Add Test</button>
            </div>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Verified Lab Reports</h3>
            <button onClick={() => window.print()} className="flex items-center gap-2 text-sm text-emerald-600 font-medium no-print">
                <Printer className="w-4 h-4" /> Download NABL Report
            </button>
        </div>
        <div className="p-8 print-only hidden">
            <div className="flex justify-between items-start mb-8 border-b pb-6">
                <div>
                    <h1 className="text-3xl font-black text-emerald-700">THANIVITA HOSPITAL</h1>
                    <p className="text-sm font-bold text-slate-500">NABL ACCREDITED LABORATORY • MC-1234</p>
                </div>
                <div className="text-right text-xs">
                    <p>123 Health Ave, Bangalore</p>
                    <p>Phone: +91 80 1234 5678</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
                <div>
                    <p><strong>Patient Name:</strong> {patient.name}</p>
                    <p><strong>UHID:</strong> {patient.uhid}</p>
                    <p><strong>Age/Gender:</strong> {patient.age} / {patient.gender}</p>
                </div>
                <div className="text-right">
                    <p><strong>Ref By:</strong> {patient.doctorName}</p>
                    <p><strong>Report Date:</strong> {new Date().toLocaleString()}</p>
                </div>
            </div>
        </div>
        
        <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                <tr>
                    <th className="px-6 py-4">Test Description</th>
                    <th className="px-6 py-4 text-center">Result</th>
                    <th className="px-6 py-4">Units</th>
                    <th className="px-6 py-4">Bio Ref Interval</th>
                    <th className="px-6 py-4">Method</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {patientTests.map((t: any) => (
                    <tr key={t.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                            <p className="font-bold text-slate-800">{t.testName}</p>
                            <p className="text-xs text-slate-400 italic">{t.department}</p>
                        </td>
                        <td className="px-6 py-4 text-center">
                            <span className="font-bold text-lg">{t.observedValue}</span>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{t.units}</td>
                        <td className="px-6 py-4 text-slate-500 font-mono text-xs">{t.referenceRange}</td>
                        <td className="px-6 py-4 text-xs text-slate-400 uppercase">{t.method}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        
        <div className="p-10 flex justify-between items-center print-only hidden mt-20 border-t">
            <div className="text-center">
                <p className="text-xs text-slate-400 italic">*** End of Report ***</p>
            </div>
            <div className="text-center border-t-2 border-slate-900 pt-2 px-10">
                <p className="font-bold text-sm">Dr. Pathologist, MD</p>
                <p className="text-xs text-slate-500 uppercase">Consultant Pathologist</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LabModule;
