
import React, { useState, useMemo } from 'react';
import { 
  Search, Package, ShoppingCart, TrendingDown, 
  AlertTriangle, Plus, Printer, Trash2, Sparkles, 
  CalendarClock, Truck, History, Info
} from 'lucide-react';
import { suggestDrugAlternatives } from '../services/geminiService';

const PharmacyModule: React.FC<{ store: any, patient: any }> = ({ store, patient }) => {
  const [view, setView] = useState<'billing' | 'inventory' | 'purchase'>('billing');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<any[]>([]);
  const [loadingAlternatives, setLoadingAlternatives] = useState(false);
  const [aiAlternatives, setAiAlternatives] = useState<string | null>(null);

  const NEAR_EXPIRY_DAYS = 60;

  const isNearExpiry = (dateStr: string) => {
    const expiry = new Date(dateStr).getTime();
    const now = new Date().getTime();
    const diffDays = (expiry - now) / (1000 * 60 * 60 * 24);
    return diffDays > 0 && diffDays <= NEAR_EXPIRY_DAYS;
  };

  const isExpired = (dateStr: string) => {
    return new Date(dateStr).getTime() < new Date().getTime();
  };

  // Inventory Aggregation
  const inventoryStatus = useMemo(() => {
    return store.medicines.map((m: any) => {
      const medicineBatches = store.batches.filter((b: any) => b.medicineId === m.id);
      const totalStock = medicineBatches.reduce((sum: number, b: any) => sum + b.currentQuantity, 0);
      const nearestExpiry = medicineBatches.sort((a: any, b: any) => 
        new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
      )[0];

      return {
        ...m,
        totalStock,
        nearestExpiryDate: nearestExpiry?.expiryDate,
        batches: medicineBatches
      };
    });
  }, [store.medicines, store.batches]);

  const filteredInventory = useMemo(() => {
    if (!searchTerm) return [];
    return inventoryStatus.filter((item: any) => 
      item.brandName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.genericName.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 15); // Performance limit for search results
  }, [inventoryStatus, searchTerm]);

  const addToCart = (medicine: any, batch: any) => {
    if (isExpired(batch.expiryDate)) return alert('CRITICAL: Cannot dispense expired medicine.');
    if (batch.currentQuantity <= 0) return alert('Out of stock.');
    setCart(prev => [...prev, { ...medicine, batch, quantity: 1 }]);
  };

  const subTotal = cart.reduce((sum, item) => sum + (item.salePrice * item.quantity), 0);
  const gstTotal = cart.reduce((sum, item) => sum + ((item.salePrice * item.quantity) * (item.gstPercent / 100)), 0);
  const total = subTotal + gstTotal;

  const handleFetchAlternatives = async (drugName: string) => {
    setLoadingAlternatives(true);
    try {
        const result = await suggestDrugAlternatives(drugName);
        setAiAlternatives(result);
    } catch (e) {
        setAiAlternatives("AI suggestions unavailable.");
    } finally {
        setLoadingAlternatives(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex gap-2 no-print bg-white p-2 rounded-xl border border-slate-200 shadow-sm w-fit">
        <button 
          onClick={() => setView('billing')}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${view === 'billing' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <ShoppingCart className="w-4 h-4" /> POS Billing
        </button>
        <button 
          onClick={() => setView('inventory')}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${view === 'inventory' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Package className="w-4 h-4" /> Stock Manager
        </button>
        <button 
          onClick={() => setView('purchase')}
          className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${view === 'purchase' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Truck className="w-4 h-4" /> Purchase Entry
        </button>
      </div>

      {view === 'billing' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="relative mb-8">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                <input 
                  type="text" 
                  placeholder="Scan Barcode or Search Brand/Generic..." 
                  className="w-full pl-14 pr-4 py-5 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-emerald-500 focus:bg-white transition-all outline-none text-xl font-medium"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  autoFocus
                />
              </div>

              {searchTerm.length > 0 && (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                  {filteredInventory.map((item: any) => (
                    <div key={item.id} className="p-5 rounded-2xl border border-slate-100 bg-white hover:border-emerald-300 hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xl font-black text-slate-900">{item.brandName}</h4>
                            <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-0.5 rounded font-black uppercase">SCH {item.schedule}</span>
                          </div>
                          <p className="text-emerald-600 font-bold italic text-sm">{item.genericName} {item.strength}</p>
                          <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-widest">{item.manufacturer} • {item.dosageForm} • {item.packSize}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-slate-900">₹{item.salePrice}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">MRP ₹{item.mrp} • HSN {item.hsnCode}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-50">
                        {item.batches.map((batch: any) => {
                          const expired = isExpired(batch.expiryDate);
                          const nearExp = isNearExpiry(batch.expiryDate);
                          const lowStock = batch.currentQuantity < 50;
                          
                          return (
                            <button 
                              key={batch.id}
                              disabled={expired || batch.currentQuantity <= 0}
                              onClick={() => addToCart(item, batch)}
                              className={`flex items-center gap-4 px-4 py-2.5 rounded-xl border-2 text-xs font-black transition-all ${
                                  expired ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed grayscale' :
                                  nearExp ? 'bg-orange-50 border-orange-400 text-orange-700 hover:bg-orange-100 animate-pulse' :
                                  lowStock ? 'bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100' :
                                  'bg-white border-slate-100 text-slate-600 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50'
                              }`}
                            >
                              <div className="text-left">
                                <p className="text-[9px] text-slate-400 uppercase tracking-tighter">Batch</p>
                                <p>{batch.batchNumber}</p>
                              </div>
                              <div className="text-left border-l pl-4 border-slate-200">
                                <p className="text-[9px] text-slate-400 uppercase tracking-tighter">Stock</p>
                                <p>{batch.currentQuantity}</p>
                              </div>
                              <div className="text-left border-l pl-4 border-slate-200">
                                <p className="text-[9px] text-slate-400 uppercase tracking-tighter">Expiry</p>
                                <p className="flex items-center gap-1">
                                  {nearExp && <CalendarClock className="w-3 h-3" />}
                                  {new Date(batch.expiryDate).toLocaleDateString([], { month: 'short', year: '2-digit' })}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                        {item.totalStock === 0 && (
                          <div className="flex items-center gap-4">
                            <span className="text-xs text-rose-500 font-black uppercase flex items-center gap-1">
                              <AlertTriangle className="w-4 h-4" /> Out of Stock
                            </span>
                            <button 
                                onClick={() => handleFetchAlternatives(item.brandName)}
                                className="text-xs text-indigo-600 flex items-center gap-1 font-bold bg-indigo-50 px-3 py-2 rounded-lg hover:bg-indigo-100"
                            >
                                <Sparkles className="w-3 h-3" /> Find Generic Substitute
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {filteredInventory.length === 0 && (
                    <div className="text-center py-10 text-slate-400">No drugs found matching "{searchTerm}"</div>
                  )}
                </div>
              )}

              {aiAlternatives && (
                  <div className="mt-8 p-5 bg-indigo-50 rounded-2xl border-2 border-indigo-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                    <button onClick={() => setAiAlternatives(null)} className="absolute top-3 right-4 text-indigo-300 hover:text-indigo-600 font-black">✕</button>
                    <h5 className="text-xs font-black text-indigo-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 animate-bounce" /> Gemini Clinical Substitution AI
                    </h5>
                    <div className="text-sm text-indigo-900 whitespace-pre-wrap leading-relaxed font-medium">{aiAlternatives}</div>
                  </div>
              )}
            </div>
          </div>

          {/* Checkout Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[750px] sticky top-6">
              <div className="p-6 bg-slate-900 text-white">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-black tracking-tighter flex items-center gap-2 italic uppercase">
                      <ShoppingCart className="w-5 h-5 text-emerald-400" /> Dispense Order
                  </h3>
                  <div className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded font-black">STATION-04</div>
                </div>
                {patient ? (
                    <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10">
                        <p className="text-[10px] text-white/40 font-bold uppercase mb-1">Billing to Patient</p>
                        <p className="font-bold text-white text-sm">{patient.name}</p>
                        <p className="font-mono text-xs text-emerald-400">{patient.uhid}</p>
                    </div>
                ) : (
                    <div className="mt-4 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      <p className="text-[10px] font-bold">WALK-IN CUSTOMER (OPD)</p>
                    </div>
                )}
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {cart.map((item, idx) => {
                  const nearExp = isNearExpiry(item.batch.expiryDate);
                  return (
                    <div key={idx} className={`flex justify-between items-center group animate-in slide-in-from-right-4 duration-300 ${nearExp ? 'p-3 bg-orange-50 rounded-2xl border-2 border-orange-200' : ''}`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-black text-slate-800 text-sm">{item.brandName}</p>
                          {nearExp && (
                            <span className="bg-orange-500 text-white text-[8px] px-1.5 py-0.5 rounded-full font-black uppercase animate-pulse">Near Exp</span>
                          )}
                        </div>
                        <p className="text-[9px] text-slate-400 uppercase font-black tracking-tighter">B: {item.batch.batchNumber} • GST {item.gstPercent}% • HSN {item.hsnCode}</p>
                      </div>
                      <div className="flex items-center gap-3">
                          <input 
                              type="number" 
                              className="w-10 bg-slate-50 border-none rounded-lg py-1 font-black text-xs text-center" 
                              value={item.quantity} 
                              onChange={(e) => {
                                  const newCart = [...cart];
                                  newCart[idx].quantity = Math.max(1, Number(e.target.value));
                                  setCart(newCart);
                              }}
                          />
                          <p className="text-sm font-black text-slate-900 w-16 text-right">₹{(item.salePrice * item.quantity).toFixed(2)}</p>
                          <button onClick={() => setView('billing' as any)} className="p-1 hover:bg-rose-50 rounded text-rose-300 hover:text-rose-500 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                      </div>
                    </div>
                  );
                })}
                {cart.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-200 italic text-center p-10 opacity-50">
                        <ShoppingCart className="w-16 h-16 mb-4" strokeWidth={1} />
                        <p className="text-sm font-bold">READY TO SCAN</p>
                        <p className="text-[10px] mt-2 font-black uppercase tracking-widest">Master Drug Database Active</p>
                    </div>
                )}
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-3">
                <div className="flex justify-between text-xs text-slate-500 font-bold uppercase tracking-wider">
                    <span>Subtotal</span>
                    <span>₹{subTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 font-bold uppercase tracking-wider">
                    <span>GST (CGST+SGST)</span>
                    <span>₹{gstTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-end border-t-2 border-dashed border-slate-200 pt-4">
                    <span className="text-xs font-black text-slate-900 uppercase tracking-widest">Net Payable</span>
                    <span className="text-4xl font-black text-slate-900 leading-none">₹{total.toFixed(0)}<span className="text-sm text-slate-400">.{(total % 1).toFixed(2).split('.')[1]}</span></span>
                </div>
                <button 
                  disabled={cart.length === 0}
                  className="w-full mt-6 bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-emerald-100 hover:bg-emerald-700 hover:scale-[1.02] disabled:opacity-50 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-tighter"
                >
                    Finalise Invoice <Printer className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {view === 'inventory' && (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100 shadow-sm">
                <p className="text-[10px] font-black text-orange-800 uppercase tracking-widest">Near Expiry (60D)</p>
                <h3 className="text-3xl font-black text-orange-900 mt-1">
                    {inventoryStatus.filter((i: any) => i.nearestExpiryDate && isNearExpiry(i.nearestExpiryDate)).length}
                </h3>
            </div>
            <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 shadow-sm">
                <p className="text-[10px] font-black text-rose-800 uppercase tracking-widest">Out of Stock</p>
                <h3 className="text-3xl font-black text-rose-900 mt-1">
                    {inventoryStatus.filter((i: any) => i.totalStock === 0).length}
                </h3>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm md:col-span-2 flex items-center justify-between">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input 
                    type="text" placeholder="Search drug master..." 
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500"
                    value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-900 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">
                      <tr>
                          <th className="px-8 py-5">Product Details</th>
                          <th className="px-8 py-5">HSN & Schedule</th>
                          <th className="px-8 py-5">Total Stock</th>
                          <th className="px-8 py-5">Next Expiry</th>
                          <th className="px-8 py-5">Value (MRP)</th>
                          <th className="px-8 py-5 text-right">Status</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                      {inventoryStatus.map((item: any) => {
                        const nearExp = item.nearestExpiryDate && isNearExpiry(item.nearestExpiryDate);
                        const expired = item.nearestExpiryDate && isExpired(item.nearestExpiryDate);
                        
                        return (
                          <tr key={item.id} className={`hover:bg-slate-50 transition-colors ${nearExp ? 'bg-orange-50/20' : ''}`}>
                              <td className="px-8 py-4">
                                  <p className="font-black text-slate-900 text-sm">{item.brandName}</p>
                                  <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">{item.genericName} • {item.dosageForm} • {item.packSize}</p>
                              </td>
                              <td className="px-8 py-4">
                                <p className="font-mono text-xs text-slate-500">{item.hsnCode}</p>
                                <p className={`text-[10px] font-black ${item.schedule !== 'OTC' ? 'text-rose-500' : 'text-slate-400'}`}>SCHEDULE {item.schedule}</p>
                              </td>
                              <td className="px-8 py-4">
                                  <span className={`font-black text-lg ${item.totalStock < 50 ? 'text-rose-500' : 'text-slate-900'}`}>{item.totalStock}</span>
                              </td>
                              <td className={`px-8 py-4 text-xs font-black ${nearExp ? 'text-orange-600' : expired ? 'text-rose-600' : 'text-slate-500'}`}>
                                  <div className="flex items-center gap-2">
                                    {nearExp && <CalendarClock className="w-4 h-4" />}
                                    {item.nearestExpiryDate ? new Date(item.nearestExpiryDate).toLocaleDateString([], { month: 'long', year: 'numeric' }) : 'N/A'}
                                  </div>
                              </td>
                              <td className="px-8 py-4 font-bold text-slate-800">₹{(item.totalStock * item.mrp).toLocaleString()}</td>
                              <td className="px-8 py-4 text-right">
                                  {item.totalStock === 0 ? (
                                      <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-[9px] font-black uppercase tracking-widest border border-rose-200">Stock Out</span>
                                  ) : expired ? (
                                      <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-[9px] font-black uppercase tracking-widest border border-slate-200">Expired</span>
                                  ) : nearExp ? (
                                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-[9px] font-black uppercase tracking-widest border border-orange-200 animate-pulse">Near Exp</span>
                                  ) : (
                                      <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-100">Ready</span>
                                  )}
                              </td>
                          </tr>
                        );
                      })}
                  </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {view === 'purchase' && (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl border border-slate-200 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
           <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 uppercase italic tracking-tighter">
             <Truck className="w-8 h-8 text-emerald-500" /> New Stock Inward (Purchase)
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Select Product</label>
                <select className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-all">
                  <option>-- Select Drug from Master --</option>
                  {store.medicines.slice(0, 100).map((m: any) => (
                    <option key={m.id} value={m.id}>{m.brandName} ({m.genericName})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Supplier Invoice No.</label>
                <input type="text" className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" placeholder="e.g. INV-2024-998" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Batch Number</label>
                <input type="text" className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500 uppercase" placeholder="BTCH123" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Expiry Date</label>
                <input type="month" className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Quantity (Units)</label>
                <input type="number" className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" placeholder="500" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Purchase Price (Net)</label>
                <input type="number" className="w-full p-4 bg-slate-50 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" placeholder="0.00" />
              </div>
           </div>
           <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between items-center">
             <div className="text-slate-500">
               <p className="text-xs font-bold uppercase tracking-widest">Projected Margin</p>
               <p className="text-lg font-black text-emerald-600">~ 18.5% Net</p>
             </div>
             <button className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-tighter hover:bg-slate-800 transition-all shadow-lg active:scale-95">
               Add Batch to Inventory
             </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default PharmacyModule;
