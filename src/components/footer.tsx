
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-white/5 bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 bg-white rounded flex items-center justify-center">
            <span className="font-bold text-black text-[10px]">D</span>
          </div>
          <span className="font-headline font-bold tracking-tighter text-white">DEVNEST SOLUTIONS</span>
        </div>
        
        <div className="flex items-center gap-8 text-sm text-white/40 font-medium">
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          <Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Twitter</Link>
          <Link href="/contact" className="hover:text-white transition-colors">LinkedIn</Link>
        </div>

        <div className="text-sm text-white/20">
          © 2024 DevNest Solutions Inc. Crafted with precision.
        </div>
      </div>
    </footer>
  );
}
