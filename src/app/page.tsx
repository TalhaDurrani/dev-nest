
import Hero from '@/components/hero';
import { GlassCard } from '@/components/ui/glass-card';
import { Code2, Cpu, Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-gradient text-4xl md:text-6xl mb-6">Built for the Next Generation.</h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            We don't just write code. We architect scalable digital futures for high-growth enterprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard className="group">
            <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Code2 className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Engineering</h3>
            <p className="text-white/50 mb-6">Full-stack systems built with precision using the latest modern tech stacks.</p>
            <Link href="/services" className="text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              Learn more <ArrowRight className="w-4 h-4" />
            </Link>
          </GlassCard>

          <GlassCard className="group">
            <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cpu className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">AI & Automation</h3>
            <p className="text-white/50 mb-6">Intelligent agents and LLM integrations that transform your business operations.</p>
            <Link href="/services" className="text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              Learn more <ArrowRight className="w-4 h-4" />
            </Link>
          </GlassCard>

          <GlassCard className="group">
            <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Globe className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Cloud Infrastructure</h3>
            <p className="text-white/50 mb-6">Serverless architectures and global edge deployments for zero-latency performance.</p>
            <Link href="/services" className="text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              Learn more <ArrowRight className="w-4 h-4" />
            </Link>
          </GlassCard>
        </div>
      </section>

      <section className="py-32 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 text-gradient">Ready to Evolve?</h2>
          <p className="text-xl text-white/50 max-w-xl mb-12">
            Join the ranks of enterprises moving faster than the competition.
          </p>
          <div className="flex gap-4">
            <Link href="/contact">
              <GlassCard className="py-4 px-12 font-bold text-lg hover:bg-white hover:text-black transition-colors cursor-pointer">
                Start a Project
              </GlassCard>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
