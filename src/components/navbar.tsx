'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="glass-pill w-full max-w-4xl px-4 md:px-6 py-3 flex items-center justify-between shadow-2xl border border-white/10"
      >
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <span className="font-headline font-bold text-black text-[10px]">DN</span>
          </div>
          <span className="font-headline font-bold tracking-tighter text-white text-lg md:text-xl">DEVNEST</span>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-[11px] uppercase font-bold tracking-[0.2em]">
          {navLinks.map((link) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`transition-colors relative py-1 ${pathname === link.href ? 'text-white' : 'text-white/40 hover:text-white'}`}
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

        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden sm:block">
            <Button variant="default" className="bg-white text-black hover:bg-neutral-200 rounded-full px-6 font-bold text-[11px] tracking-widest uppercase">
              Start A Build
            </Button>
          </Link>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black/95 border-white/10 backdrop-blur-2xl p-8 flex flex-col">
                <SheetTitle className="text-white font-headline font-bold tracking-tighter mb-8">DEVNEST</SheetTitle>
                <div className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-2xl font-bold transition-colors ${pathname === link.href ? 'text-white' : 'text-white/40'}`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pt-8 border-t border-white/10">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-white text-black hover:bg-neutral-200 rounded-xl py-6 font-bold text-lg">
                      Start A Build
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.nav>
    </div>
  );
}
