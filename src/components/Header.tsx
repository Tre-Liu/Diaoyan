import React from 'react';
import { User, Bell, HelpCircle, LogOut } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-bold text-slate-900">机械制造及自动化</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex -space-x-2">
          {[1, 2].map((i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
              <User size={16} className="text-slate-400" />
            </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
            +1
          </div>
        </div>
        <div className="h-4 w-[1px] bg-slate-200 mx-2" />
        <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell size={20} />
        </button>
        <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <HelpCircle size={20} />
        </button>
      </div>
    </header>
  );
}
