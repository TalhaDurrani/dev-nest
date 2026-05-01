
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Send } from 'lucide-react';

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
      <div className="glass p-12 text-center max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[400px] animate-in fade-in zoom-in duration-500">
        <div className="h-20 w-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
          <Send className="h-8 w-8 text-emerald-500" />
        </div>
        <h3 className="text-3xl font-bold text-white mb-4">Message Sent!</h3>
        <p className="text-white/60 mb-8">Our strategy team will review your requirements and reach out within 24 hours.</p>
        <Button variant="outline" className="rounded-xl" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <section id="contact" className="py-24 px-4 bg-accent/10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-gradient text-4xl md:text-5xl mb-4">Let's Build Something Great</h2>
          <p className="text-white/60">Ready to automate your success? Fill out the form below.</p>
        </div>

        <form onSubmit={handleSubmit} className="glass p-10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Full Name</label>
              <Input required placeholder="John Doe" className="glass bg-white/[0.02] border-white/10 h-12 rounded-xl text-white placeholder:text-white/20 focus:ring-blue-500/50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Email Address</label>
              <Input required type="email" placeholder="john@example.com" className="glass bg-white/[0.02] border-white/10 h-12 rounded-xl text-white placeholder:text-white/20 focus:ring-blue-500/50" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70 ml-1">Interested Service</label>
            <Select required>
              <SelectTrigger className="glass bg-white/[0.02] border-white/10 h-12 rounded-xl text-white">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent className="glass bg-neutral-900 border-white/10 text-white">
                <SelectItem value="workflow">Workflow Automation</SelectItem>
                <SelectItem value="bots">Task Bots</SelectItem>
                <SelectItem value="sales">Sales & Marketing</SelectItem>
                <SelectItem value="custom">Custom Project</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/70 ml-1">Project Details</label>
            <Textarea required placeholder="Tell us about your automation goals..." className="glass bg-white/[0.02] border-white/10 min-h-[150px] rounded-xl text-white placeholder:text-white/20 focus:ring-blue-500/50" />
          </div>

          <Button 
            disabled={status === 'loading'}
            type="submit" 
            className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all"
          >
            {status === 'loading' ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                Send Message
                <Send className="w-5 h-5" />
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
