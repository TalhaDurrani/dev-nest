
import Hero from '@/components/hero';
import { GlassCard } from '@/components/ui/glass-card';
import ServicesBento from '@/components/services-bento';
import ProcessFlow from '@/components/process-flow';
import { ArrowRight, Star, Quote } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      
      <section className="py-24 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Projects Completed', value: '150+' },
            { label: 'Active Retainers', value: '45' },
            { label: 'Engineering Depth', value: '12 Years' },
            { label: 'Client Satisfaction', value: '99%' }
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <ServicesBento />

      <ProcessFlow />

      <section className="py-32 px-4 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center mb-20">
          <h2 className="text-gradient text-4xl md:text-6xl mb-6 font-bold">The Nest Influence.</h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg leading-relaxed">
            Trusted by forward-thinking founders to build the foundations of their digital future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: 'Sarah Jenkins',
              role: 'CTO, FinTech Nexus',
              content: 'DevNest transformed our monolithic legacy system into a sleek, cloud-native masterpiece. Their attention to detail in Odoo ERP integration saved us thousands in overhead.',
              rating: 5
            },
            {
              name: 'Marcus Thorne',
              role: 'Founder, Apex Logistics',
              content: 'The Digital Marketing results were immediate. We saw a 3x increase in qualified leads within 90 days of launching our new Full Stack ecosystem.',
              rating: 5
            }
          ].map((testimonial, i) => (
            <GlassCard key={i} className="flex flex-col gap-6 relative">
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5" />
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>
              <p className="text-lg text-white/70 leading-relaxed italic">"{testimonial.content}"</p>
              <div className="mt-auto flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10" />
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">{testimonial.role}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="py-32 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/10 blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">Architect Your Future.</h2>
          <p className="text-xl text-white/50 max-w-2xl mb-12 leading-relaxed">
            Stop fighting your tools and start leveraging them. Join the elite rank of enterprises built on the DevNest stack.
          </p>
          <Link href="/contact">
            <div className="glass-pill py-4 px-12 font-bold text-lg hover:bg-white hover:text-black transition-all duration-500 cursor-pointer border border-white/10 flex items-center gap-3">
              Initiate Project <ArrowRight className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
