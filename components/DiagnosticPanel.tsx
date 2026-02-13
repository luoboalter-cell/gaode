import React, { useState, useEffect } from 'react';
import { CampaignMetrics, CalculatedMetrics, DiagnosticResult } from '../types';
import { analyzeCampaignData } from '../services/geminiService';
import { Activity, Target, MapPin, Navigation, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { MetricCard } from './MetricCard';

const STATUS_MAP = {
  'Critical': '需立即优化',
  'Warning': '存在风险',
  'Good': '运行良好',
  'Excellent': '表现优异'
};

const IMPACT_MAP = {
  'High': '高',
  'Medium': '中',
  'Low': '低'
};

export const DiagnosticPanel: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Default Mock Data - AutoNavi Context
  const [metrics, setMetrics] = useState<CampaignMetrics>({
    spend: 5000,
    impressions: 120000,
    clicks: 3600,
    navStarts: 900,
    storeVisits: 650,
    revenue: 45000
  });

  const [context, setContext] = useState("推广一家位于市中心的连锁火锅店。使用“周边推荐”和“搜索推广”。目标是提升周末晚餐时段的到店客流。覆盖周边 5km 车主。");

  const [calculated, setCalculated] = useState<CalculatedMetrics>({
    ctr: 0, cpc: 0, navRate: 0, cpn: 0, visitRate: 0, cpsv: 0, roas: 0
  });

  useEffect(() => {
    // Auto-calculate LBS metrics
    const ctr = metrics.impressions > 0 ? (metrics.clicks / metrics.impressions) * 100 : 0;
    const cpc = metrics.clicks > 0 ? metrics.spend / metrics.clicks : 0;
    
    // Click to Navigation conversion
    const navRate = metrics.clicks > 0 ? (metrics.navStarts / metrics.clicks) * 100 : 0;
    const cpn = metrics.navStarts > 0 ? metrics.spend / metrics.navStarts : 0;

    // Navigation to Visit conversion (approximate)
    const visitRate = metrics.navStarts > 0 ? (metrics.storeVisits / metrics.navStarts) * 100 : 0;
    const cpsv = metrics.storeVisits > 0 ? metrics.spend / metrics.storeVisits : 0;

    const roas = metrics.spend > 0 ? metrics.revenue / metrics.spend : 0;

    setCalculated({ ctr, cpc, navRate, cpn, visitRate, cpsv, roas });
  }, [metrics]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMetrics(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const runDiagnosis = async () => {
    setLoading(true);
    setError(null);
    try {
      const diagnosis = await analyzeCampaignData(context, metrics, calculated);
      setResult(diagnosis);
    } catch (err: any) {
      setError(err.message || "运行诊断失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* Input Section */}
      <div className="lg:col-span-4 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-400" />
            LBS 投放数据
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">投放场景 / 资源位</label>
              <textarea 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none h-24"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="例如：高德小蓝条，目标是加油站引流，半径3公里..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">总花费 (¥)</label>
                <input 
                  type="number" 
                  name="spend"
                  value={metrics.spend}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">预估 GMV (¥)</label>
                <input 
                  type="number" 
                  name="revenue"
                  value={metrics.revenue}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">曝光量 (PV)</label>
                <input 
                  type="number" 
                  name="impressions"
                  value={metrics.impressions}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">点击量 (Clicks)</label>
                <input 
                  type="number" 
                  name="clicks"
                  value={metrics.clicks}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-blue-400 font-bold mb-1">导航次数</label>
                <input 
                  type="number" 
                  name="navStarts"
                  value={metrics.navStarts}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-blue-500/50 rounded-lg p-2 text-slate-200 outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-emerald-400 font-bold mb-1">到店人数</label>
                <input 
                  type="number" 
                  name="storeVisits"
                  value={metrics.storeVisits}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-emerald-500/50 rounded-lg p-2 text-slate-200 outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            
            <button 
              onClick={runDiagnosis}
              disabled={loading}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                loading 
                  ? 'bg-slate-700 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-900/20'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  正在分析...
                </span>
              ) : (
                "运行高德智投诊断"
              )}
            </button>
          </div>
        </div>

        {/* Live Preview of Calculated KPIs */}
        <div className="grid grid-cols-2 gap-3">
          <MetricCard label="导航转化率" value={`${calculated.navRate.toFixed(1)}%`} icon={<Navigation size={14} />} />
          <MetricCard label="单次导航成本" value={`¥${calculated.cpn.toFixed(1)}`} />
          <MetricCard label="到店率 (Visits)" value={`${calculated.visitRate.toFixed(1)}%`} active={calculated.visitRate > 70} />
          <MetricCard label="单次到店成本" value={`¥${calculated.cpsv.toFixed(1)}`} />
        </div>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-8 space-y-6 overflow-y-auto custom-scrollbar">
        {!result && !error && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 p-12 border border-slate-700/50 rounded-xl border-dashed">
            <MapPin className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg">准备分析您的高德投放计划。</p>
            <p className="text-sm">请输入曝光、点击、导航及到店数据。</p>
          </div>
        )}

        {error && (
           <div className="p-6 bg-red-900/20 border border-red-800 rounded-xl text-red-200 flex items-center gap-3">
             <AlertCircle className="w-6 h-6 text-red-500" />
             {error}
           </div>
        )}

        {result && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Score Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-8 relative overflow-hidden">
               <div className={`absolute top-0 right-0 p-4 opacity-10 ${
                 result.score > 70 ? 'text-emerald-500' : result.score > 40 ? 'text-yellow-500' : 'text-red-500'
               }`}>
                 <Activity size={200} />
               </div>
               
               <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                 <div>
                   <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-bold text-white">LBS 投放健康度</h2>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        result.status === 'Excellent' || result.status === 'Good' 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : result.status === 'Warning'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {STATUS_MAP[result.status] || result.status}
                      </span>
                   </div>
                   <p className="text-slate-400 max-w-xl text-lg leading-relaxed">
                     {result.summary}
                   </p>
                 </div>
                 
                 <div className="flex-shrink-0 text-center bg-slate-800/80 backdrop-blur rounded-2xl p-6 border border-slate-700 shadow-xl">
                    <span className="block text-sm text-slate-400 mb-1">高德智投分</span>
                    <span className={`text-6xl font-black ${
                      result.score > 70 ? 'text-emerald-400' : result.score > 40 ? 'text-amber-400' : 'text-red-400'
                    }`}>
                      {result.score}
                    </span>
                 </div>
               </div>
            </div>

            {/* Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3 text-blue-400">
                  <MapPin size={18} />
                  <h3 className="font-semibold">LBS 定位与圈选</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{result.analysis.lbs_targeting}</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3 text-purple-400">
                  <Target size={18} />
                  <h3 className="font-semibold">POI 关联性</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{result.analysis.poi_relevance}</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3 text-emerald-400">
                  <Navigation size={18} />
                  <h3 className="font-semibold">导航转化漏斗</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{result.analysis.conversion_funnel}</p>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <CheckCircle className="text-indigo-400" />
                优化建议
              </h3>
              <div className="space-y-4">
                {result.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-lg bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors">
                    <div className="flex-shrink-0 mt-1">
                      {rec.impact === 'High' ? (
                        <AlertTriangle className="text-red-400" size={24} />
                      ) : rec.impact === 'Medium' ? (
                        <AlertCircle className="text-amber-400" size={24} />
                      ) : (
                        <CheckCircle className="text-blue-400" size={24} />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-bold text-slate-200">{rec.title}</h4>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                          rec.impact === 'High' ? 'bg-red-900/50 text-red-300' :
                          rec.impact === 'Medium' ? 'bg-amber-900/50 text-amber-300' :
                          'bg-blue-900/50 text-blue-300'
                        }`}>
                          {IMPACT_MAP[rec.impact] || rec.impact} 优先级
                        </span>
                      </div>
                      <p className="text-sm text-slate-400">{rec.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};