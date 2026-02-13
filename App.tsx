import React, { useState } from 'react';
import { AppView } from './types';
import { DiagnosticPanel } from './components/DiagnosticPanel';
import { ChatAssistant } from './components/ChatAssistant';
import { MetricCard } from './components/MetricCard';
import { PerformanceChart } from './components/PerformanceChart';
import { LayoutDashboard, Stethoscope, MessageSquare, MapPin, Navigation, TrendingUp, Compass } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);

  // Mock Overview Data for Dashboard (AutoNavi style)
  const dashboardStats = [
    { label: "本周总花费", value: "¥4,250", subValue: "最近7天", trend: 'up' as const, trendValue: "12%", icon: <TrendingUp size={18} /> },
    { label: "导航/到店数", value: "342", subValue: "最近7天", trend: 'up' as const, trendValue: "8%", icon: <Navigation size={18} /> },
    { label: "单次导航成本", value: "¥12.5", subValue: "最近7天", trend: 'down' as const, trendValue: "5%", icon: <Compass size={18} /> },
    { label: "ROI (到店)", value: "4.2x", subValue: "最近7天", trend: 'neutral' as const, trendValue: "0%", icon: <MapPin size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-20 lg:w-64 bg-slate-950 border-r border-slate-800 flex flex-col flex-shrink-0">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-0 lg:mr-3 shadow-lg shadow-blue-500/30">
            <MapPin size={20} className="text-white" />
          </div>
          <span className="hidden lg:block font-bold text-lg tracking-tight">高德智投 (AdPulse)</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="LBS 概览" 
            active={view === AppView.DASHBOARD} 
            onClick={() => setView(AppView.DASHBOARD)} 
          />
          <NavItem 
            icon={<Stethoscope size={20} />} 
            label="投放诊断" 
            active={view === AppView.DIAGNOSTICS} 
            onClick={() => setView(AppView.DIAGNOSTICS)} 
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="高德助手" 
            active={view === AppView.CHAT} 
            onClick={() => setView(AppView.CHAT)} 
          />
        </nav>

        <div className="p-4 border-t border-slate-800 hidden lg:block">
          <div className="bg-slate-900 rounded-lg p-3 border border-slate-800">
            <p className="text-xs text-slate-500 mb-2">推广余额</p>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mb-2">
              <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
            </div>
            <p className="text-xs font-medium text-slate-300">标准版账户</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-slate-900/50 backdrop-blur border-b border-slate-800 flex items-center justify-between px-8 flex-shrink-0 z-10">
          <h1 className="text-xl font-bold text-white">
            {view === AppView.DASHBOARD && "LBS 推广概览"}
            {view === AppView.DIAGNOSTICS && "智能投放诊断"}
            {view === AppView.CHAT && "高德营销顾问"}
          </h1>
          <div className="flex items-center gap-4">
             <div className="text-xs text-slate-400">
               <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-2"></span>
               API 已连接
             </div>
             <button className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
               ?
             </button>
          </div>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-hidden p-6 relative">
          
          {/* DASHBOARD VIEW */}
          {view === AppView.DASHBOARD && (
            <div className="h-full flex flex-col animate-fade-in overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {dashboardStats.map((stat, idx) => (
                  <MetricCard key={idx} {...stat} />
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold">出行意图趋势</h3>
                    <select className="bg-slate-900 border border-slate-700 text-xs rounded px-2 py-1 text-slate-400">
                      <option>最近 7 天</option>
                      <option>最近 30 天</option>
                    </select>
                  </div>
                  <PerformanceChart />
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-bold mb-6">LBS 智能洞察</h3>
                  <div className="space-y-4">
                    <div className="p-3 bg-blue-900/20 border border-blue-900/50 rounded-lg">
                      <p className="text-sm text-blue-200">周末驾车导航量提升 20%。建议在周五下午增加“目的地推荐”预算。</p>
                    </div>
                    <div className="p-3 bg-emerald-900/20 border border-emerald-900/50 rounded-lg">
                      <p className="text-sm text-emerald-200">“小蓝条”点击率优于行业平均水平。您的 POI 图标极具吸引力。</p>
                    </div>
                    <div className="p-3 bg-amber-900/20 border border-amber-900/50 rounded-lg">
                      <p className="text-sm text-amber-200">3km 以外的导航转化率较低。建议收缩 LBS 圈选范围。</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setView(AppView.DIAGNOSTICS)}
                    className="w-full mt-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors"
                  >
                    运行全面 LBS 诊断
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* DIAGNOSTICS VIEW */}
          {view === AppView.DIAGNOSTICS && (
            <div className="h-full animate-fade-in">
              <DiagnosticPanel />
            </div>
          )}

          {/* CHAT VIEW */}
          {view === AppView.CHAT && (
            <div className="h-full max-w-4xl mx-auto animate-fade-in">
              <ChatAssistant />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// Sub-components for sidebar
const NavItem: React.FC<{ icon: React.ReactNode; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
    }`}
  >
    {icon}
    <span className="hidden lg:block font-medium text-sm">{label}</span>
  </button>
);

export default App;