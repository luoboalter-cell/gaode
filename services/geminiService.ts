import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CampaignMetrics, CalculatedMetrics, DiagnosticResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = 'gemini-3-flash-preview';

export const analyzeCampaignData = async (
  context: string,
  metrics: CampaignMetrics,
  calculated: CalculatedMetrics
): Promise<DiagnosticResult> => {
  
  const systemInstruction = `你是一位精通高德地图广告平台 (AutoNavi Ads) 的 LBS 营销专家。
  你需要分析广告投放数据，重点关注“位置服务”相关的转化漏斗。
  
  高德广告的核心逻辑是：用户搜索/浏览 -> 点击气泡/列表 -> 发起导航 -> 实际到店。
  
  分析维度：
  1. 流量获取：CTR (点击率) 是否反映了 POI (兴趣点) 的吸引力。
  2. 意图转化：导航率 (Nav Rate) 反映了用户的出行意愿。
  3. 最终效果：到店成本 (CPSV) 和 ROI。
  
  请使用中文提供专业的诊断和针对高德资源位（如小蓝条、搜索推荐、开屏、目的地推荐）的优化建议。`;

  const prompt = `
    投放背景/资源位: ${context}
    
    核心指标 (Hard Metrics):
    - 花费 (Spend): ¥${metrics.spend}
    - 曝光量 (Impressions): ${metrics.impressions}
    - 点击量 (Clicks): ${metrics.clicks}
    - 导航次数 (Navigation Starts): ${metrics.navStarts}
    - 到店人数 (Store Visits): ${metrics.storeVisits}
    - 预估收入 (GMV): ¥${metrics.revenue}
    
    计算指标 (LBS KPIs):
    - 点击率 (CTR): ${calculated.ctr.toFixed(2)}%
    - 点击成本 (CPC): ¥${calculated.cpc.toFixed(2)}
    - 点击转导航率 (Nav Rate): ${calculated.navRate.toFixed(2)}%
    - 单次导航成本 (CPN): ¥${calculated.cpn.toFixed(2)}
    - 导航转到店率 (Visit Rate): ${calculated.visitRate.toFixed(2)}%
    - 单次到店成本 (CPSV): ¥${calculated.cpsv.toFixed(2)}
    - ROAS: ${calculated.roas.toFixed(2)}
    
    请诊断该 LBS 广告计划的健康状况，重点分析从点击到导航，再到到店的流失情况。
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      score: { type: Type.NUMBER, description: "Health score 0-100" },
      status: { type: Type.STRING, enum: ['Critical', 'Warning', 'Good', 'Excellent'] },
      summary: { type: Type.STRING, description: "Executive summary emphasizing LBS performance." },
      analysis: {
        type: Type.OBJECT,
        properties: {
          lbs_targeting: { type: Type.STRING, description: "Analysis of location targeting (radius, POI category)." },
          poi_relevance: { type: Type.STRING, description: "Analysis of creative/offer relevance to the location context." },
          conversion_funnel: { type: Type.STRING, description: "Analysis of the Click -> Nav -> Visit funnel." }
        },
        required: ["lbs_targeting", "poi_relevance", "conversion_funnel"]
      },
      recommendations: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            impact: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] }
          },
          required: ["title", "description", "impact"]
        }
      }
    },
    required: ["score", "status", "summary", "analysis", "recommendations"]
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as DiagnosticResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

export const streamChatResponse = async function* (history: { role: string; content: string }[], message: string) {
  const chat = ai.chats.create({
    model: modelName,
    history: history.map(h => ({
      role: h.role,
      parts: [{ text: h.content }]
    })),
    config: {
      systemInstruction: "你是高德智投助手，专注于解答关于高德地图广告、LBS 营销、旺铺推广和出行场景营销的问题。请用中文回答。"
    }
  });

  const result = await chat.sendMessageStream({ message });
  
  for await (const chunk of result) {
    yield chunk.text || "";
  }
};