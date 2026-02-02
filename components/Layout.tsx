
import React from 'react';
import { View } from '../types';
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  Users, 
  ShieldAlert, 
  Settings,
  Flame,
  FileText
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onViewChange: (view: View) => void;
  streak: number;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange, streak }) => {
  const navItems: { view: View; icon: React.ReactNode; label: string }[] = [
    { view: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { view: 'calendar', icon: <Calendar size={20} />, label: 'Calendar' },
    { view: 'resources', icon: <BookOpen size={20} />, label: 'Resources' },
    { view: 'community', icon: <Users size={20} />, label: 'Community' },
    { view: 'specs', icon: <FileText size={20} />, label: 'Project Specs' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 sticky top-0 h-screen p-4">
        <div className="flex items-center gap-2 px-2 mb-8">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">R</div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">ResiliencePath</h1>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeView === item.view 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <button 
            onClick={() => onViewChange('emergency')}
            className="w-full flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white py-3 rounded-xl font-bold transition-all shadow-md shadow-rose-200"
          >
            <ShieldAlert size={20} />
            EMERGENCY HUB
          </button>
          
          <div className="mt-4 p-3 bg-slate-50 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-orange-500" />
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Current Streak</span>
            </div>
            <span className="text-lg font-bold text-slate-800">{streak} Days</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-8">
        {/* Top Header - Mobile Only */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b sticky top-0 z-50">
           <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">R</div>
            <span className="font-bold">ResiliencePath</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-700 rounded-full border border-orange-100 font-bold text-sm">
            <Flame size={14} />
            {streak}
          </div>
        </header>

        <div className="max-w-5xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Bottom Nav - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-2 z-50">
        {navItems.slice(0, 4).map((item) => (
          <button
            key={item.view}
            onClick={() => onViewChange(item.view)}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeView === item.view ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            {item.icon}
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </button>
        ))}
        <button
          onClick={() => onViewChange('emergency')}
          className="flex flex-col items-center p-2 text-rose-600"
        >
          <ShieldAlert size={20} />
          <span className="text-[10px] mt-1 font-medium">Urgent</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
