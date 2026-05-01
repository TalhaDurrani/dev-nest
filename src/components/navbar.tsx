
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="glass-pill w-full max-w-4xl px-6 py-3 flex items-center justify-between shadow-2xl"
      >
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 bg-gradient-to-br from-white to-neutral-400 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <span className="font-headline font-bold text-black text-xs">D</span>
          </div>
          <span className="font-headline font-bold tracking-tighter text-white text-xl">DEVNEST</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`transition-colors relative py-1 ${pathname === link.href ? 'text-white' : 'text-white/50 hover:text-white'}`}
            >
              {link.name}
              {pathname === link.href && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-white"
                />
              )}
            </Link>
          ))}
        </div>

        <Button variant="default" className="bg-white text-black hover:bg-neutral-200 rounded-full px-6 font-semibold hidden sm:flex">
          Build With Us
        </Button>
      </motion.nav>
    </div>
  );
}
