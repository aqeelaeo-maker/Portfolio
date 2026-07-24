import { motion } from 'motion/react';
import { Briefcase, Building2, Calendar, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Senior Full Stack Engineer',
    company: 'Tech Innovators Inc.',
    period: '2021 — Present',
    type: 'Full-time',
    description: 'Lead engineer directing full-stack architecture for high-scale web platforms. Spearheaded the migration from legacy monolithic systems to modular React/Node.js microservices, cutting response latencies by 45% and boosting system throughput.',
    highlights: [
      'Architected REST & GraphQL endpoints handling 5M+ monthly API calls.',
      'Mentored 6 junior/mid-level engineers on TypeScript standards & CI/CD best practices.',
      'Integrated real-time analytics dashboards using WebSockets and Redis.'
    ]
  },
  {
    id: 2,
    role: 'Software Engineer',
    company: 'Digital Solutions Agency',
    period: '2018 — 2021',
    type: 'Full-time',
    description: 'Designed and deployed bespoke web applications for global enterprise clients. Developed automated build pipelines and Dockerized development environments that reduced code deployment cycles by 60%.',
    highlights: [
      'Built custom e-commerce engines with Stripe & PayPal payment gateways.',
      'Achieved 99.8% unit test coverage across core payment processing modules.'
    ]
  },
  {
    id: 3,
    role: 'Frontend Web Developer',
    company: 'Creative Web Studio',
    period: '2016 — 2018',
    type: 'Contract',
    description: 'Delivered pixel-perfect, accessible user interfaces for SaaS startups and creative agency clients. Standardized component library systems in React and modern CSS.',
    highlights: [
      'Implemented design tokens and reusable design system component packages.',
      'Optimized Lighthouse performance scores from 65 to 98+ across 12 client sites.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 md:px-12 bg-[#07090e] border-t border-white/5 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-mono mb-4">
            <Briefcase className="w-3.5 h-3.5" /> CAREER TIMELINE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Professional <span className="text-gradient-emerald">Experience</span>
          </h2>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 rounded-3xl glass-panel glass-panel-hover"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 pb-6 border-b border-white/5">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">
                      {exp.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 font-medium text-sm">
                    <Building2 className="w-4 h-4 text-emerald-400" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <p className="text-slate-300 text-base leading-relaxed mb-6 font-normal">
                {exp.description}
              </p>

              {/* Bullet Highlights */}
              <div className="space-y-2.5">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1">Key Impact & Deliverables:</span>
                {exp.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
