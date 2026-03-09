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
      "structuredComparison": [
        {
          "title": "专业基本信息",
          "fields": [
            { "label": "专业名称", "ourValue": "...", "targetValue": "..." },
            { "label": "专业代码", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "招生面向",
          "fields": [
            { "label": "最低学历", "ourValue": "...", "targetValue": "..." },
            { "label": "最高学历", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "修业年限",
          "fields": [
            { "label": "基本年限", "ourValue": "...", "targetValue": "..." },
            { "label": "最短年限", "ourValue": "...", "targetValue": "..." },
            { "label": "最长年限", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "入学学历要求",
          "fields": [
            { "label": "入学学历要求", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "职业面向概览",
          "fields": [
            { "label": "专业名称", "ourValue": "...", "targetValue": "..." },
            { "label": "所属专业大类（代码）", "ourValue": "...", "targetValue": "..." },
            { "label": "所属专业类（代码）", "ourValue": "...", "targetValue": "..." },
            { "label": "对应行业（代码）", "ourValue": "...", "targetValue": "..." },
            { "label": "主要职业类别（代码）", "ourValue": "...", "targetValue": "..." },
            { "label": "主要岗位群或技术领域举例", "ourValue": "...", "targetValue": "..." },
            { "label": "职业技能等级证书或资格证书举例", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "岗位典型工作任务",
          "fields": [
            { "label": "岗位名称", "ourValue": "...", "targetValue": "..." },
            { "label": "典型工作任务", "ourValue": "...", "targetValue": "..." },
            { "label": "职业能力要求", "ourValue": "...", "targetValue": "..." },
            { "label": "对应课程", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "主要证书",
          "fields": [
            { "label": "证书名称", "ourValue": "...", "targetValue": "..." },
            { "label": "证书性质", "ourValue": "...", "targetValue": "..." },
            { "label": "证书等级", "ourValue": "...", "targetValue": "..." },
            { "label": "发证部门", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "培养目标",
          "fields": [
            { "label": "知识目标", "ourValue": "...", "targetValue": "..." },
            { "label": "能力目标", "ourValue": "...", "targetValue": "..." },
            { "label": "素养目标", "ourValue": "...", "targetValue": "..." }
          ]
        },
        {
          "title": "培养规格",
          "fields": [
            { "label": "培养规格", "ourValue": "...", "targetValue": "..." }
          ]
        }
      ],
      "expertInsights": [
        { "point": "专业建设改进建议", "analysis": "针对对比结果的深度改进建议" }
      ]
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
