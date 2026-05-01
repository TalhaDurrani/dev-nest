'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-20 md:pb-20 overflow-hidden flex flex-col items-center justify-center text-center px-4 min-h-[85vh]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-blue-500/10 via-transparent to-transparent -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <div className="glass-pill py-1.5 px-4 text-[10px] md:text-xs font-bold tracking-widest text-white/60 border-white/10 whitespace-nowrap">
          EST. 2024 • BOUTIQUE SOFTWARE CRAFTSMANSHIP
        </div>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-gradient max-w-6xl font-bold leading-[1.1] md:leading-[1] mb-8"
      >
        We build what others can't.
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-base md:text-2xl text-white/50 max-w-2xl mb-12 leading-relaxed px-2"
      >
        DevNest is an elite engineering collective building high-stakes digital products, intelligent AI systems, and robust cloud ecosystems.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full sm:w-auto px-4 sm:px-0"
      >
        <Link href="/contact" className="w-full sm:w-auto">
          <Button size="lg" className="w-full sm:w-auto bg-white text-black hover:bg-neutral-200 rounded-full h-14 px-10 font-bold text-lg flex items-center justify-center gap-2">
            Initialize Project <ChevronRight className="w-5 h-5" />
          </Button>
        </Link>
        <Link href="/portfolio" className="w-full sm:w-auto">
          <Button size="lg" variant="ghost" className="w-full sm:w-auto text-white/60 hover:text-white transition-colors h-14 font-semibold text-lg">
            Browse our work
          </Button>
        </Link>
      </motion.div>

      {/* Background Decorators - Scaled down for mobile */}
      <div className="absolute top-1/4 -left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 -right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none -z-10" />
    </section>
  );
}
