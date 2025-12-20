
import React from 'react';
import { LayoutDashboard, ShoppingCart, Package, Flame, Users, Store, ReceiptText } from 'lucide-react';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onViewChange: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard' as View, icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'pos' as View, icon: ShoppingCart, label: 'Main POS' },
    { id: 'sales' as View, icon: ReceiptText, label: 'Sales History' },
    { id: 'inventory' as View, icon: Package, label: 'Inventory' },
    { id: 'membership' as View, icon: Users, label: 'Membership' },
    { id: 'franchise' as View, icon: Store, label: 'Franchise' },
  ];

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden">
      {/* Sidebar - Updated to Dark Gray Background */}
      <aside className="w-64 bg-slate-800 flex flex-col shadow-2xl z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white">
            <Flame size={24} />
          </div>
          <div>
            <h1 className="font-bold text-white text-lg leading-tight">Siomai</h1>
            <p className="text-orange-500 font-semibold text-xs tracking-wider uppercase">Express POS</p>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeView === item.id
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-900/20'
                  : 'text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="bg-slate-900 rounded-2xl p-4 border border-slate-700">
            <p className="text-xs text-slate-500 font-medium mb-1 uppercase">Station ID</p>
            <p className="text-sm font-bold text-white">Counter #01</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-full flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 sticky top-0 z-10 justify-between">
          <h2 className="text-lg font-semibold text-slate-800 capitalize">
            {activeView.replace('-', ' ')}
          </h2>
          <div className="flex items-center gap-4">
             <div className="text-right">
                <p className="text-sm font-semibold text-slate-700">Juan Dela Cruz</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Shift Manager</p>
             </div>
             <img src="https://picsum.photos/seed/user/100/100" className="w-10 h-10 rounded-full border-2 border-orange-100 shadow-sm" alt="User" />
          </div>
        </header>
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
