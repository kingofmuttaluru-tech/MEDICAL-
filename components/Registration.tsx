
import React, { useState } from 'react';
import { UserRole } from '../types';
import { Save, UserCircle } from 'lucide-react';

const Registration: React.FC<{ store: any }> = ({ store }) => {
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'Male', mobile: '', address: '',
    aadhaar: '', type: 'OPD', doctorName: '', ward: '', room: '', bed: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPatient = {
      uhid: `TH-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.name,
      age: Number(formData.age),
      gender: formData.gender as any,
      mobile: formData.mobile,
      address: formData.address,
      aadhaar: formData.aadhaar,
      type: formData.type as any,
      admissionDate: new Date().toISOString(),
      doctorName: formData.doctorName,
      wardInfo: formData.type === 'IPD' ? { ward: formData.ward, room: formData.room, bed: formData.bed } : undefined
    };
    store.addPatient(newPatient);
    alert('Patient Registered Successfully! UHID: ' + newPatient.uhid);
    setFormData({ name: '', age: '', gender: 'Male', mobile: '', address: '', aadhaar: '', type: 'OPD', doctorName: '', ward: '', room: '', bed: '' });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <UserCircle className="w-8 h-8 text-emerald-600" />
        <div>
            <h3 className="text-xl font-bold text-slate-800">New Patient Registration</h3>
            <p className="text-sm text-slate-500">Fill in clinical and demographic details</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Full Name *</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Age *</label>
                <input required type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Gender *</label>
                <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Mobile Number *</label>
            <input required type="tel" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Aadhaar (Optional)</label>
            <input type="text" value={formData.aadhaar} onChange={e => setFormData({...formData, aadhaar: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-semibold text-slate-700">Address *</label>
            <textarea required rows={2} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
        </div>

        <div className="border-t border-slate-100 pt-8">
            <h4 className="text-md font-bold text-slate-800 mb-6">Admission Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Admission Type</label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" checked={formData.type === 'OPD'} onChange={() => setFormData({...formData, type: 'OPD'})} className="text-emerald-600 focus:ring-emerald-500" />
                            <span className="text-sm">OPD</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" checked={formData.type === 'IPD'} onChange={() => setFormData({...formData, type: 'IPD'})} className="text-emerald-600 focus:ring-emerald-500" />
                            <span className="text-sm">IPD</span>
                        </label>
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Consulting Doctor</label>
                    <input type="text" value={formData.doctorName} onChange={e => setFormData({...formData, doctorName: e.target.value})} placeholder="e.g. Dr. Ramesh" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                
                {formData.type === 'IPD' && (
                    <div className="md:col-span-2 grid grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Ward</label>
                            <input type="text" value={formData.ward} onChange={e => setFormData({...formData, ward: e.target.value})} className="w-full px-3 py-1.5 rounded-lg border border-slate-200 outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Room</label>
                            <input type="text" value={formData.room} onChange={e => setFormData({...formData, room: e.target.value})} className="w-full px-3 py-1.5 rounded-lg border border-slate-200 outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Bed No</label>
                            <input type="text" value={formData.bed} onChange={e => setFormData({...formData, bed: e.target.value})} className="w-full px-3 py-1.5 rounded-lg border border-slate-200 outline-none" />
                        </div>
                    </div>
                )}
            </div>
        </div>

        <div className="flex justify-end pt-4">
          <button type="submit" className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all">
            <Save className="w-5 h-5" /> Generate UHID & Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default Registration;
