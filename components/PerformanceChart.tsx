import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DataPoint {
  day: string;
  navs: number;
  visits: number;
}

const data: DataPoint[] = [
  { day: '周一', navs: 120, visits: 85 },
  { day: '周二', navs: 150, visits: 110 },
  { day: '周三', navs: 140, visits: 95 },
  { day: '周四', navs: 210, visits: 160 },
  { day: '周五', navs: 320, visits: 240 },
  { day: '周六', navs: 450, visits: 380 },
  { day: '周日', navs: 410, visits: 350 },
];

export const PerformanceChart: React.FC = () => {
  return (
    <div className="w-full h-[300px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorNav" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorVisit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
            itemStyle={{ color: '#e2e8f0' }}
          />
          <Area type="monotone" dataKey="navs" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorNav)" name="导航次数" />
          <Area type="monotone" dataKey="visits" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorVisit)" name="到店人数" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};