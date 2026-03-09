import React from 'react';
import { LayoutGrid, BookOpen, GraduationCap, Users, Database, Cpu, Settings, Search, Sparkles } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const menuItems = [
  { icon: LayoutGrid, label: '产业分析', active: false, id: 'industry' },
  { icon: Users, label: '岗位分析', active: false, id: 'position' },
  { icon: BookOpen, label: '专业分析', active: false, id: 'major' },
  { icon: GraduationCap, label: '人培方案调研', active: true, id: 'research' },
  { icon: Database, label: '专业知识库', active: false, id: 'knowledge' },
  { icon: Cpu, label: '专业智能体', active: false, id: 'agent' },
];

interface SidebarProps {
  onTabChange?: (tabId: string) => void;
}

export default function Sidebar({ onTabChange }: SidebarProps) {
  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 h-screen flex flex-col text-slate-400">
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
          <GraduationCap size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-white">产业专业调研系统</span>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider">Industrial Research System</span>
        </div>
      </div>
      
      <div className="px-4 py-6">
        <div className="flex items-center gap-3 px-3 py-2 bg-white/5 rounded-xl border border-white/10 mb-6">
          <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold text-slate-300">
            长沙
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-200">长沙职业技术学院</span>
            <span className="text-[10px] text-slate-500">智能制造学院</span>
          </div>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => onTabChange?.(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group text-left",
                item.active 
                  ? "bg-blue-600 text-white font-medium shadow-lg shadow-blue-600/20" 
                  : "hover:bg-white/5 hover:text-slate-200"
              )}
            >
              <item.icon size={18} className={cn(item.active ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-4 mt-auto">
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500">
              <Sparkles size={16} />
            </div>
            <span className="text-xs font-bold text-slate-200">AI 助手已就绪</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            已接入 Gemini 2.0 引擎，支持人培方案深度比对与专家建议生成。
          </p>
        </div>
      </div>
    </div>
  );
}
