
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="glass-pill w-full max-w-4xl px-6 py-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-lg flex items-center justify-center shadow-lg">
            <span className="font-headline font-bold text-white text-xs">X</span>
          </div>
          <span className="font-headline font-bold tracking-tighter text-white text-xl">XTRACT</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <Link href="#home" className="hover:text-white transition-colors">Home</Link>
          <Link href="#about" className="hover:text-white transition-colors">About</Link>
          <Link href="#blog" className="hover:text-white transition-colors">Blog</Link>
          <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

        <Button variant="default" className="bg-white text-black hover:bg-neutral-200 rounded-full px-6 font-semibold">
          Book a call
        </Button>
      </nav>
    </div>
  );
}
