
import React from 'react';
import { Store, MapPin, AlertCircle, FileText, Briefcase } from 'lucide-react';
import { Franchisee } from '../types';

interface FranchiseProps {
  franchisees: Franchisee[];
}

const Franchise: React.FC<FranchiseProps> = ({ franchisees }) => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="z-10">
           <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase">Franchise Portal</h2>
           <p className="text-slate-400 max-w-md font-medium">Manage your Siomai Express partners, monitor dues, and approve inventory requests.</p>
        </div>
        <Store className="w-48 h-48 absolute -right-8 -bottom-8 text-slate-800/50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Active Partners</h3>
            <button className="bg-slate-100 p-2 rounded-xl hover:bg-orange-500 hover:text-white transition-all"><FileText size={20} /></button>
          </div>
          <div className="space-y-6">
            {franchisees.map(f => (
              <div key={f.id} className="flex items-center gap-5 p-4 rounded-3xl border border-slate-50 hover:border-slate-200 hover:bg-slate-50/50 transition-all">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                  <Store size={28} />
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-slate-800">{f.owner}</h4>
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase mt-1">
                    <MapPin size={12} /> {f.location}
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${f.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                    {f.status}
                  </span>
                  <p className="text-xs font-black text-slate-800 mt-2">Dues: ₱{f.monthlyDues.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100">
             <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-6">Pending Approvals</h3>
             <div className="flex flex-col items-center justify-center py-12 text-slate-300 border-2 border-dashed border-slate-100 rounded-[32px]">
                <AlertCircle size={48} className="mb-4 opacity-20" />
                <p className="font-bold">No pending requests</p>
                <p className="text-xs">All inventory orders are up to date.</p>
             </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-[40px] p-8 text-white shadow-xl shadow-orange-100">
             <div className="flex items-center gap-4 mb-6">
                <Briefcase size={24} />
                <h3 className="text-xl font-black uppercase tracking-tight">Expansion Target</h3>
             </div>
             <div className="flex items-end justify-between">
                <div>
                   <p className="text-orange-100 text-xs font-bold uppercase tracking-widest">Q4 Goal</p>
                   <p className="text-4xl font-black">15 Stores</p>
                </div>
                <div className="w-24 h-2 text-orange-200 bg-orange-700/30 rounded-full overflow-hidden">
                   <div className="w-[60%] h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Franchise;
