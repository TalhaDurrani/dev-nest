
import { Card } from '@/components/ui/card';
import { Zap, Bot, Target, Code2 } from 'lucide-react';

const services = [
  {
    title: 'Workflow Automation',
    icon: Zap,
    description: 'Connect your entire stack with intelligent event-driven pipelines.',
    color: 'from-blue-500/20 to-indigo-500/20',
    className: 'md:col-span-2'
  },
  {
    title: 'Task Bots',
    icon: Bot,
    description: 'Custom AI agents that handle repetitive manual data entry and processing.',
    color: 'from-emerald-500/20 to-teal-500/20',
    className: 'md:col-span-1'
  },
  {
    title: 'Sales & Marketing',
    icon: Target,
    description: 'Automate lead qualification and personalized outreach at scale.',
    color: 'from-purple-500/20 to-pink-500/20',
    className: 'md:col-span-1'
  },
  {
    title: 'Custom Projects',
    icon: Code2,
    description: 'Deep technical integration for enterprise-level legacy systems.',
    color: 'from-orange-500/20 to-amber-500/20',
    className: 'md:col-span-2'
  }
];

export default function ServicesBento() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-gradient text-4xl md:text-5xl mb-4">Our Services</h2>
        <p className="text-white/60 max-w-xl mx-auto">Propel your business forward with specialized automation infrastructure designed for speed and reliability.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, idx) => (
          <Card key={idx} className={`glass group relative overflow-hidden p-8 flex flex-col min-h-[400px] hover:border-white/20 transition-all duration-500 ${service.className}`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
            
            <div className="mb-auto">
              <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-white">{service.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{service.description}</p>
            </div>

            <div className="mt-8 relative h-48 w-full glass bg-black/40 border-white/5 rounded-xl overflow-hidden shadow-inner p-4">
              <div className="space-y-3">
                <div className="h-4 w-3/4 bg-white/10 rounded-full animate-pulse" />
                <div className="h-4 w-1/2 bg-white/5 rounded-full" />
                <div className="flex gap-2">
                  <div className="h-20 w-1/2 bg-white/10 rounded-lg" />
                  <div className="h-20 w-1/2 bg-white/5 rounded-lg" />
                </div>
                <div className="h-4 w-5/6 bg-white/5 rounded-full" />
              </div>
              {/* Fake Dashboard Decorators */}
              <div className="absolute bottom-4 right-4 h-12 w-12 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
                <div className="h-6 w-6 rounded-full bg-blue-500/40 blur-sm" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
