import { useState } from 'react';
import { motion } from 'motion/react';
import { Layout, Server, Database, Terminal, Code2, Cpu, CheckCircle, ShieldCheck, Zap } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Engineering',
    icon: <Layout className="w-5 h-5 text-emerald-400" />,
    description: 'Building ultra-responsive, accessible, and reactive user interfaces.',
    skills: ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'State Management']
  },
  {
    title: 'Backend & APIs',
    icon: <Server className="w-5 h-5 text-emerald-400" />,
    description: 'Architecting RESTful & GraphQL microservices with low latency.',
    skills: ['Node.js', 'Express.js', 'Python', 'Go', 'REST APIs', 'WebSockets']
  },
  {
    title: 'Databases & Storage',
    icon: <Database className="w-5 h-5 text-emerald-400" />,
    description: 'Designing performant relational and NoSQL database schemas.',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM', 'Drizzle', 'SQLite']
  },
  {
    title: 'Cloud & DevOps',
    icon: <Terminal className="w-5 h-5 text-emerald-400" />,
    description: 'Automating deployment pipelines and infrastructure scalability.',
    skills: ['Docker', 'AWS', 'Google Cloud', 'CI/CD Pipelines', 'Linux', 'Vite / Nginx']
  },
  {
    title: 'Core Languages',
    icon: <Code2 className="w-5 h-5 text-emerald-400" />,
    description: 'Writing strictly typed, maintainable, and self-documenting code.',
    skills: ['TypeScript', 'JavaScript ESNext', 'Python 3', 'Go', 'SQL', 'HTML5/CSS3']
  },
  {
    title: 'AI & Tools',
    icon: <Cpu className="w-5 h-5 text-emerald-400" />,
    description: 'Leveraging AI capabilities and modern developer tooling.',
    skills: ['Gemini API', 'OpenAI Integration', 'Git / GitHub', 'VS Code', 'Postman', 'Figma']
  }
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 bg-[#07090e] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-mono mb-4">
              <Zap className="w-3.5 h-3.5" /> PROFESSIONAL BACKGROUND
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Engineering <span className="text-gradient-emerald">Excellence</span>
            </h2>
          </div>
          <p className="max-w-md text-slate-300 font-normal text-base leading-relaxed">
            I bridge complex backend architecture with modern frontend experiences. Focused on clean code, automated workflows, and high availability.
          </p>
        </div>

        {/* Bio Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Clean Architecture</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Every project is constructed with modular design, strict TypeScript typing, and scalable folder structures ready for growth.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <Zap className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Performance First</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Optimized for fast cold-starts, minimal bundle sizes, efficient database query indexing, and instant UI interactions.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <CheckCircle className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Direct Communication</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Fast response times via WhatsApp and Email. Clear milestone reporting and collaborative problem solving from day one.
            </p>
          </div>
        </div>

        {/* Technical Skills Section */}
        <div id="skills" className="pt-8">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
            <span>Technical Capabilities</span>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">2026 Tech Stack</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, index) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-slate-800/80 border border-white/10">
                      {cat.icon}
                    </div>
                    <h4 className="font-bold text-lg text-white">{cat.title}</h4>
                  </div>
                  <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {cat.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-900/90 rounded-lg border border-white/10 hover:border-emerald-500/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
