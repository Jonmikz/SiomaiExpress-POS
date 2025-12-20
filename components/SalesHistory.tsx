
import React, { useState } from 'react';
import { Search, History, Calendar, DollarSign, Package, StickyNote, FileText } from 'lucide-react';
import { Transaction } from '../types';

interface SalesHistoryProps {
  transactions: Transaction[];
}

const SalesHistory: React.FC<SalesHistoryProps> = ({ transactions }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = [...transactions]
    .sort((a, b) => b.timestamp - a.timestamp)
    .filter(t => 
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
      t.notes?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const totalRevenue = transactions.reduce((acc, t) => acc + t.total, 0);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-5">
           <div className="w-16 h-16 bg-orange-100 rounded-[24px] flex items-center justify-center text-orange-600">
              <DollarSign size={32} />
           </div>
           <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Lifetime Sales</p>
              <p className="text-2xl font-black text-slate-800">₱{totalRevenue.toLocaleString()}</p>
           </div>
        </div>
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-5">
           <div className="w-16 h-16 bg-blue-100 rounded-[24px] flex items-center justify-center text-blue-600">
              <History size={32} />
           </div>
           <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Orders</p>
              <p className="text-2xl font-black text-slate-800">{transactions.length}</p>
           </div>
        </div>
        <div className="bg-slate-900 p-8 rounded-[40px] shadow-2xl flex items-center gap-5 text-white">
           <div className="w-16 h-16 bg-slate-800 rounded-[24px] flex items-center justify-center text-orange-500">
              <FileText size={32} />
           </div>
           <div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Latest Order</p>
              <p className="text-lg font-black">{transactions.length > 0 ? `#${transactions[transactions.length-1].id}` : 'No orders yet'}</p>
           </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by ID or notes..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-black focus:ring-2 focus:ring-orange-200 focus:outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="text-xs font-black text-slate-400 uppercase tracking-widest">
           Showing {filteredTransactions.length} results
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Order Ticket</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Items Purchased</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Date & Time</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Total Bill</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-300">
                       <History size={64} className="mb-4 opacity-20" />
                       <p className="font-bold text-slate-400">No transaction records found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <span className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm">
                        #{t.id}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-wrap gap-2">
                        {t.items.map((item, idx) => (
                          <span key={idx} className="flex items-center gap-1.5 bg-white border border-slate-200 px-2 py-1 rounded-md text-[10px] font-bold text-slate-600">
                            <Package size={10} className="text-orange-500" />
                            {item.quantity}x {item.name}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex flex-col">
                          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                             <Calendar size={14} className="text-slate-400" />
                             {new Date(t.timestamp).toLocaleDateString()}
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase ml-5">
                             {new Date(t.timestamp).toLocaleTimeString()}
                          </span>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex flex-col">
                          <span className="text-sm font-black text-slate-900">₱{t.total.toFixed(2)}</span>
                          {t.discount > 0 && (
                            <span className="text-[10px] font-bold text-emerald-500 uppercase">
                               -₱{t.discount.toFixed(2)} Disc.
                            </span>
                          )}
                       </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                       {t.notes ? (
                         <div className="flex items-center justify-end gap-2 text-slate-500 italic text-xs group-hover:text-slate-800 transition-colors max-w-[200px] ml-auto">
                            <StickyNote size={14} className="text-orange-300 shrink-0" />
                            <span className="truncate">{t.notes}</span>
                         </div>
                       ) : (
                         <span className="text-[10px] font-bold text-slate-300 uppercase">No notes</span>
                       )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesHistory;
