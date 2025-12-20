
import React, { useState } from 'react';
import { LayoutDashboard, ShoppingCart, Package, Flame, Users, Store, ReceiptText, Menu, X } from 'lucide-react';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onViewChange: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as View, icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'pos' as View, icon: ShoppingCart, label: 'Main POS' },
    { id: 'sales' as View, icon: ReceiptText, label: 'Sales History' },
    { id: 'inventory' as View, icon: Package, label: 'Inventory' },
    { id: 'membership' as View, icon: Users, label: 'Membership' },
    { id: 'franchise' as View, icon: Store, label: 'Franchise' },
  ];

  const handleNavClick = (view: View) => {
    onViewChange(view);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden h-16 bg-slate-800 flex items-center justify-between px-4 z-30 shadow-lg shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white">
            <Flame size={18} />
          </div>
          <span className="font-bold text-white text-sm">Siomai Express</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-white hover:bg-slate-700 rounded-lg transition-colors"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Desktop & Mobile Drawer */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-slate-800 flex flex-col shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white">
            <Flame size={24} />
          </div>
          <div>
            <h1 className="font-bold text-white text-lg leading-tight">Siomai</h1>
            <p className="text-orange-500 font-semibold text-xs tracking-wider uppercase">Express POS</p>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-8 md:mt-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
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

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="hidden md:flex h-16 bg-white border-b border-slate-200 items-center px-8 sticky top-0 z-10 justify-between shrink-0">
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

        <main className="flex-1 overflow-y-auto bg-[#F8F9FA]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
