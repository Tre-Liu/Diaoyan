import { GoogleGenAI } from "@google/genai";
import { ResearchAnalysis } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzePrograms(keyword: string, programs: any[], ourProgram?: any): Promise<ResearchAnalysis> {
  const model = "gemini-3-flash-preview";
  
  const targetProgram = programs[0]; // Focusing on the first selected program for deep comparison

  const ourSchoolContext = ourProgram ? `
    我校（长沙职业技术学院）方案数据：
    ${JSON.stringify(ourProgram, null, 2)}
  ` : `
    我校（长沙职业技术学院）当前机械制造及自动化专业人培方案概况：
    - 核心课程：机械制图、数控加工、PLC控制、CAD/CAM。
    - 培养目标：侧重于区域工程机械产业的数控操作与维护人才。
    - 培养规格：强调职业素养与基础技能，对数字化转型支撑尚在起步阶段。
  `;

  const targetProgramContext = `
    对比方案数据（${targetProgram.school}）：
    ${JSON.stringify(targetProgram, null, 2)}
  `;

  const prompt = `
    作为职业教育专家，请针对关键词 "${keyword}"，对我校方案与对比方案进行深度比对分析。
    
    ${ourSchoolContext}
    
    ${targetProgramContext}
    
    请按以下JSON格式返回分析结果。
    
    关键要求：
    1. 在 structuredComparison 的每个 field 中，必须包含 "status" 字段。
    2. "status" 取值逻辑：
       - "better": 我校方案在该维度更具优势、更先进或更符合产业趋势。
       - "worse": 我校方案在该维度存在不足、滞后或需要改进。
       - "equal": 两校方案在该维度基本持平。
    3. 请务必根据提供的 JSON 数据进行真实比对，不要编造。如果某项数据缺失，请在 value 中注明“未提及”。
    4. expertInsights 需针对比对出的不足点提出具体的、可操作的改进建议。

    返回格式：
    {
      "summary": "对两校方案的整体差异进行总结分析（约200字）",
      "structuredComparison": [
        {
          "title": "专业基本信息",
          "fields": [
            { "label": "专业名称", "ourValue": "...", "targetValue": "...", "status": "..." },
            { "label": "专业代码", "ourValue": "...", "targetValue": "...", "status": "..." }
          ]
        },
        {
          "title": "招生与修业",
          "fields": [
            { "label": "招生对象", "ourValue": "...", "targetValue": "...", "status": "..." },
            { "label": "基本学制", "ourValue": "...", "targetValue": "...", "status": "..." }
          ]
        },
        {
          "title": "职业面向",
          "fields": [
            { "label": "主要岗位群", "ourValue": "...", "targetValue": "...", "status": "..." },
            { "label": "典型工作任务", "ourValue": "...", "targetValue": "...", "status": "..." }
          ]
        },
        {
          "title": "培养目标",
          "fields": [
            { "label": "知识目标", "ourValue": "...", "targetValue": "...", "status": "..." },
            { "label": "能力目标", "ourValue": "...", "targetValue": "...", "status": "..." },
            { "label": "素养目标", "ourValue": "...", "targetValue": "...", "status": "..." }
          ]
        },
        {
          "title": "课程体系",
          "fields": [
            { "label": "公共基础课", "ourValue": "...", "targetValue": "...", "status": "..." },
            { "label": "专业核心课", "ourValue": "...", "targetValue": "...", "status": "..." },
            { "label": "专业拓展课", "ourValue": "...", "targetValue": "...", "status": "..." }
          ]
        }
      ],
      "expertInsights": [
        { "point": "建议点名称", "analysis": "详细的分析与改进路径" }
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
