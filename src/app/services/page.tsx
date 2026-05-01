
import { GlassCard } from '@/components/ui/glass-card';
import { 
  BarChart3, 
  Search, 
  Code2, 
  Palette, 
  Briefcase, 
  ChevronRight,
  TrendingUp,
  Cpu,
  Layers
} from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    title: 'Digital Marketing',
    desc: 'Strategic growth engine designed to dominate digital landscapes through data-backed storytelling.',
    icon: TrendingUp,
    features: ['Performance Marketing', 'Content Ecosystems', 'Social Strategy', 'Brand Positioning'],
    accent: 'blue'
  },
  {
    title: 'Google Ads Management',
    desc: 'Precision-targeted acquisition. We maximize ROI by converting high-intent search traffic into revenue.',
    icon: Search,
    features: ['Search & Display Ads', 'Retargeting Architecture', 'Conversion Optimization', 'Budget Scaling'],
    accent: 'emerald'
  },
  {
    title: 'Full Stack Web Apps',
    desc: 'High-stakes engineering. We build mission-critical applications that scale effortlessly under heavy load.',
    icon: Code2,
    features: ['Next.js / React Specialists', 'Serverless Backends', 'Real-time Dashboards', 'API Architecture'],
    accent: 'purple'
  },
  {
    title: 'Product Design',
    desc: 'Beyond aesthetics. We craft intuitive UI/UX systems that harmonize user needs with business goals.',
    icon: Palette,
    features: ['Interface Systems', 'Experience Audits', 'Interaction Design', 'Component Libraries'],
    accent: 'orange'
  },
  {
    title: 'Odoo ERP Solutions',
    desc: 'Enterprise synchronization. We implement and customize Odoo to automate every facet of your business.',
    icon: Briefcase,
    features: ['Workflow Automation', 'Module Customization', 'Legacy Migration', 'System Integration'],
    accent: 'teal'
  }
];

export default function ServicesPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <div className="glass-pill py-1.5 px-4 text-[10px] font-bold tracking-[0.3em] text-white/40 mb-8 inline-block mx-auto uppercase">
            Service Spectrum
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-gradient mb-8">Solutions for Scale.</h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto leading-relaxed">
            We operate at the intersection of engineering and strategy, delivering high-performance digital infrastructure for modern enterprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, idx) => (
            <GlassCard key={idx} className="flex flex-col h-full group">
              <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <service.icon className="text-white w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 mb-8 flex-1 leading-relaxed">{service.desc}</p>
              <div className="space-y-4 pt-6 border-t border-white/5">
                {service.features.map((f, i) => (
                  <div key={i} className="text-sm text-white/70 flex items-center gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/40 group-hover:bg-white transition-colors" />
                    {f}
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
          
          <div className="flex flex-col h-full justify-center p-8 bg-white/[0.01] border border-dashed border-white/10 rounded-3xl text-center items-center">
            <Cpu className="w-12 h-12 text-white/20 mb-6" />
            <h4 className="text-xl font-bold mb-2">Custom Integration?</h4>
            <p className="text-white/30 text-sm mb-6">Need a bespoke technical architecture not listed here?</p>
            <Link href="/contact" className="text-xs font-bold tracking-widest uppercase hover:text-white transition-colors flex items-center gap-2">
              Inquire <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <section className="py-32 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gradient">The DevNest Standard</h2>
              <div className="space-y-8">
                {[
                  { title: 'Obsessive Quality', desc: 'Every line of code and pixel of design is audited for performance and scalability.' },
                  { title: 'Global Edge', desc: 'We deploy on a global edge infrastructure for sub-millisecond latency worldwide.' },
                  { title: 'Strategic Partnership', desc: "We don't just execute tasks; we consult on your business growth strategy." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                      <span className="text-white/40 font-bold">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="apple-glass aspect-square rounded-[3rem] p-8 flex items-center justify-center overflow-hidden">
                <Layers className="w-32 h-32 text-white/10 animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
