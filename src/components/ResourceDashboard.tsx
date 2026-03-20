import React from 'react';
import { Resource } from '../types';
import { 
  Bed, 
  Wind, 
  Package, 
  Stethoscope,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const getIcon = (name: string) => {
    if (name.includes('Bed')) return Bed;
    if (name.includes('Ventilator')) return Wind;
    if (name.includes('PPE')) return Package;
    return Stethoscope;
  };

  const Icon = getIcon(resource.name);
  const usagePercent = ((resource.total - resource.available) / resource.total) * 100;
  
  const statusColors = {
    critical: 'text-danger border-danger/20 bg-danger/5',
    warning: 'text-warning border-warning/20 bg-warning/5',
    stable: 'text-accent border-accent/20 bg-accent/5'
  };

  return (
    <div className="glass-panel p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div className={cn("p-2 rounded-lg", statusColors[resource.status])}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={cn("px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter border", statusColors[resource.status])}>
          {resource.status}
        </div>
      </div>

      <div>
        <h3 className="text-slate-100 font-semibold">{resource.name}</h3>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-2xl font-mono font-bold text-slate-100">{resource.available}</span>
          <span className="text-slate-500 text-sm">/ {resource.total} available</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500">
          <span>Utilization</span>
          <span>{usagePercent.toFixed(0)}%</span>
        </div>
        <div className="h-1.5 bg-bg rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full transition-all duration-500",
              usagePercent > 90 ? "bg-danger" : usagePercent > 70 ? "bg-warning" : "bg-accent"
            )}
            style={{ width: `${usagePercent}%` }}
          />
        </div>
      </div>

      <div className="pt-2 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-slate-400">Predicted Demand: <span className="text-slate-200">{resource.predictedDemand}</span></span>
          {resource.predictedTrend === 'increasing' ? (
            <TrendingUp className="w-3 h-3 text-danger" />
          ) : resource.predictedTrend === 'decreasing' ? (
            <TrendingDown className="w-3 h-3 text-accent" />
          ) : (
            <Minus className="w-3 h-3 text-slate-500" />
          )}
        </div>
        {resource.status === 'critical' && (
          <AlertTriangle className="w-4 h-4 text-danger animate-pulse" />
        )}
      </div>
    </div>
  );
};

export const ResourceDashboard: React.FC<{ resources: Resource[] }> = ({ resources }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {resources.map(res => (
        <ResourceCard key={res.id} resource={res} />
      ))}
    </div>
  );
};
