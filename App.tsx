
import React, { useState, useMemo } from 'react';
import { useHMSStore } from './store';
import { UserRole } from './types';
import Registration from './components/Registration';
import Dashboard from './components/Dashboard';
import Vitals from './components/Vitals';
import LabModule from './components/LabModule';
import MedicationModule from './components/MedicationModule';
import BillingModule from './components/BillingModule';
import DischargeModule from './components/DischargeModule';
import PharmacyModule from './components/PharmacyModule';
import { 
  Users, Activity, FlaskConical, Pill, Receipt, LogOut, 
  Menu, ClipboardList, ShieldAlert, UserCheck, Package
} from 'lucide-react';

const App: React.FC = () => {
  const store = useHMSStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedPatientUhid, setSelectedPatientUhid] = useState<string | null>(null);

  const selectedPatient = useMemo(() => 
    store.patients.find(p => p.uhid === selectedPatientUhid) || null
  , [selectedPatientUhid, store.patients]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ClipboardList, roles: Object.values(UserRole) },
    { id: 'registration', label: 'Registration', icon: Users, roles: [UserRole.ADMIN, UserRole.NURSE, UserRole.BILLING] },
    { id: 'vitals', label: 'Vitals', icon: Activity, roles: [UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
    { id: 'lab', label: 'Lab Reports', icon: FlaskConical, roles: [UserRole.ADMIN, UserRole.DOCTOR, UserRole.LAB_TECH] },
    { id: 'medication', label: 'Treatments', icon: Pill, roles: [UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
    { id: 'pharmacy', label: 'Pharmacy', icon: Package, roles: [UserRole.ADMIN, UserRole.PHARMACIST, UserRole.BILLING] },
    { id: 'billing', label: 'Billing', icon: Receipt, roles: [UserRole.ADMIN, UserRole.BILLING] },
    { id: 'discharge', label: 'Discharge', icon: LogOut, roles: [UserRole.ADMIN, UserRole.DOCTOR] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(store.currentUser.role));

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard store={store} setSelectedPatient={setSelectedPatientUhid} setActiveTab={setActiveTab} />;
      case 'registration': return <Registration store={store} />;
      case 'vitals': return <Vitals store={store} patient={selectedPatient} />;
      case 'lab': return <LabModule store={store} patient={selectedPatient} />;
      case 'medication': return <MedicationModule store={store} patient={selectedPatient} />;
      case 'pharmacy': return <PharmacyModule store={store} patient={selectedPatient} />;
      case 'billing': return <BillingModule store={store} patient={selectedPatient} />;
      case 'discharge': return <DischargeModule store={store} patient={selectedPatient} />;
      default: return <Dashboard store={store} setSelectedPatient={setSelectedPatientUhid} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans">
      <aside className={`bg-slate-900 text-white flex-shrink-0 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} flex flex-col no-print`}>
        <div className="p-4 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          {sidebarOpen && <span className="text-xl font-bold tracking-tight">THANIVITA</span>}
        </div>
        <nav className="flex-1 mt-6 px-3 overflow-y-auto">
          {filteredNavItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-1 transition-colors ${
                activeTab === item.id ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
            {sidebarOpen && <p className="text-xs text-slate-500 mb-2 font-semibold uppercase">Switch Role</p>}
            <select 
                className="bg-slate-800 text-white text-xs p-2 rounded w-full border-none focus:ring-1 focus:ring-emerald-500"
                value={store.currentUser.role}
                onChange={(e) => store.setCurrentUser({...store.currentUser, role: e.target.value as UserRole})}
            >
                {Object.values(UserRole).map(role => (
                    <option key={role} value={role}>{role}</option>
                ))}
            </select>
        </div>
      </aside>
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 no-print">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-100 rounded-full">
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <h2 className="text-lg font-semibold text-slate-800 capitalize">
                {activeTab}
                {selectedPatient && <span className="text-slate-400 font-normal ml-2">/ {selectedPatient.name} ({selectedPatient.uhid})</span>}
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="text-right">
                <p className="font-medium text-slate-900 leading-none">{store.currentUser.name}</p>
                <p className="text-xs text-slate-500 mt-1">{store.currentUser.role}</p>
            </div>
            <div className="bg-slate-100 w-10 h-10 rounded-full flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-slate-600" />
            </div>
          </div>
        </header>
        <section className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </section>
      </main>
    </div>
  );
};

export default App;
