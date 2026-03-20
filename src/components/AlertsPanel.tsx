import React from 'react';
import { Alert } from '../types';
import { 
  AlertCircle, 
  AlertTriangle, 
  Info,
  Clock,
  ExternalLink
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const AlertsPanel: React.FC<{ alerts: Alert[] }> = ({ alerts }) => {
  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'critical': return { icon: AlertCircle, color: 'text-danger', bg: 'bg-danger/10', border: 'border-danger/20' };
      case 'warning': return { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' };
      default: return { icon: Info, color: 'text-info', bg: 'bg-info/10', border: 'border-info/20' };
    }
  };

  return (
    <div className="glass-panel p-6 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-slate-100">Live Alerts</h2>
        <span className="px-2 py-0.5 rounded-full bg-danger/20 text-danger text-[10px] font-bold animate-pulse">LIVE</span>
      </div>

      <div className="space-y-3">
        {alerts.map(alert => {
          const styles = getSeverityStyles(alert.severity);
          const Icon = styles.icon;
          return (
            <div 
              key={alert.id} 
              className={`p-4 rounded-lg border ${styles.border} ${styles.bg} flex gap-4 items-start group cursor-pointer hover:brightness-110 transition-all`}
            >
              <Icon className={`w-5 h-5 ${styles.color} mt-0.5 flex-shrink-0`} />
              <div className="flex-1">
                <p className="text-sm text-slate-200 font-medium leading-snug">{alert.message}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                    <Clock className="w-3 h-3" />
                    {formatDistanceToNow(new Date(alert.timestamp))} ago
                  </div>
                  <button className="text-[10px] font-bold text-slate-400 group-hover:text-slate-100 flex items-center gap-1">
                    Details <ExternalLink className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors border-t border-border mt-2">
        View All Historical Alerts
      </button>
    </div>
  );
};
