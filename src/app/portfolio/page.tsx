
import { GlassCard } from '@/components/ui/glass-card';
import Image from 'next/image';

const projects = [
  {
    title: 'FinTech Nexus',
    category: 'Finance / SaaS',
    image: 'https://picsum.photos/seed/fintech/800/600',
    desc: 'High-frequency trading dashboard with sub-100ms latency updates and real-time risk analytics.'
  },
  {
    title: 'Quantum Logistic',
    category: 'Logistics / AI',
    image: 'https://picsum.photos/seed/logic/800/600',
    desc: 'AI-driven routing engine that reduced delivery fuel costs by 32% for a global shipping provider.'
  },
  {
    title: 'HealthHub AI',
    category: 'Healthcare / ML',
    image: 'https://picsum.photos/seed/health/800/600',
    desc: 'Machine learning model for early anomaly detection in diagnostic imaging with 99.4% accuracy.'
  },
  {
    title: 'Nexus E-Commerce',
    category: 'Retail / Scale',
    image: 'https://picsum.photos/seed/shop/800/600',
    desc: 'Global headless commerce platform processing 50k+ orders per hour during peak seasons.'
  }
];

export default function PortfolioPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-6xl md:text-8xl font-bold text-gradient mb-8">The Portfolio.</h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto">
            A selection of complex engineering challenges solved with elegant technical solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <GlassCard key={idx} className="p-0 overflow-hidden group cursor-pointer">
              <div className="relative h-64 w-full">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                  data-ai-hint="abstract technology"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              </div>
              <div className="p-8">
                <span className="text-xs font-bold tracking-widest uppercase text-white/40 mb-2 block">{project.category}</span>
                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                <p className="text-white/60 leading-relaxed">{project.desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
