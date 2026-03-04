import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ProgramResearch from './components/ProgramResearch';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TABS = [
  { id: 'program', label: '人才培养方案' },
  { id: 'research', label: '人才培养方案调研' },
  { id: 'position', label: '专业岗位' },
  { id: 'course', label: '专业课程' },
  { id: 'map', label: '专业图谱' },
  { id: 'knowledge', label: '专业知识库' },
  { id: 'agent', label: '专业智能体' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('research');

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto">
          {/* Content Area */}
          <div className="p-8 max-w-[1600px] mx-auto">
            {activeTab === 'research' ? (
              <ProgramResearch />
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <div className="w-16 h-16 bg-white rounded-2xl border border-slate-200 flex items-center justify-center mb-4 shadow-sm">
                  {/* Placeholder icon */}
                  <div className="w-8 h-8 bg-slate-100 rounded" />
                </div>
                <h3 className="text-lg font-bold">功能开发中</h3>
                <p className="text-sm">当前正在演示「人才培养方案调研」功能</p>
                <button 
                  onClick={() => setActiveTab('research')}
                  className="mt-6 text-blue-600 font-medium hover:underline"
                >
                  返回调研系统
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
