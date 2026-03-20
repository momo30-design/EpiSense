import React, { useEffect, useState } from 'react';
import { Region, Recommendation, Resource } from '../types';
import { getAIRecommendations } from '../services/gemini';
import { 
  ShieldCheck, 
  Plane, 
  Microscope, 
  Truck,
  Loader2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RecommendationsPanelProps {
  selectedRegion: Region;
  resources: Resource[];
}

export const RecommendationsPanel: React.FC<RecommendationsPanelProps> = ({ selectedRegion, resources }) => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRecs = async () => {
      setLoading(true);
      const recs = await getAIRecommendations(selectedRegion, resources);
      setRecommendations(recs);
      setLoading(false);
    };
    fetchRecs();
  }, [selectedRegion, resources]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'vaccination': return ShieldCheck;
      case 'travel': return Plane;
      case 'testing': return Microscope;
      case 'resource': return Truck;
      default: return ShieldCheck;
    }
  };

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            AI Preventative Recommendations
          </h2>
          <p className="text-sm text-slate-400 mt-1">Tailored for {selectedRegion.name}</p>
        </div>
        {loading && <Loader2 className="w-5 h-5 text-accent animate-spin" />}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500 space-y-4">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-sm font-mono animate-pulse">EpiSense AI analyzing regional pathogen trends...</p>
            </div>
          ) : (
            recommendations.map((rec, index) => {
              const Icon = getIcon(rec.type);
              return (
                <motion.div
                  key={rec.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl border border-border bg-bg/40 hover:bg-bg/60 transition-colors group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-accent/10 text-accent">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-accent/80">{rec.type}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-500">Impact:</span>
                          <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                            rec.impact === 'high' ? 'text-danger border-danger/30 bg-danger/5' : 
                            rec.impact === 'medium' ? 'text-warning border-warning/30 bg-warning/5' : 
                            'text-info border-info/30 bg-info/5'
                          }`}>
                            {rec.impact}
                          </span>
                        </div>
                      </div>
                      <h3 className="text-slate-100 font-semibold group-hover:text-accent transition-colors">{rec.title}</h3>
                      <p className="text-sm text-slate-400 mt-2 leading-relaxed">{rec.description}</p>
                      
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1 bg-bg rounded-full overflow-hidden">
                            <div className="h-full bg-accent" style={{ width: `${rec.confidence * 100}%` }} />
                          </div>
                          <span className="text-[10px] font-mono text-slate-500">{(rec.confidence * 100).toFixed(0)}% Confidence</span>
                        </div>
                        <button className="text-xs font-bold text-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          Deploy Measure <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
