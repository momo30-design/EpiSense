import React from 'react';
import { Region } from '../types';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar,
  Cell
} from 'recharts';

interface ForecastingPanelProps {
  region: Region;
}

const generateTrendData = (baseCases: number, growth: number) => {
  return Array.from({ length: 14 }).map((_, i) => ({
    day: `Day ${i + 1}`,
    cases: Math.floor(baseCases * Math.pow(growth, i / 2)),
    predicted: Math.floor(baseCases * Math.pow(growth, (i + 7) / 2))
  }));
};

export const ForecastingPanel: React.FC<ForecastingPanelProps> = ({ region }) => {
  const trendData = generateTrendData(region.pathogens[0]?.cases || 100, region.pathogens[0]?.growthRate || 1.1);

  return (
    <div className="glass-panel p-6 space-y-8">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-100">Epidemic Forecasting</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent/40" />
              <span className="text-xs text-slate-400">Historical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent" />
              <span className="text-xs text-slate-400">Predicted</span>
            </div>
          </div>
        </div>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3FB950" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3FB950" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D333B" vertical={false} />
              <XAxis 
                dataKey="day" 
                stroke="#484F58" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                stroke="#484F58" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1D23', border: '1px solid #2D333B', borderRadius: '8px' }}
                itemStyle={{ color: '#3FB950' }}
              />
              <Area 
                type="monotone" 
                dataKey="cases" 
                stroke="#3FB950" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorCases)" 
              />
              <Area 
                type="monotone" 
                dataKey="predicted" 
                stroke="#3FB950" 
                strokeDasharray="5 5"
                fill="transparent" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Regional Pathogen Distribution</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={region.pathogens}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2D333B" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#484F58" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                stroke="#484F58" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#1A1D23', border: '1px solid #2D333B', borderRadius: '8px' }}
              />
              <Bar dataKey="cases" radius={[4, 4, 0, 0]}>
                {region.pathogens.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#3FB950' : '#58A6FF'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
