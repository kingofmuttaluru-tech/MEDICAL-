
import React from 'react';
import { UserRole } from '../types';
import { Search, UserPlus, FileText, ArrowRight } from 'lucide-react';

const Dashboard: React.FC<{ store: any, setSelectedPatient: (id: string) => void, setActiveTab: (tab: string) => void }> = ({ store, setSelectedPatient, setActiveTab }) => {
  const stats = [
    { label: 'Total Patients', value: store.patients.length, color: 'bg-blue-500' },
    { label: 'OPD Today', value: store.patients.filter((p: any) => p.type === 'OPD').length, color: 'bg-emerald-500' },
    { label: 'IPD Occupancy', value: store.patients.filter((p: any) => p.type === 'IPD').length, color: 'bg-amber-500' },
    { label: 'Pending Lab Reports', value: store.labTests.filter((t: any) => t.status === 'Pending').length, color: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <div className="flex items-center justify-between mt-2">
              <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
              <div className={`${stat.color} w-2 h-10 rounded-full`}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">Recent Patients</h3>
          <div className="flex gap-2">
             <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Search UHID/Name..." className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 outline-none w-64" />
             </div>
             {[UserRole.ADMIN, UserRole.NURSE].includes(store.currentUser.role) && (
                 <button onClick={() => setActiveTab('registration')} className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-emerald-700 transition-colors">
                    <UserPlus className="w-4 h-4" /> Register New
                 </button>
             )}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">UHID</th>
                <th className="px-6 py-4">Patient Name</th>
                <th className="px-6 py-4">Age/Gender</th>
                <th className="px-6 py-4">Admission</th>
                <th className="px-6 py-4">Dept/Ward</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {store.patients.map((p: any) => (
                <tr key={p.uhid} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-slate-400">{p.uhid}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{p.name}</td>
                  <td className="px-6 py-4 text-slate-500">{p.age}y / {p.gender}</td>
                  <td className="px-6 py-4 text-slate-500">{new Date(p.admissionDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.type === 'IPD' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {p.type} {p.wardInfo ? `- ${p.wardInfo.ward}` : ''}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                        onClick={() => {
                            setSelectedPatient(p.uhid);
                            // Auto-navigate to vitals if nurse, reports if doc
                            const target = store.currentUser.role === UserRole.NURSE ? 'vitals' : 'medication';
                            setActiveTab(target);
                        }}
                        className="text-emerald-600 hover:text-emerald-800 font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        View Records <ArrowRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
