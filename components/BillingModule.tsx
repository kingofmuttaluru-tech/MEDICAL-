
import React, { useState, useMemo } from 'react';
import { Receipt, Plus, Trash2, Printer, CheckCircle } from 'lucide-react';

const BillingModule: React.FC<{ store: any, patient: any }> = ({ store, patient }) => {
  const [items, setItems] = useState<{ head: string, amount: string }[]>([
    { head: 'Registration Charges', amount: '500' },
    { head: 'Consultation Fee', amount: '1200' }
  ]);
  const [gstRate, setGstRate] = useState(12);
  const [discount, setDiscount] = useState(0);

  const subTotal = useMemo(() => items.reduce((sum, item) => sum + Number(item.amount || 0), 0), [items]);
  const gstAmount = useMemo(() => (subTotal * gstRate) / 100, [subTotal, gstRate]);
  const total = useMemo(() => subTotal + gstAmount - discount, [subTotal, gstAmount, discount]);

  const addItem = () => setItems([...items, { head: '', amount: '' }]);
  const removeItem = (idx: number) => setItems(items.filter((_, i) => i !== idx));

  if (!patient) return <div className="text-center py-20 text-slate-400">Select a patient for billing</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl print:shadow-none print:border-none">
        <div className="flex justify-between items-start mb-10 pb-6 border-b border-slate-100">
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">THANIVITA HOSPITAL</h1>
                <p className="text-slate-500 font-medium">123 Wellness Boulevard, Bangalore - 560001</p>
                <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest">GSTIN: 29AAAAA0000A1Z5</p>
            </div>
            <div className="text-right no-print">
                <button onClick={() => window.print()} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all">
                    <Printer className="w-5 h-5" /> Generate & Print Bill
                </button>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-10 text-sm bg-slate-50 p-6 rounded-xl border border-slate-100">
            <div className="space-y-2">
                <p><span className="text-slate-500 font-semibold w-24 inline-block">Patient Name:</span> <span className="font-bold text-slate-900">{patient.name}</span></p>
                <p><span className="text-slate-500 font-semibold w-24 inline-block">UHID:</span> <span className="font-mono text-emerald-600 font-bold">{patient.uhid}</span></p>
                <p><span className="text-slate-500 font-semibold w-24 inline-block">Age/Gender:</span> <span className="font-medium">{patient.age}Y / {patient.gender}</span></p>
            </div>
            <div className="space-y-2 text-right">
                <p><span className="text-slate-500 font-semibold">Bill Date:</span> <span className="font-medium">{new Date().toLocaleDateString()}</span></p>
                <p><span className="text-slate-500 font-semibold">Admission:</span> <span className="font-medium">{new Date(patient.admissionDate).toLocaleDateString()}</span></p>
                <p><span className="text-slate-500 font-semibold">Ward/Bed:</span> <span className="font-medium">{patient.wardInfo?.ward} - {patient.wardInfo?.bed}</span></p>
            </div>
        </div>

        <div className="mb-8 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left">
                <thead className="bg-slate-900 text-white text-xs uppercase font-black tracking-wider">
                    <tr>
                        <th className="px-6 py-4">Service Description</th>
                        <th className="px-6 py-4 text-right w-48">Amount (₹)</th>
                        <th className="px-4 py-4 w-12 no-print"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {items.map((item, idx) => (
                        <tr key={idx} className="group hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-3">
                                <input 
                                    type="text" value={item.head} 
                                    onChange={e => {
                                        const newItems = [...items];
                                        newItems[idx].head = e.target.value;
                                        setItems(newItems);
                                    }}
                                    className="w-full bg-transparent border-none focus:ring-0 font-medium text-slate-800 placeholder:text-slate-300" 
                                    placeholder="Enter charge head..."
                                />
                            </td>
                            <td className="px-6 py-3 text-right">
                                <input 
                                    type="number" value={item.amount} 
                                    onChange={e => {
                                        const newItems = [...items];
                                        newItems[idx].amount = e.target.value;
                                        setItems(newItems);
                                    }}
                                    className="w-full bg-transparent border-none focus:ring-0 text-right font-black text-slate-900" 
                                />
                            </td>
                            <td className="px-4 py-3 text-right no-print">
                                <button onClick={() => removeItem(idx)} className="text-rose-400 hover:text-rose-600 opacity-0 group-hover:opacity-100">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    ))}
                    <tr className="no-print">
                        <td colSpan={3} className="px-6 py-4 bg-slate-50">
                            <button onClick={addItem} className="text-emerald-600 text-sm font-bold flex items-center gap-2 hover:text-emerald-700">
                                <Plus className="w-4 h-4" /> Add Line Item
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="w-full md:w-1/2 space-y-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 no-print">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-2">Adjustments</p>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="text-xs text-slate-500">GST %</label>
                            <input type="number" value={gstRate} onChange={e => setGstRate(Number(e.target.value))} className="w-full p-2 rounded border" />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs text-slate-500">Discount ₹</label>
                            <input type="number" value={discount} onChange={e => setDiscount(Number(e.target.value))} className="w-full p-2 rounded border" />
                        </div>
                    </div>
                </div>
                <div className="p-4 border-l-4 border-emerald-500 bg-emerald-50 rounded-r-xl">
                    <p className="text-xs font-bold text-emerald-800 uppercase tracking-widest">Payment Status</p>
                    <div className="flex items-center gap-2 mt-1">
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                        <span className="font-black text-emerald-700">PAID VIA HDFC BANKING</span>
                    </div>
                </div>
            </div>

            <div className="w-full md:w-1/3 space-y-3">
                <div className="flex justify-between text-slate-500 font-medium">
                    <span>Subtotal:</span>
                    <span>₹{subTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500 font-medium">
                    <span>GST ({gstRate}%):</span>
                    <span>₹{gstAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-rose-500 font-medium">
                    <span>Discount:</span>
                    <span>- ₹{discount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3">
                    <span className="text-xl font-black text-slate-900 uppercase">Net Amount:</span>
                    <span className="text-3xl font-black text-emerald-600">₹{total.toLocaleString()}</span>
                </div>
            </div>
        </div>

        <div className="mt-20 pt-10 border-t border-slate-100 flex justify-between items-end">
            <div className="text-xs text-slate-400 italic">
                <p>Terms: Computer generated bill. No signature required.</p>
                <p>Contact +91 80 1234 5678 for queries.</p>
            </div>
            <div className="text-center">
                <div className="w-48 h-1 bg-slate-200 mb-2"></div>
                <p className="text-xs font-black text-slate-900 uppercase">Authorised Signatory</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">THANIVITA ACCOUNTS DEPT</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BillingModule;
