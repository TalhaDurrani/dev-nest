
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const tiers = [
  {
    name: 'Starter',
    price: { monthly: 49, annual: 39 },
    desc: 'Perfect for exploring automation potential.',
    features: ['5 Automated Workflows', '1,000 Tasks/mo', 'Email Support', 'Basic AI Models', 'Community Access']
  },
  {
    name: 'Pro',
    price: { monthly: 149, annual: 119 },
    desc: 'Scaling infrastructure for growing teams.',
    features: ['Unlimited Workflows', '10,000 Tasks/mo', 'Priority Support', 'Advanced AI Models', 'Custom Integrations', 'Team Dashboard'],
    highlight: true
  },
  {
    name: 'Enterprise',
    price: { monthly: 'Custom', annual: 'Custom' },
    desc: 'Full-service technical partner solution.',
    features: ['On-premise Deployment', 'Unlimited Tasks', 'Dedicated Engineer', 'Private AI Tuning', 'SSO & Security Audit', 'SLA Guarantee']
  }
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-gradient text-4xl md:text-5xl mb-8">Simple, Transparent Pricing</h2>
        
        <div className="flex items-center justify-center gap-4 mb-12">
          <Label className={`text-sm ${!isAnnual ? 'text-white' : 'text-white/40'}`}>Monthly</Label>
          <Switch 
            checked={isAnnual} 
            onCheckedChange={setIsAnnual} 
            className="data-[state=checked]:bg-blue-600"
          />
          <Label className={`text-sm ${isAnnual ? 'text-white' : 'text-white/40'}`}>Annually <span className="text-emerald-400 font-bold ml-1 text-xs">-20%</span></Label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {tiers.map((tier, idx) => (
          <div 
            key={idx} 
            className={`glass relative p-10 flex flex-col transition-all duration-500 hover:translate-y-[-8px] ${
              tier.highlight ? 'border-blue-500/50 shadow-[0_0_40px_rgba(59,130,246,0.15)] ring-1 ring-blue-500/50' : 'border-white/5'
            }`}
          >
            {tier.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
              <p className="text-white/50 text-sm mb-6">{tier.desc}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">
                  {typeof tier.price.monthly === 'number' 
                    ? `$${isAnnual ? tier.price.annual : tier.price.monthly}` 
                    : tier.price.monthly}
                </span>
                {typeof tier.price.monthly === 'number' && <span className="text-white/40 text-sm">/mo</span>}
              </div>
            </div>

            <div className="space-y-4 mb-10 flex-1">
              {tier.features.map((feature, fIdx) => (
                <div key={fIdx} className="flex items-center gap-3 text-sm text-white/70">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <Button 
              className={`w-full h-12 rounded-xl font-semibold transition-all ${
                tier.highlight 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
              }`}
            >
              Get started now
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
