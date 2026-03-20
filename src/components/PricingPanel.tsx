import React, { useState } from 'react';
import { 
  Check, 
  Globe, 
  Building2, 
  MapPin, 
  Zap, 
  Database, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Checkout } from './Checkout';

export const PricingPanel: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string } | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const plans = [
    {
      id: 'city',
      name: 'Municipal',
      subtitle: 'Small region / city health department',
      price: '$3,500',
      period: '/month',
      icon: MapPin,
      features: [
        'Local pathogen tracking',
        'Basic resource monitoring',
        'Standard AI forecasting',
        'Email alerts',
        'Up to 10 user accounts'
      ],
      color: 'text-accent',
      border: 'border-accent/20',
      bg: 'bg-accent/5'
    },
    {
      id: 'state',
      name: 'National',
      subtitle: 'State or national health agency',
      price: '$18,500',
      period: '/month',
      icon: Building2,
      features: [
        'Cross-regional surveillance',
        'Advanced resource optimization',
        'Custom AI modeling',
        'Real-time SMS/Push alerts',
        'Unlimited user accounts',
        'API access'
      ],
      color: 'text-info',
      border: 'border-info/20',
      bg: 'bg-info/5',
      featured: true
    },
    {
      id: 'global',
      name: 'Global',
      subtitle: 'International organizations',
      price: '$85,000',
      period: '/month',
      icon: Globe,
      features: [
        'Multi-country integration',
        'Global migration tracking',
        'Priority AI compute',
        'Dedicated support team',
        'On-premise deployment options',
        'Custom legal compliance'
      ],
      color: 'text-slate-100',
      border: 'border-slate-100/20',
      bg: 'bg-slate-100/5'
    }
  ];

  const addOns = [
    {
      title: 'Custom AI Pathogen Modeling',
      price: '$5,000 – $20,000',
      period: 'one-time',
      description: 'Bespoke AI training for specific regional or emerging pathogens.',
      icon: Zap
    },
    {
      title: 'Proprietary System Integration',
      price: 'Custom',
      period: 'pricing',
      description: 'Deep integration with legacy hospital ERP and resource management systems.',
      icon: Database
    }
  ];

  return (
    <div className="space-y-12">
      <AnimatePresence>
        {selectedPlan && (
          <Checkout 
            plan={selectedPlan} 
            onClose={() => setSelectedPlan(null)} 
            onSuccess={() => {
              setSelectedPlan(null);
              setShowSuccess(true);
              setTimeout(() => setShowSuccess(false), 5000);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-accent text-bg px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-3"
          >
            <ShieldCheck className="w-5 h-5" />
            Subscription Activated Successfully
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-100 tracking-tight">Enterprise SaaS Subscription</h2>
        <p className="text-slate-400 mt-2">Scale EpiSense™ to your jurisdiction's needs. From municipal monitoring to global surveillance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-panel p-8 flex flex-col relative overflow-hidden ${plan.featured ? 'border-info/40 ring-1 ring-info/20' : ''}`}
          >
            {plan.featured && (
              <div className="absolute top-0 right-0 bg-info text-bg text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-widest">
                Most Popular
              </div>
            )}
            
            <div className="flex items-center gap-4 mb-6">
              <div className={`p-3 rounded-xl ${plan.bg} ${plan.color}`}>
                <plan.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100">{plan.name}</h3>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-tighter">{plan.subtitle}</p>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-mono font-bold text-slate-100">{plan.price}</span>
                <span className="text-slate-500 text-sm">{plan.period}</span>
              </div>
            </div>

            <ul className="flex-1 space-y-4 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                  <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.color}`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => setSelectedPlan({ name: plan.name, price: plan.price })}
              className={`w-full py-3 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 ${
              plan.featured 
                ? 'bg-info text-bg hover:brightness-110' 
                : 'bg-bg/50 text-slate-100 border border-border hover:bg-bg'
            }`}>
              Select Plan <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>

      <div className="pt-12 border-t border-border">
        <div className="flex items-center gap-2 mb-8">
          <ShieldCheck className="w-5 h-5 text-accent" />
          <h3 className="text-xl font-bold text-slate-100">Available Add-Ons</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {addOns.map((addon, index) => (
            <motion.div
              key={addon.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="glass-panel p-6 flex items-start gap-6 group hover:border-accent/30 transition-all"
            >
              <div className="p-4 rounded-xl bg-bg border border-border group-hover:bg-accent/10 group-hover:text-accent transition-all">
                <addon.icon className="w-6 h-6 text-slate-400 group-hover:text-accent" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-100">{addon.title}</h4>
                  <div className="text-right">
                    <span className="text-sm font-mono font-bold text-accent">{addon.price}</span>
                    <span className="text-[10px] text-slate-500 block uppercase">{addon.period}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{addon.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
