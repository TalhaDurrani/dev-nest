
import { Shield, FastForward, Headphones, BarChart3, Users, Globe } from 'lucide-react';

const benefits = [
  { title: 'Increased Productivity', icon: FastForward, desc: 'Do 3x more work in the same timeframe.' },
  { title: 'Better Experience', icon: Headphones, desc: 'Instant responses for your valuable customers.' },
  { title: 'Robust Security', icon: Shield, desc: 'Enterprise-grade encryption for all data pipes.' },
  { title: 'Real-time Analytics', icon: BarChart3, desc: 'Watch your ROI grow in a live dashboard.' },
  { title: 'Global Scaling', icon: Globe, desc: 'Run operations across timezones without sleep.' },
  { title: 'Team Collaboration', icon: Users, desc: 'Sync data across all departments automatically.' },
];

export default function CaseStudiesBenefits() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
        {[
          { metric: '40%', label: 'Less Inventory Waste', sub: 'Retail sector optimization' },
          { metric: '150hr', label: 'Saved Monthly', sub: 'Average SMB client result' },
          { metric: '99.9%', label: 'Data Accuracy', sub: 'Zero human error guarantee' }
        ].map((stat, idx) => (
          <div key={idx} className="text-center group">
            <div className="text-5xl md:text-6xl font-headline font-bold mb-2 text-white group-hover:scale-110 transition-transform">
              {stat.metric}
            </div>
            <div className="text-lg font-semibold text-blue-400 mb-1">{stat.label}</div>
            <div className="text-sm text-white/40">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="text-center mb-16">
        <h2 className="text-gradient text-4xl md:text-5xl mb-4">Why Choose XTRACT</h2>
        <p className="text-white/60 max-w-xl mx-auto">We combine deep technical expertise with business acumen to deliver actual results, not just software.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((benefit, idx) => (
          <div key={idx} className="glass p-8 hover:bg-white/[0.05] transition-colors group">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
              <benefit.icon className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">{benefit.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{benefit.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
