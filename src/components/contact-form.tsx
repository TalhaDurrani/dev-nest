
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { GlassCard } from './ui/glass-card';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="apple-glass p-12 text-center max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[400px] rounded-3xl"
      >
        <div className="h-20 w-20 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6">
          <CheckCircle2 className="h-10 w-10 text-emerald-400" />
        </div>
        <h3 className="text-3xl font-bold text-white mb-4">Transmission Received</h3>
        <p className="text-white/50 mb-8 text-lg">Our engineering leads have been notified. Expect a response in your inbox within 12 hours.</p>
        <Button variant="outline" className="rounded-xl px-8" onClick={() => setStatus('idle')}>
          New Inquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="apple-glass p-10 space-y-6 rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Identity</label>
            <Input required placeholder="Full Name" className="bg-white/5 border-white/10 h-12 rounded-xl text-white placeholder:text-white/20 focus:ring-1 focus:ring-white/30 transition-all" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Electronic Mail</label>
            <Input required type="email" placeholder="email@company.com" className="bg-white/5 border-white/10 h-12 rounded-xl text-white placeholder:text-white/20 focus:ring-1 focus:ring-white/30 transition-all" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Inquiry Vector</label>
          <Select required>
            <SelectTrigger className="bg-white/5 border-white/10 h-12 rounded-xl text-white">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent className="bg-neutral-900 border-white/10 text-white">
              <SelectItem value="software">Custom Software</SelectItem>
              <SelectItem value="ai">AI & Automation</SelectItem>
              <SelectItem value="cloud">Cloud & Infrastructure</SelectItem>
              <SelectItem value="audit">Security Audit</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Mission Brief</label>
          <Textarea required placeholder="Describe the problem you need us to solve..." className="bg-white/5 border-white/10 min-h-[150px] rounded-xl text-white placeholder:text-white/20 focus:ring-1 focus:ring-white/30 transition-all" />
        </div>

        <Button 
          disabled={status === 'loading'}
          type="submit" 
          className="w-full h-14 bg-white text-black hover:bg-neutral-200 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all"
        >
          {status === 'loading' ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              Initialize Communication
              <Send className="w-5 h-5" />
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
}
