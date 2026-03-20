import React from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Activity, 
  ShieldAlert, 
  ShieldCheck,
  Brain,
  Settings, 
  Bell,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Overview' },
    { id: 'map', icon: MapIcon, label: 'Risk Map' },
    { id: 'prediction', icon: Brain, label: 'Advanced AI' },
    { id: 'resources', icon: Activity, label: 'Resources' },
    { id: 'recommendations', icon: ShieldAlert, label: 'AI Insights' },
    { id: 'subscription', icon: ShieldCheck, label: 'Subscription' },
  ];

  return (
    <aside className="w-64 border-r border-border flex flex-col h-screen bg-surface/50 backdrop-blur-sm sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
          <Activity className="text-bg w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold text-slate-100 tracking-tight">EpiSense<span className="text-accent">™</span></h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-accent/10 text-accent border border-accent/20" 
                : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
            )}
          >
            <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-accent" : "group-hover:text-slate-100")} />
            <span className="font-medium">{item.label}</span>
            {activeTab === item.id && <ChevronRight className="ml-auto w-4 h-4" />}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-border space-y-4">
        <div className="bg-bg/50 rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="data-label">System Status</span>
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          </div>
          <p className="text-xs text-slate-400">AI Engine: Operational</p>
          <p className="text-xs text-slate-400">Data Sync: Real-time</p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-slate-100 cursor-pointer transition-colors">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-danger/80 hover:text-danger cursor-pointer transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};
