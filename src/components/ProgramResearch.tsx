import React, { useState } from 'react';
import { Search, FileText, BarChart3, Target, Briefcase, Loader2, Sparkles, ChevronRight, X, GraduationCap, BookOpen, Clock, Cpu, Zap, ShieldCheck, Lightbulb, ArrowRightLeft, Users, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzePrograms } from '../services/gemini';
import { Program, ResearchAnalysis } from '../types';
import ReactMarkdown from 'react-markdown';

const MOCK_PROGRAMS: Program[] = [
  { 
    id: '1', 
    title: '2024级机械制造及自动化专业人才培养方案', 
    school: '深圳职业技术大学', 
    affiliatedSchool: '机电工程学院',
    year: '2024', 
    major: '机械制造及自动化', 
    tags: ['双高计划', '国家示范'],
    description: '本方案紧扣智能制造产业升级需求，重点培养具备数字化设计、精密加工及工业机器人应用能力的高素质技术技能人才。',
    objectives: '面向通用设备制造业、专用设备制造业，培养从事机械加工工艺编制、数控编程、数字化设计、智能生产线运维等工作的高层次人才。',
    coreCourses: ['数字化设计与制造', '精密加工技术', '工业机器人集成应用', '智能制造单元控制'],
    practicalLinks: '包含基础实训、专业实训、企业顶岗实习及毕业设计，总学时占比不低于50%。',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  { 
    id: '2', 
    title: '机械制造及自动化专业人才培养方案（2023版）', 
    school: '无锡职业技术学院', 
    affiliatedSchool: '机械工程学院',
    year: '2023', 
    major: '机械制造及自动化', 
    tags: ['智能制造', '产教融合'],
    description: '通过与行业领先企业深度合作，构建“岗课赛证”融通的课程体系，强化学生工程实践能力。',
    objectives: '培养具有良好职业素养，掌握机械制图、数控加工、自动化控制等核心技能的复合型技术人才。',
    coreCourses: ['数控加工工艺与编程', 'PLC控制技术', '机械设计基础', '传感器与检测技术'],
    practicalLinks: '校内生产性实训基地实训 12 周，校外企业实习 6 个月。',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  { 
    id: '3', 
    title: '2024级数控技术专业人才培养方案', 
    school: '长沙职业技术学院', 
    affiliatedSchool: '智能制造学院',
    year: '2024', 
    major: '数控技术', 
    tags: ['校级精品'],
    description: '针对区域经济发展需求，侧重于数控机床操作、维护及多轴加工技术的应用。',
    objectives: '培养从事数控加工工艺实施、数控机床操作、数控设备维护及生产管理的高素质人才。',
    coreCourses: ['多轴加工技术', '数控机床故障诊断', 'CAD/CAM应用', '金属切削原理'],
    practicalLinks: '实施“学徒制”培养模式，校企双导师指导，强化岗位实操。',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
  { 
    id: '4', 
    title: '机械设计与制造人才培养方案', 
    school: '南京工业职业技术大学', 
    affiliatedSchool: '机械工程学院',
    year: '2024', 
    major: '机械设计与制造', 
    tags: ['本科层次'],
    description: '作为职业本科试点，本方案强调理论基础与工程实践的深度融合，培养卓越工程师。',
    objectives: '培养具备机械产品设计、制造工艺规划、生产系统集成及技术管理能力的本科层次技术人才。',
    coreCourses: ['机械原理', '材料力学', '先进制造技术', '工程热力学'],
    practicalLinks: '包含一整年的工程实践项目，涵盖产品从设计到制造的全生命周期。',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  },
];

const OUR_SCHOOL_PROGRAMS: Program[] = [
  {
    id: 'our-1',
    title: '长沙职业技术学院机械制造及自动化专业人才培养方案 (2023版)',
    school: '长沙职业技术学院',
    affiliatedSchool: '智能制造学院',
    year: '2023',
    major: '机械制造及自动化',
    tags: ['校级重点'],
    coreCourses: ['机械制图', '数控加工', 'PLC控制', 'CAD/CAM']
  },
  {
    id: 'our-2',
    title: '长沙职业技术学院工业机器人技术专业人才培养方案 (2024版)',
    school: '长沙职业技术学院',
    affiliatedSchool: '智能制造学院',
    year: '2024',
    major: '工业机器人技术',
    tags: ['新专业'],
    coreCourses: ['机器人编程', '自动控制原理', '机器视觉', '系统集成']
  }
];

function ProgramSelectionModal({ 
  onSelect, 
  onClose 
}: { 
  onSelect: (program: Program) => void; 
  onClose: () => void 
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">选择我校方案</h3>
            <p className="text-slate-500 text-sm mt-1">请选择一个我校已有人培方案进行 AI 深度比对</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
            <X size={24} />
          </button>
        </div>
        <div className="p-8 space-y-4 max-h-[60vh] overflow-y-auto">
          {OUR_SCHOOL_PROGRAMS.map(program => (
            <div 
              key={program.id}
              onClick={() => onSelect(program)}
              className="p-5 border border-slate-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50/30 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{program.title}</h4>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                    <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600">{program.year}版</span>
                    <span>{program.affiliatedSchool}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <ChevronRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProgramDetailView({ 
  program, 
  onBack, 
  onCompare, 
  isComparing, 
  analysis 
}: { 
  program: Program; 
  onBack: () => void;
  onCompare: () => void;
  isComparing: boolean;
  analysis: ResearchAnalysis | null;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      {/* Detail Header */}
      <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex justify-between items-start">
        <div className="space-y-4">
          <button 
            onClick={onBack}
            className="text-slate-400 hover:text-slate-600 flex items-center gap-1 text-sm transition-colors"
          >
            <ChevronRight size={16} className="rotate-180" />
            返回列表
          </button>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                {program.year}版
              </span>
              <span className="text-slate-500 font-medium">{program.school} · {program.affiliatedSchool}</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900">{program.title}</h2>
            <div className="flex flex-wrap gap-2">
              {program.tags.map(tag => (
                <span key={tag} className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-lg border border-blue-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <a
            href={program.pdfUrl}
            download
            className="px-6 py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center gap-3 shadow-sm active:scale-95"
          >
            <Download size={20} />
            下载源文件
          </a>
          <button
            onClick={onCompare}
            disabled={isComparing}
            className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center gap-3 shadow-xl shadow-slate-200 active:scale-95 disabled:opacity-50"
          >
            {isComparing ? <Loader2 className="animate-spin" size={20} /> : <ArrowRightLeft size={20} />}
            {isComparing ? 'AI 比对中...' : '与我校方案比对'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Structured Preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <FileText size={18} className="text-blue-500" />
              人培方案结构化预览
            </h3>
          </div>
          <div className="bg-white rounded-[32px] border border-slate-200 overflow-hidden h-[800px] shadow-sm overflow-y-auto custom-scrollbar-light p-8 space-y-10">
            {/* Overview Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 text-slate-900">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <BookOpen size={20} />
                </div>
                <h4 className="text-xl font-bold">方案概况</h4>
              </div>
              <div className="pl-13">
                <p className="text-slate-600 leading-relaxed text-base">
                  {program.description || '暂无详细描述'}
                </p>
              </div>
            </section>

            {/* Objectives Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 text-slate-900">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Target size={20} />
                </div>
                <h4 className="text-xl font-bold">培养目标</h4>
              </div>
              <div className="pl-13">
                <div className="p-6 bg-emerald-50/30 border border-emerald-100 rounded-2xl text-slate-700 leading-relaxed italic">
                  “ {program.objectives || '暂无培养目标信息'} ”
                </div>
              </div>
            </section>

            {/* Core Courses Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 text-slate-900">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <Cpu size={20} />
                </div>
                <h4 className="text-xl font-bold">核心课程体系</h4>
              </div>
              <div className="pl-13">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {program.coreCourses?.map((course, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-xl group hover:bg-white hover:border-blue-200 hover:shadow-md transition-all">
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-400 group-hover:text-blue-500 group-hover:border-blue-200 transition-colors">
                        0{idx + 1}
                      </div>
                      <span className="font-bold text-slate-700 group-hover:text-slate-900">{course}</span>
                    </div>
                  )) || <p className="text-slate-400">暂无课程信息</p>}
                </div>
              </div>
            </section>

            {/* Practical Links Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 text-slate-900">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                  <Briefcase size={20} />
                </div>
                <h4 className="text-xl font-bold">实践环节</h4>
              </div>
              <div className="pl-13">
                <div className="relative border-l-2 border-slate-100 pl-8 py-2 space-y-6">
                  <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-white border-2 border-orange-500" />
                  <p className="text-slate-600 leading-relaxed">
                    {program.practicalLinks || '暂无实践环节描述'}
                  </p>
                  <div className="absolute bottom-0 left-[-9px] w-4 h-4 rounded-full bg-white border-2 border-slate-200" />
                </div>
              </div>
            </section>

            {/* Download Prompt */}
            <div className="pt-10 border-t border-slate-100 text-center">
              <p className="text-slate-400 text-sm mb-4">如需查看完整原始文档排版，请点击右上方下载按钮</p>
              <a
                href={program.pdfUrl}
                download
                className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
              >
                <Download size={16} />
                获取 PDF 原始文件
              </a>
            </div>
          </div>
        </div>

        {/* Right: Comparison Results */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <ArrowRightLeft size={18} className="text-indigo-500" />
              AI 比对分析结果
            </h3>
          </div>
          <AnimatePresence mode="wait">
            {isComparing ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white p-12 rounded-[32px] border border-slate-200 flex flex-col items-center justify-center text-center space-y-4 h-[800px]"
              >
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">AI 正在进行深度比对</h3>
                  <p className="text-slate-500 text-sm mt-1">正在分析课程差异、思政结合点及专家建议...</p>
                </div>
              </motion.div>
            ) : analysis?.structuredComparison ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative p-8 rounded-[32px] bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl h-[800px] overflow-y-auto custom-scrollbar"
              >
                {/* AI Background Glow */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 blur-[100px] -ml-48 -mb-48" />

                <div className="relative z-10 space-y-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-500 rounded-xl shadow-lg shadow-blue-500/20">
                        <ArrowRightLeft size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">AI 深度比对分析</h3>
                        <p className="text-slate-400 text-xs">长沙职业技术学院 vs {program.school}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">AI Engine Active</span>
                    </div>
                  </div>

                  {/* Summary Section */}
                  <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <h4 className="text-xs font-bold text-blue-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                      <Sparkles size={14} />
                      比对综述
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {analysis.summary}
                    </p>
                  </div>

                  {/* Structured Comparison Sections */}
                  <div className="space-y-12">
                    {analysis.structuredComparison.map((section, sIdx) => (
                      <div key={sIdx} className="space-y-4">
                        <h4 className="text-sm font-bold text-indigo-400 flex items-center gap-2 uppercase tracking-wider">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          {section.title}
                        </h4>
                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                          <table className="w-full text-left text-[11px]">
                            <thead>
                              <tr className="border-b border-white/10 bg-white/10">
                                <th className="p-3 text-slate-400 font-bold w-[20%]">比对维度</th>
                                <th className="p-3 text-blue-400 font-bold w-[40%] border-l border-white/5">我校方案</th>
                                <th className="p-3 text-indigo-400 font-bold w-[40%] border-l border-white/5">对比方案</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                              {section.fields.map((field, fIdx) => (
                                <tr key={fIdx} className="hover:bg-white/5 transition-colors">
                                  <td className="p-3 text-slate-300 font-medium bg-white/[0.02]">{field.label}</td>
                                  <td className="p-3 text-slate-400 leading-relaxed border-l border-white/5">{field.ourValue}</td>
                                  <td className="p-3 text-slate-400 leading-relaxed border-l border-white/5">{field.targetValue}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Expert Insights */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2 uppercase tracking-wider">
                      <Lightbulb size={16} />
                      专家改进建议
                    </h4>
                    <div className="space-y-3">
                      {analysis.expertInsights.map((insight, idx) => (
                        <div key={idx} className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
                          <div className="text-amber-400 text-xs font-bold mb-1 flex items-center gap-2">
                            <Zap size={12} />
                            {insight.point}
                          </div>
                          <div className="text-slate-300 text-xs leading-relaxed">{insight.analysis}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-50/50 border border-dashed border-slate-200 rounded-[32px] p-20 text-center flex flex-col items-center justify-center h-[800px]">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm">
                  <ArrowRightLeft size={40} className="text-slate-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-400">点击上方按钮开始 AI 比对</h3>
                <p className="text-slate-400 text-base mt-3">系统将深度分析我校方案与该方案的差异，并提供专家建议</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProgramResearch() {
  const [keyword, setKeyword] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const [showSelectionModal, setShowSelectionModal] = useState(false);
  const [analysis, setAnalysis] = useState<ResearchAnalysis | null>(null);
  const [searchResults, setSearchResults] = useState<Program[]>([]);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [view, setView] = useState<'list' | 'detail'>('list');

  const handleSearch = async () => {
    if (!keyword.trim()) return;
    
    setIsSearching(true);
    setAnalysis(null);
    setView('list');
    
    // Simulate search delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const results = MOCK_PROGRAMS.filter(p => 
      p.title.includes(keyword) || p.school.includes(keyword) || p.major.includes(keyword)
    );
    setSearchResults(results);
    setIsSearching(false);
  };

  const handleCompare = async (targetProgram: Program, ourProgram: Program) => {
    setIsComparing(true);
    setShowSelectionModal(false);
    try {
      const result = await analyzePrograms(keyword, [targetProgram], ourProgram);
      setAnalysis(result);
    } catch (error) {
      console.error('Comparison failed:', error);
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <div className="space-y-8">
      <AnimatePresence mode="wait">
        {view === 'list' ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Search Section */}
            <div className="bg-white p-12 rounded-[32px] border border-slate-200 shadow-sm">
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <h2 className="text-4xl font-bold text-slate-900 tracking-tight">人才培养方案调研</h2>
                <p className="text-slate-500 text-lg">检索全国优秀职业院校人培方案，AI 自动总结分析建设要求与岗位支撑关系</p>
                
                <div className="relative mt-10 max-w-2xl mx-auto">
                  <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all shadow-inner">
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                      placeholder="输入 专业关键词 如：机械制造 工业机器人"
                      className="flex-1 px-6 py-3 bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
                    />
                    <button
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95"
                    >
                      {isSearching ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                      {isSearching ? '搜索中...' : '开始调研'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Results List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                    <FileText size={18} />
                  </div>
                  检索结果 ({searchResults.length})
                </h3>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {isSearching ? (
                  <div className="py-24 text-center bg-white rounded-[32px] border border-slate-200">
                    <Loader2 className="animate-spin mx-auto text-blue-600 mb-4" size={40} />
                    <p className="text-slate-500">正在为您检索全国优秀人培方案...</p>
                  </div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((program) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={program.id}
                      onClick={() => {
                        setSelectedProgram(program);
                        setView('detail');
                        setAnalysis(null);
                      }}
                      className="group p-6 bg-white border border-slate-200 rounded-[24px] hover:border-blue-500 hover:shadow-xl transition-all cursor-pointer flex items-center justify-between"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <BookOpen size={24} />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {program.title}
                          </h4>
                          <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                            <span className="flex items-center gap-1">
                              <GraduationCap size={14} />
                              {program.school}
                            </span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full" />
                            <span className="flex items-center gap-1">
                              <Users size={14} />
                              {program.affiliatedSchool}
                            </span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full" />
                            <span>{program.year}版</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex gap-1">
                          {program.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-[10px] font-bold text-slate-400 border border-slate-100 px-2 py-1 rounded-lg">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-300 group-hover:border-blue-500 group-hover:text-blue-500 transition-all">
                          <ChevronRight size={20} />
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-32 text-center bg-slate-50/50 rounded-[32px] border border-dashed border-slate-200">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                      <Search size={32} className="text-slate-200" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-400">暂无检索结果</h3>
                    <p className="text-slate-400 text-sm mt-2">在上方输入专业关键词开始探索</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          selectedProgram && (
            <ProgramDetailView
              key="detail"
              program={selectedProgram}
              onBack={() => setView('list')}
              onCompare={() => setShowSelectionModal(true)}
              isComparing={isComparing}
              analysis={analysis}
            />
          )
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSelectionModal && selectedProgram && (
          <ProgramSelectionModal
            onClose={() => setShowSelectionModal(false)}
            onSelect={(ourProgram) => handleCompare(selectedProgram, ourProgram)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
