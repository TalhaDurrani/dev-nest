
import { Search, PenTool, Braces, Rocket } from 'lucide-react';

const steps = [
  {
    title: 'Discovery',
    icon: Search,
    description: 'We audit your current tech stack and identify high-impact automation targets.'
  },
  {
    title: 'Architecture',
    icon: PenTool,
    description: 'Designing a bespoke blueprint for your automated data flows and logic.'
  },
  {
    title: 'AI Development',
    icon: Braces,
    description: 'Engineering the custom agents and LLM-powered workflows for your specific domain.',
    isCode: true
  },
  {
    title: 'Deployment',
    icon: Rocket,
    description: 'Launching your systems into production with 24/7 monitoring and scaling.'
  }
];

export default function ProcessFlow() {
  return (
    <section className="py-24 px-4 bg-secondary/30 relative">
      <div className="absolute inset-0 glow-green opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-gradient text-4xl md:text-5xl mb-8">Refined Engineering Process</h2>
            <div className="space-y-12">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div className="h-12 w-12 rounded-full glass bg-white/5 flex items-center justify-center shrink-0 border-white/10 group-hover:bg-blue-500/20 group-hover:border-blue-500/40 transition-colors">
                      <step.icon className="w-5 h-5 text-white" />
                    </div>
                    {idx < steps.length - 1 && <div className="w-px h-full bg-gradient-to-b from-white/10 to-transparent mt-2" />}
                  </div>
                  <div className="pb-8">
                    <h4 className="text-xl font-semibold mb-2 text-white">{step.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed max-w-md">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-1 rounded-3xl border-white/10 overflow-hidden shadow-2xl">
            <div className="bg-[#0d1117] p-6 font-mono text-sm leading-relaxed h-[400px] overflow-y-auto custom-scrollbar">
              <div className="flex gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-red-500/50" />
                <div className="h-3 w-3 rounded-full bg-amber-500/50" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/50" />
              </div>
              <p><span className="code-keyword">import</span> xtract_core <span className="code-keyword">as</span> xc</p>
              <p><span className="code-keyword">from</span> agents <span className="code-keyword">import</span> LeadProcessor</p>
              <br />
              <p><span className="code-comment"># Initialize AI Agent</span></p>
              <p>agent = LeadProcessor(model=<span className="code-string">&quot;xtract-ultra&quot;</span>)</p>
              <br />
              <p><span className="code-keyword">def</span> <span className="code-func">on_new_lead</span>(data):</p>
              <p>&nbsp;&nbsp;analysis = agent.evaluate(data)</p>
              <p>&nbsp;&nbsp;<span className="code-keyword">if</span> analysis.score &gt; <span className="code-string">0.85</span>:</p>
              <p>&nbsp;&nbsp;&nbsp;&nbsp;xc.crm.push(data)</p>
              <p>&nbsp;&nbsp;&nbsp;&nbsp;xc.notify(<span className="code-string">&quot;Sales Team&quot;</span>, <span className="code-string">f&quot;High priority lead: &#123;data.name&#125;&quot;</span>)</p>
              <br />
              <p><span className="code-comment"># Start the automated pipeline</span></p>
              <p>xc.engine.run(callback=on_new_lead)</p>
              <br />
              <p className="animate-pulse"><span className="code-func">&gt; Running xtract_pipeline_v2.1...</span></p>
              <p className="text-emerald-400/80"><span className="code-func">&gt; Sync complete. 124 leads processed.</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
