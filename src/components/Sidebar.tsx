import React from 'react';
import { LayoutGrid, BookOpen, GraduationCap, Users, Database, Cpu, Settings, Search } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const menuItems = [
  { icon: LayoutGrid, label: '我的专业', active: false },
  { icon: BookOpen, label: '机械制造及自动化', active: false },
  { icon: Settings, label: '其他专业', active: false },
  { icon: Cpu, label: '工业互联网应用', active: false },
  { icon: Cpu, label: '工业机器人技术', active: false },
  { icon: Cpu, label: '数字化设计与制造技术', active: false },
  { icon: Cpu, label: '智能控制技术', active: false },
  { icon: Cpu, label: '机电一体化技术', active: false },
];

interface SidebarProps {
  onTabChange?: (tabId: string) => void;
}

export default function Sidebar({ onTabChange }: SidebarProps) {
  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
          <GraduationCap size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-slate-800">长沙职业技术学院</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">Vocational & Technical College</span>
        </div>
      </div>
      
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
              item.active 
                ? "bg-slate-100 text-slate-900 font-medium" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto space-y-3">
        <div 
          onClick={() => onTabChange?.('research')}
          className="bg-indigo-50 rounded-xl p-4 border border-indigo-100 cursor-pointer hover:bg-indigo-100 transition-colors"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-500 rounded-lg text-white">
              <BookOpen size={16} />
            </div>
            <span className="text-sm font-bold text-indigo-900">人才培养方案调研</span>
          </div>
          <p className="text-xs text-indigo-700 leading-relaxed">检索全国优秀人培，AI 深度比对分析</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500 rounded-lg text-white">
              <Search size={16} />
            </div>
            <span className="text-sm font-bold text-blue-900">专业调研系统</span>
          </div>
          <p className="text-xs text-blue-700 leading-relaxed">洞察产业数据，赋能专业群建设</p>
        </div>
      </div>
    </div>
  );
}
