import { GoogleGenAI } from "@google/genai";
import { ResearchAnalysis } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzePrograms(keyword: string, programs: any[], ourProgram?: any): Promise<ResearchAnalysis> {
  const model = "gemini-3-flash-preview";
  
  const ourSchoolContext = ourProgram ? `
    我校（长沙职业技术学院）当前方案：
    - 名称：${ourProgram.title}
    - 核心课程：${ourProgram.coreCourses?.join('、') || '未提供'}
    - 培养目标：${ourProgram.objectives || '侧重于区域工程机械产业的数控操作与维护人才。'}
  ` : `
    我校（长沙职业技术学院）当前机械制造及自动化专业人培方案概况：
    - 核心课程：机械制图、数控加工、PLC控制、CAD/CAM。
    - 培养目标：侧重于区域工程机械产业的数控操作与维护人才。
    - 培养规格：强调职业素养与基础技能，对数字化转型支撑尚在起步阶段。
  `;

  const prompt = `
    作为职业教育专家，请针对关键词 "${keyword}" 以及以下检索到的人才培养方案列表进行深度总结分析，并与我校方案进行对比。
    
    我校方案背景：
    ${ourSchoolContext}
    
    检索到的方案列表:
    ${programs.map(p => `- ${p.school} ${p.major} (${p.year}): ${p.description}`).join('\n')}
    
    请按以下JSON格式返回分析结果，确保包含深度对比：
    {
      "summary": "对这些人培方案的整体建设内容进行总结分析（约200字）",
      "modules": [
        { "title": "培养目标", "content": "总结这些方案的共同培养目标要求" },
        { "title": "核心课程", "content": "总结这些方案中出现频率最高的核心课程体系" },
        { "title": "实践环节", "content": "总结实训、实习等实践教学环节的要求" }
      ],
      "industrySupport": "分析这些人培方案是如何支撑当地及国家相关产业发展的",
      "positionSupport": "分析这些人培方案对应的主要岗位群及其技能要求支撑关系",
      "comparison": {
        "courseDifferences": [
          { "course": "课程名称", "difference": "与我校课程设置的差异点", "ideologyPoint": "该课程与思政的结合点（如大国工匠精神、科技报国等）" }
        ],
        "objectiveSpecsDiff": "详细对比我校与检索方案在培养目标（定位）与培养规格（具体要求）上的核心区别",
        "expertInsights": [
          { "point": "专业建设老师关注点", "analysis": "针对该关注点的深度分析与改进建议" }
        ]
      }
    }
  `;

  const response = await genAI.models.generateContent({
    model,
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
    }
  });

  return JSON.parse(response.text || "{}");
}
