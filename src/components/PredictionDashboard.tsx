import React, { useState, useEffect } from 'react';
import { Region, OutbreakPrediction } from '../types';
import { getOutbreakPrediction } from '../services/gemini';
import { OutbreakHeatmap } from './OutbreakHeatmap';
import { 
  Brain, 
  Thermometer, 
  Droplets, 
  Users, 
  Plane,
  TrendingUp,
  Calendar,
  AlertCircle,
  Loader2,
  ChevronRight,
  Plus,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface PredictionDashboardProps {
  region: Region;
}

export const PredictionDashboard: React.FC<PredictionDashboardProps> = ({ region }) => {
  const [predictions, setPredictions] = useState<OutbreakPrediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPathogen, setSelectedPathogen] = useState<OutbreakPrediction | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPathogen, setNewPathogen] = useState({
    name: '',
    cases: 0,
    growthRate: 1.0,
    transmissionMode: 'airborne' as const,
    incubationPeriod: 5
  });

  useEffect(() => {
    const fetchPredictions = async () => {
      setLoading(true);
      const data = await getOutbreakPrediction(region);
      setPredictions(data);
      if (data.length > 0) setSelectedPathogen(data[0]);
      setLoading(false);
    };
    fetchPredictions();
  }, [region]);

  const handleAddPathogen = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would update the backend/state
    // For now, we'll just simulate adding it and re-running prediction
    setShowAddForm(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Simulate a new prediction appearing
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Brain className="w-6 h-6 text-accent" />
            Advanced Outbreak Prediction
          </h2>
          <p className="text-sm text-slate-400 mt-1">Multi-parameter AI modeling for {region.name}</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-bg text-xs font-bold hover:brightness-110 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Pathogen Data
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-panel p-6 overflow-hidden"
          >
            <form onSubmit={handleAddPathogen} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Pathogen Name</label>
                <input 
                  type="text" 
                  value={newPathogen.name}
                  onChange={e => setNewPathogen({...newPathogen, name: e.target.value})}
                  className="w-full bg-bg/50 border border-border rounded p-2 text-xs"
                  placeholder="e.g. Zika"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Current Cases</label>
                <input 
                  type="number" 
                  value={newPathogen.cases}
                  onChange={e => setNewPathogen({...newPathogen, cases: parseInt(e.target.value)})}
                  className="w-full bg-bg/50 border border-border rounded p-2 text-xs"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Growth Rate</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={newPathogen.growthRate}
                  onChange={e => setNewPathogen({...newPathogen, growthRate: parseFloat(e.target.value)})}
                  className="w-full bg-bg/50 border border-border rounded p-2 text-xs"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-500">Transmission</label>
                <select 
                  value={newPathogen.transmissionMode}
                  onChange={e => setNewPathogen({...newPathogen, transmissionMode: e.target.value as any})}
                  className="w-full bg-bg/50 border border-border rounded p-2 text-xs"
                >
                  <option value="airborne">Airborne</option>
                  <option value="vector">Vector</option>
                  <option value="waterborne">Waterborne</option>
                  <option value="contact">Contact</option>
                </select>
              </div>
              <div className="flex items-end gap-2">
                <button type="submit" className="flex-1 bg-accent text-bg py-2 rounded text-xs font-bold">Add</button>
                <button type="button" onClick={() => setShowAddForm(false)} className="px-3 py-2 border border-border rounded text-xs">Cancel</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Prediction List */}
        <div className="space-y-4">
          <h3 className="data-label">AI Pathogen Forecasts</h3>
          <AnimatePresence mode="wait">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <Loader2 className="w-8 h-8 text-accent animate-spin" />
                <p className="text-xs font-mono animate-pulse">Running Monte Carlo simulations...</p>
              </div>
            ) : (
              predictions.map((pred, idx) => (
                <motion.div
                  key={pred.pathogenName}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setSelectedPathogen(pred)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all group ${
                    selectedPathogen?.pathogenName === pred.pathogenName 
                      ? 'border-accent bg-accent/5' 
                      : 'border-border bg-surface/30 hover:border-slate-600'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-bold text-slate-100">{pred.pathogenName}</h4>
                    <div className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      pred.probability > 0.7 ? 'bg-danger/20 text-danger' : 'bg-warning/20 text-warning'
                    }`}>
                      {(pred.probability * 100).toFixed(0)}% Prob.
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Peak Date</span>
                      <span className="text-xs font-mono text-slate-200">{pred.estimatedPeakDate}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block">Proj. Cases</span>
                      <span className="text-xs font-mono text-slate-200">{pred.projectedCases.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {pred.riskFactors.slice(0, 3).map((f, i) => (
                        <div key={i} className="w-6 h-6 rounded-full bg-bg border border-border flex items-center justify-center" title={f}>
                          <AlertCircle className="w-3 h-3 text-warning" />
                        </div>
                      ))}
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${selectedPathogen?.pathogenName === pred.pathogenName ? 'rotate-90 text-accent' : 'text-slate-500'}`} />
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Heatmap and Details */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {selectedPathogen ? (
              <motion.div
                key={selectedPathogen.pathogenName}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 h-full flex flex-col"
              >
                <div className="flex-1 min-h-[400px]">
                  <OutbreakHeatmap prediction={selectedPathogen} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-panel p-6">
                    <h3 className="text-sm font-bold text-slate-100 mb-4 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-accent" />
                      Risk Factor Analysis
                    </h3>
                    <div className="space-y-3">
                      {selectedPathogen.riskFactors.map((factor, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-bg/40 border border-border">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5" />
                          <span className="text-xs text-slate-300 leading-relaxed">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-panel p-6">
                    <h3 className="text-sm font-bold text-slate-100 mb-4 flex items-center gap-2">
                      <History className="w-4 h-4 text-info" />
                      Historical Trend
                    </h3>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={selectedPathogen.historicalData || [
                          { date: 'Jan', cases: 120 },
                          { date: 'Feb', cases: 450 },
                          { date: 'Mar', cases: 890 },
                          { date: 'Apr', cases: 1250 },
                        ]}>
                          <defs>
                            <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3FB950" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#3FB950" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#2D333B" vertical={false} />
                          <XAxis 
                            dataKey="date" 
                            stroke="#8B949E" 
                            fontSize={10} 
                            tickLine={false}
                            axisLine={false}
                          />
                          <YAxis 
                            stroke="#8B949E" 
                            fontSize={10} 
                            tickLine={false}
                            axisLine={false}
                          />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1A1D23', border: '1px solid #2D333B', borderRadius: '8px' }}
                            itemStyle={{ color: '#3FB950', fontSize: '12px' }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="cases" 
                            stroke="#3FB950" 
                            fillOpacity={1} 
                            fill="url(#colorCases)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-500 italic">
                Select a pathogen to view detailed AI prediction heatmap
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
