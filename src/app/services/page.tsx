
import { GlassCard } from '@/components/ui/glass-card';
import { Zap, Bot, Layers, Shield, Database, Cloud } from 'lucide-react';

const services = [
  {
    title: 'Custom Software Development',
    desc: 'Bespoke web and mobile applications designed for performance and user experience.',
    icon: Zap,
    features: ['Next.js & React Specialists', 'High-Performance Backend', 'Clean Architecture']
  },
  {
    title: 'Generative AI Systems',
    desc: 'Harness the power of LLMs to automate complex decision-making and content generation.',
    icon: Bot,
    features: ['Custom Prompt Engineering', 'Vector Database Integration', 'AI Agent Workflows']
  },
  {
    title: 'Enterprise Automation',
    desc: 'Connecting your business tools into a seamless, event-driven ecosystem.',
    icon: Layers,
    features: ['API Integrations', 'Legacy System Modernization', 'Workflow Optimization']
  },
  {
    title: 'Cybersecurity & Audits',
    desc: 'Fortifying your digital assets with advanced security protocols and regular audits.',
    icon: Shield,
    features: ['Penetration Testing', 'Identity Management', 'Compliance Ready']
  },
  {
    title: 'Data Engineering',
    desc: 'Building the pipelines that fuel your business intelligence and predictive modeling.',
    icon: Database,
    features: ['Real-time Analytics', 'ETL Pipelines', 'Big Data Scaling']
  },
  {
    title: 'DevOps & Cloud',
    desc: 'Automated deployment pipelines and global infrastructure management.',
    icon: Cloud,
    features: ['Kubernetes & Docker', 'Terraform (IaC)', 'CI/CD Pipelines']
  }
];

export default function ServicesPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-6xl md:text-8xl font-bold text-gradient mb-8">Our Capabilities.</h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto">
            Deep technical expertise across the entire modern stack. We don't just solve problems; we build advantages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <GlassCard key={idx} className="flex flex-col h-full">
              <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                <service.icon className="text-white w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 mb-8 flex-1">{service.desc}</p>
              <ul className="space-y-3">
                {service.features.map((f, i) => (
                  <li key={i} className="text-sm text-white/70 flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-white" />
                    {f}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
