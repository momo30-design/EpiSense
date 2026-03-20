import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CreditCard, 
  Wallet, 
  ShieldCheck, 
  Lock, 
  ArrowRight,
  CheckCircle2,
  Loader2,
  Globe,
  Smartphone,
  Shield
} from 'lucide-react';

interface CheckoutProps {
  plan: {
    name: string;
    price: string;
  };
  onClose: () => void;
  onSuccess: () => void;
}

type PaymentMethod = 'stripe' | 'paypal' | 'pesapal' | 'escrow' | 'googlepay';

export const Checkout: React.FC<CheckoutProps> = ({ plan, onClose, onSuccess }) => {
  const [method, setMethod] = useState<PaymentMethod>('stripe');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');

  const handlePayment = () => {
    setProcessing(true);
    setStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setStep('success');
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-bg/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-2xl glass-panel overflow-hidden relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-100 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-5 h-full">
          {/* Order Summary */}
          <div className="md:col-span-2 bg-surface/50 p-8 border-r border-border">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">Order Summary</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-bg/50 border border-border">
                <span className="text-[10px] font-bold text-accent uppercase block mb-1">Subscription Plan</span>
                <h4 className="text-lg font-bold text-slate-100">{plan.name}</h4>
                <p className="text-sm text-slate-400 mt-1">Enterprise SaaS Access</p>
              </div>
              
              <div className="pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="text-slate-100 font-mono">{plan.price}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tax (VAT)</span>
                  <span className="text-slate-100 font-mono">$0.00</span>
                </div>
                <div className="pt-4 border-t border-border flex justify-between items-baseline">
                  <span className="text-slate-100 font-bold">Total</span>
                  <span className="text-2xl font-mono font-bold text-accent">{plan.price}</span>
                </div>
              </div>
            </div>

            <div className="mt-12 space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>Secure SSL Encryption</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <Lock className="w-4 h-4 text-accent" />
                <span>PCI DSS Compliant</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="md:col-span-3 p-8">
            <AnimatePresence mode="wait">
              {step === 'selection' && (
                <motion.div 
                  key="selection"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl font-bold text-slate-100">Select Payment Gateway</h2>
                    <p className="text-sm text-slate-400 mt-1">Choose your preferred secure payment method.</p>
                  </div>

                  <div className="space-y-3">
                    {/* Stripe */}
                    <button 
                      onClick={() => setMethod('stripe')}
                      className={`w-full p-4 rounded-xl border transition-all flex items-center justify-between group ${
                        method === 'stripe' ? 'border-info bg-info/5' : 'border-border bg-bg/20 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${method === 'stripe' ? 'bg-info text-bg' : 'bg-surface text-slate-400'}`}>
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <span className="block font-bold text-slate-100">Stripe</span>
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Credit / Debit Card</span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        method === 'stripe' ? 'border-info' : 'border-border'
                      }`}>
                        {method === 'stripe' && <div className="w-2.5 h-2.5 bg-info rounded-full" />}
                      </div>
                    </button>

                    {/* PayPal */}
                    <button 
                      onClick={() => setMethod('paypal')}
                      className={`w-full p-4 rounded-xl border transition-all flex items-center justify-between group ${
                        method === 'paypal' ? 'border-[#0070ba] bg-[#0070ba]/5' : 'border-border bg-bg/20 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${method === 'paypal' ? 'bg-[#0070ba] text-white' : 'bg-surface text-slate-400'}`}>
                          <Wallet className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <span className="block font-bold text-slate-100">PayPal</span>
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Digital Wallet</span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        method === 'paypal' ? 'border-[#0070ba]' : 'border-border'
                      }`}>
                        {method === 'paypal' && <div className="w-2.5 h-2.5 bg-[#0070ba] rounded-full" />}
                      </div>
                    </button>

                    {/* PesaPal */}
                    <button 
                      onClick={() => setMethod('pesapal')}
                      className={`w-full p-4 rounded-xl border transition-all flex items-center justify-between group ${
                        method === 'pesapal' ? 'border-[#FF6B00] bg-[#FF6B00]/5' : 'border-border bg-bg/20 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${method === 'pesapal' ? 'bg-[#FF6B00] text-white' : 'bg-surface text-slate-400'}`}>
                          <Globe className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <span className="block font-bold text-slate-100">PesaPal</span>
                          <span className="text-[10px] text-slate-500 uppercase font-bold">African Mobile & Card Payments</span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        method === 'pesapal' ? 'border-[#FF6B00]' : 'border-border'
                      }`}>
                        {method === 'pesapal' && <div className="w-2.5 h-2.5 bg-[#FF6B00] rounded-full" />}
                      </div>
                    </button>

                    {/* Escrow */}
                    <button 
                      onClick={() => setMethod('escrow')}
                      className={`w-full p-4 rounded-xl border transition-all flex items-center justify-between group ${
                        method === 'escrow' ? 'border-accent bg-accent/5' : 'border-border bg-bg/20 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${method === 'escrow' ? 'bg-accent text-bg' : 'bg-surface text-slate-400'}`}>
                          <Shield className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <span className="block font-bold text-slate-100">Escrow</span>
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Secure Third-Party Holding</span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        method === 'escrow' ? 'border-accent' : 'border-border'
                      }`}>
                        {method === 'escrow' && <div className="w-2.5 h-2.5 bg-accent rounded-full" />}
                      </div>
                    </button>

                    {/* Google Pay */}
                    <button 
                      onClick={() => setMethod('googlepay')}
                      className={`w-full p-4 rounded-xl border transition-all flex items-center justify-between group ${
                        method === 'googlepay' ? 'border-white bg-white/5' : 'border-border bg-bg/20 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${method === 'googlepay' ? 'bg-white text-bg' : 'bg-surface text-slate-400'}`}>
                          <Smartphone className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <span className="block font-bold text-slate-100">Google Pay</span>
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Fast & Secure Mobile Checkout</span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        method === 'googlepay' ? 'border-white' : 'border-border'
                      }`}>
                        {method === 'googlepay' && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                      </div>
                    </button>
                  </div>

                  <button 
                    onClick={handlePayment}
                    className="w-full bg-accent text-bg font-bold py-4 rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 mt-8 shadow-lg shadow-accent/20"
                  >
                    Complete Secure Checkout <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {step === 'processing' && (
                <motion.div 
                  key="processing"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-6"
                >
                  <div className="relative">
                    <Loader2 className="w-16 h-16 text-accent animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 uppercase tracking-tight">Processing Payment</h3>
                    <p className="text-sm text-slate-400 mt-2">Connecting to {method.charAt(0).toUpperCase() + method.slice(1)} secure gateway...</p>
                  </div>
                  <div className="w-48 h-1 bg-bg rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3 }}
                      className="h-full bg-accent"
                    />
                  </div>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100">Payment Successful</h3>
                    <p className="text-sm text-slate-400 mt-2">Your subscription is now active. <br/>Redirecting to Command Center...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
