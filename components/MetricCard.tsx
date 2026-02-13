import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ReactNode;
  active?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, subValue, trend, trendValue, icon, active }) => {
  return (
    <div className={`p-5 rounded-xl border transition-all duration-200 ${
      active 
        ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
        : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
    }`}>
      <div className="flex justify-between items-start mb-2">
        <span className="text-slate-400 text-sm font-medium">{label}</span>
        {icon && <div className="text-blue-400">{icon}</div>}
      </div>
      <div className="flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-white">{value}</h3>
        {subValue && <span className="text-xs text-slate-500">{subValue}</span>}
      </div>
      {trend && trendValue && (
        <div className={`flex items-center mt-2 text-xs font-medium ${
          trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-slate-400'
        }`}>
          <span>{trend === 'up' ? '↑' : trend === 'down' ? '↓' : '•'} {trendValue}</span>
          <span className="ml-1 text-slate-500">对比上期</span>
        </div>
      )}
    </div>
  );
};