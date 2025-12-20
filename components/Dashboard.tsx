
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, PieChart, Sparkles } from 'lucide-react';
import { Transaction, Product } from '../types';
import { getBusinessInsights } from '../services/geminiService';

interface DashboardProps {
  transactions: Transaction[];
  products: Product[];
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, products }) => {
  const [aiInsight, setAiInsight] = useState<string>('Crunching the numbers...');

  useEffect(() => {
    const fetchInsight = async () => {
      const insight = await getBusinessInsights(transactions, products);
      setAiInsight(insight);
    };
    fetchInsight();
  }, [transactions, products]);

  const totalSales = transactions.reduce((acc, t) => acc + t.total, 0);
  const totalOrders = transactions.length;
  const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

  const chartData = [
    { name: '09:00', sales: 400 },
    { name: '10:00', sales: 700 },
    { name: '11:00', sales: transactions.length * 50 },
    { name: '12:00', sales: transactions.length * 80 },
    { name: '13:00', sales: 2000 },
    { name: '14:00', sales: 1500 },
    { name: '15:00', sales: 1100 },
  ];

  const stats = [
    { label: 'Total Sales', value: `₱${totalSales.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Orders', value: totalOrders.toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Avg Ticket', value: `₱${avgOrderValue.toFixed(2)}`, icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Growth', value: '+12.5%', icon: PieChart, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 animate-in fade-in duration-500 overflow-x-hidden">
      {/* AI Insight Card */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl md:rounded-3xl p-5 md:p-6 text-white shadow-xl shadow-orange-200 relative overflow-hidden group">
        <Sparkles className="absolute -right-4 -top-4 w-24 h-24 md:w-32 md:h-32 opacity-10 group-hover:scale-110 transition-transform" />
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-amber-200" />
          <h3 className="font-bold text-base md:text-lg">AI Business Analyst</h3>
        </div>
        <p className="text-orange-50 font-medium leading-snug md:leading-relaxed text-xs md:text-sm max-w-2xl relative z-10">
          "{aiInsight}"
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <div className={`p-2 md:p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Today</span>
            </div>
            <h4 className="text-slate-500 font-medium text-xs md:text-sm">{stat.label}</h4>
            <p className="text-xl md:text-2xl font-bold text-slate-800 mt-0.5 md:mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 md:mb-8 gap-4">
            <div>
              <h3 className="text-base md:text-lg font-bold text-slate-800">Sales Performance</h3>
              <p className="text-xs text-slate-400">Hourly revenue analysis</p>
            </div>
            <select className="bg-slate-50 border-none text-xs font-semibold text-slate-600 rounded-xl px-3 py-2 w-full sm:w-auto">
              <option>Today</option>
              <option>Weekly</option>
            </select>
          </div>
          <div className="h-60 md:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `₱${value}`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Categories */}
        <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-base md:text-lg font-bold text-slate-800 mb-6">Popular Items</h3>
          <div className="space-y-4 md:space-y-6">
            {products.slice(0, 4).map((product, i) => (
              <div key={product.id} className="flex items-center gap-3 md:gap-4">
                <img src={product.imageUrl} className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl object-cover shrink-0" alt="" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs md:text-sm font-bold text-slate-800 truncate">{product.name}</h4>
                  <p className="text-[10px] text-slate-400 truncate">{product.category}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs md:text-sm font-bold text-slate-800">{15 + i*5}</p>
                  <p className="text-[10px] text-emerald-500 font-bold">+{5 + i}%</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 md:mt-8 py-2.5 md:py-3 rounded-xl md:rounded-2xl bg-slate-50 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors">
            View All
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
