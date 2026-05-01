
import Link from 'next/link';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 px-4 border-t border-white/5 bg-black relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 bg-white rounded flex items-center justify-center">
                <span className="font-bold text-black text-[10px]">DN</span>
              </div>
              <span className="font-headline font-bold tracking-tighter text-white">DEVNEST</span>
            </div>
            <p className="text-white/40 max-w-xs leading-relaxed text-sm">
              Elite software craftsmanship for forward-thinking enterprises. We architect digital excellence from the ground up.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <Link key={i} href="#" className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/5">
                  <Icon className="w-4 h-4 text-white/40" />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white">Navigation</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Capabilities</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Inquiries</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white">Contact</h4>
            <ul className="space-y-4 text-sm text-white/40 font-mono">
              <li>hello@devnest.com</li>
              <li>+1 (555) 829-NEST</li>
              <li>HQ: Silicon Valley, CA</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[10px] text-white/20 uppercase tracking-[0.2em]">
            © 2024 DevNest Solutions Inc. All rights reserved.
          </div>
          <div className="flex gap-8 text-[10px] text-white/20 uppercase tracking-[0.2em]">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
