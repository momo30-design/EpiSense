import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ResourceDashboard } from './components/ResourceDashboard';
import { RiskMap } from './components/RiskMap';
import { ForecastingPanel } from './components/ForecastingPanel';
import { RecommendationsPanel } from './components/RecommendationsPanel';
import { AlertsPanel } from './components/AlertsPanel';
import { PricingPanel } from './components/PricingPanel';
import { PredictionDashboard } from './components/PredictionDashboard';
import { Auth } from './components/Auth';
import { mockRegions, mockResources, mockAlerts } from './data/mockData';
import { Region } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Bell, 
  User, 
  Download, 
  Filter,
  Calendar
} from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedRegion, setSelectedRegion] = useState<Region>(mockRegions[0]);

  const handleLogin = (userData: { name: string; role: string }) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-bg text-slate-300">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border px-8 flex items-center justify-between bg-surface/30 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search regions, pathogens, or resources..." 
                className="w-full bg-bg/50 border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg/50 border border-border text-xs font-medium">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            <button className="relative p-2 text-slate-400 hover:text-slate-100 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-surface" />
            </button>
            <div className="h-8 w-px bg-border" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-100">{user?.name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{user?.role}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center">
                <User className="w-4 h-4 text-accent" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Top Stats / Overview */}
                <div className="flex items-end justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Public Health Command Center</h1>
                    <p className="text-slate-400 mt-1">Real-time global health surveillance and predictive analytics.</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-border text-xs font-bold hover:bg-bg transition-colors">
                      <Filter className="w-4 h-4" /> Filter Data
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-bg text-xs font-bold hover:brightness-110 transition-all">
                      <Download className="w-4 h-4" /> Export Report
                    </button>
                  </div>
                </div>

                {/* Resource Overview */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Critical Resource Status</h2>
                    <span className="text-xs text-accent font-medium cursor-pointer hover:underline">View All Resources</span>
                  </div>
                  <ResourceDashboard resources={mockResources} />
                </section>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <RiskMap 
                      regions={mockRegions} 
                      selectedRegion={selectedRegion} 
                      onSelectRegion={setSelectedRegion} 
                    />
                    <ForecastingPanel region={selectedRegion} />
                  </div>
                  <div className="space-y-8">
                    <AlertsPanel alerts={mockAlerts} />
                    <RecommendationsPanel selectedRegion={selectedRegion} resources={mockResources} />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'map' && (
              <motion.div 
                key="map"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="h-full"
              >
                <RiskMap 
                  regions={mockRegions} 
                  selectedRegion={selectedRegion} 
                  onSelectRegion={setSelectedRegion} 
                />
              </motion.div>
            )}

            {activeTab === 'prediction' && (
              <motion.div 
                key="prediction"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="h-full"
              >
                <PredictionDashboard region={selectedRegion} />
              </motion.div>
            )}

            {activeTab === 'resources' && (
              <motion.div 
                key="resources"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-slate-100">Regional Resource Allocation</h2>
                <ResourceDashboard resources={mockResources} />
                <div className="glass-panel p-8 flex items-center justify-center text-slate-500 italic">
                  Detailed resource optimization engine visualization coming soon...
                </div>
              </motion.div>
            )}

            {activeTab === 'recommendations' && (
              <motion.div 
                key="recommendations"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full"
              >
                <RecommendationsPanel selectedRegion={selectedRegion} resources={mockResources} />
                <div className="glass-panel p-6">
                  <h2 className="text-xl font-bold text-slate-100 mb-4">Scenario Simulation</h2>
                  <p className="text-sm text-slate-400 mb-6">Predict the impact of different preventative measures on {selectedRegion.name}.</p>
                  
                  <div className="space-y-6">
                    {['Restrict International Travel', 'Mandatory Masking', 'Accelerate Vaccination', 'Close Schools'].map(scenario => (
                      <div key={scenario} className="p-4 rounded-lg border border-border bg-bg/20 flex items-center justify-between group cursor-pointer hover:border-accent/50 transition-all">
                        <span className="text-sm font-medium text-slate-300">{scenario}</span>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <span className="text-[10px] uppercase font-bold text-slate-500 block">Predicted Impact</span>
                            <span className="text-xs font-bold text-accent">-15% Cases</span>
                          </div>
                          <button className="p-2 rounded bg-bg border border-border group-hover:bg-accent group-hover:text-bg transition-all">
                            <Calendar className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'subscription' && (
              <motion.div 
                key="subscription"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto"
              >
                <PricingPanel />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2D333B;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #484F58;
        }
      `}</style>
    </div>
  );
}
