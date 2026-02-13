export enum AppView {
  DASHBOARD = 'DASHBOARD',
  DIAGNOSTICS = 'DIAGNOSTICS',
  CHAT = 'CHAT'
}

export interface CampaignMetrics {
  spend: number;
  impressions: number;
  clicks: number;
  navStarts: number; // 导航次数 (Specific to Maps)
  storeVisits: number; // 到店人数 (Specific to Maps)
  revenue: number; // 预估 GMV 或 实际收入
}

export interface CalculatedMetrics {
  ctr: number; // 点击率 (%)
  cpc: number; // 点击成本 ($)
  navRate: number; // 导航率 (Clicks to Navigations %)
  cpn: number; // 单次导航成本 (Cost Per Navigation)
  visitRate: number; // 到店率 (Navigations to Visits %)
  cpsv: number; // 单次到店成本 (Cost Per Store Visit)
  roas: number; // 投入产出比
}

export interface DiagnosticResult {
  score: number;
  status: 'Critical' | 'Warning' | 'Good' | 'Excellent';
  summary: string;
  analysis: {
    lbs_targeting: string; // LBS 定位分析
    poi_relevance: string; // POI 关联性/创意分析
    conversion_funnel: string; // 转化漏斗 (展现->点击->导航->到店)
  };
  recommendations: Array<{
    title: string;
    description: string;
    impact: 'High' | 'Medium' | 'Low';
  }>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}