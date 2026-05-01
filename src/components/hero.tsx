
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden flex flex-col items-center justify-center text-center px-4">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full glow-blue opacity-50 -z-10" />
      
      <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        <Badge variant="outline" className="glass bg-white/[0.05] border-white/10 text-white/80 py-1.5 px-4 mb-6 rounded-full flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
          <span className="font-medium">[New] Automated Lead Generation</span>
        </Badge>
      </div>

      <h1 className="text-5xl md:text-7xl lg:text-8xl text-gradient max-w-5xl leading-[1.1] mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        Intelligent Automation for Modern Businesses.
      </h1>

      <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        Streamline workflows, reduce operational costs, and scale your business with custom AI solutions built for the next generation of productivity.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        <Button size="lg" className="bg-white text-black hover:bg-neutral-200 rounded-2xl h-14 px-8 font-semibold text-lg flex items-center gap-2">
          Start for free <ChevronRight className="w-5 h-5" />
        </Button>
        <Button size="lg" variant="outline" className="glass bg-white/[0.02] border-white/10 text-white rounded-2xl h-14 px-8 font-semibold text-lg">
          View all features
        </Button>
      </div>
    </section>
  );
}
