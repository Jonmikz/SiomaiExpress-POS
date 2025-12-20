
import React, { useState } from 'react';
import { Trophy, Star, TrendingUp, Search, UserCheck } from 'lucide-react';
import { Member } from '../types';

interface MembershipProps {
  members: Member[];
}

const Membership: React.FC<MembershipProps> = ({ members }) => {
  const [filter, setFilter] = useState<'points' | 'spent' | 'bill'>('points');
  const [search, setSearch] = useState('');

  const sortedMembers = [...members]
    .filter(m => m.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (filter === 'points') return b.points - a.points;
      if (filter === 'spent') return b.totalSpent - a.totalSpent;
      return b.highestBill - a.highestBill;
    });

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-5">
           <div className="w-16 h-16 bg-orange-100 rounded-[24px] flex items-center justify-center text-orange-600">
              <Trophy size={32} />
           </div>
           <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Top Loyalist</p>
              <p className="text-2xl font-black text-slate-800">{sortedMembers[0]?.name || '--'}</p>
           </div>
        </div>
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-5">
           <div className="w-16 h-16 bg-blue-100 rounded-[24px] flex items-center justify-center text-blue-600">
              <Star size={32} />
           </div>
           <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Members</p>
              <p className="text-2xl font-black text-slate-800">{members.length}</p>
           </div>
        </div>
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-5">
           <div className="w-16 h-16 bg-emerald-100 rounded-[24px] flex items-center justify-center text-emerald-600">
              <TrendingUp size={32} />
           </div>
           <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Average Points</p>
              <p className="text-2xl font-black text-slate-800">{(members.reduce((a, b) => a + b.points, 0) / members.length).toFixed(0)}</p>
           </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm w-full md:w-auto">
          {[
            { id: 'points', label: 'Points Leader' },
            { id: 'spent', label: 'Top Spenders' },
            { id: 'bill', label: 'Highest Bill' }
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id as any)}
              className={`flex-1 md:flex-none px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${filter === opt.id ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search members..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-black focus:ring-2 focus:ring-orange-200 focus:outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center gap-3">
           <UserCheck className="text-orange-500" />
           <h3 className="font-black text-slate-800 text-lg uppercase tracking-tight">Siomai VIP Members</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
          {sortedMembers.map((member, idx) => (
            <div key={member.id} className="group relative bg-slate-50 rounded-[32px] p-6 border border-slate-100 hover:bg-white hover:shadow-2xl hover:-translate-y-1 transition-all">
              <div className="absolute top-4 right-4 bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shadow-lg">
                #{idx + 1}
              </div>
              <div className="flex items-center gap-5 mb-6">
                <img src={member.photo} className="w-20 h-20 rounded-[28px] object-cover border-4 border-white shadow-md" alt={member.name} />
                <div>
                  <h4 className="font-black text-slate-800 text-lg leading-tight">{member.name}</h4>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Joined {member.joinDate}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Current Points</span>
                  <span className="font-black text-orange-600 text-sm">{member.points.toLocaleString()} pts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Total Spent</span>
                  <span className="font-black text-slate-800 text-sm">₱{member.totalSpent.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Highest Bill</span>
                  <span className="font-black text-slate-800 text-sm">₱{member.highestBill.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-200 flex gap-2">
                 <button className="flex-1 py-2 rounded-xl bg-white border border-slate-200 text-[10px] font-black uppercase text-slate-500 hover:bg-slate-900 hover:text-white transition-all">Profile</button>
                 <button className="flex-1 py-2 rounded-xl bg-white border border-slate-200 text-[10px] font-black uppercase text-slate-500 hover:bg-slate-900 hover:text-white transition-all">Redeem</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Membership;
