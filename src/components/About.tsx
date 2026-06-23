import { motion } from 'motion/react';
import { Code2, Database, Layout, Server, Terminal, Cpu } from 'lucide-react';

const skills = [
  { name: 'Frontend', icon: <Layout className="w-5 h-5" />, items: ['React', 'Next.js', 'Vue', 'Tailwind', 'Framer'] },
  { name: 'Backend', icon: <Server className="w-5 h-5" />, items: ['Node.js', 'Express', 'Python', 'Go'] },
  { name: 'Database', icon: <Database className="w-5 h-5" />, items: ['PostgreSQL', 'MongoDB', 'Redis'] },
  { name: 'DevOps', icon: <Terminal className="w-5 h-5" />, items: ['Docker', 'AWS', 'CI/CD', 'Linux'] },
  { name: 'Languages', icon: <Code2 className="w-5 h-5" />, items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
  { name: 'Tools', icon: <Cpu className="w-5 h-5" />, items: ['Git', 'VS Code', 'Figma', 'Terminal'] },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-[#000000] border-t border-white/5 relative">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">
          
          {/* Left Column - Text */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-white mb-8">
                Engineering <span className="text-neutral-500">Excellence</span>
              </h2>
              
              <div className="space-y-6 text-neutral-400 font-light text-lg leading-relaxed mix-blend-plus-lighter">
                <p>
                  I am a software engineer focused on building robust, scalable applications. By bridging the gap between rigorous engineering and clean design, I create products that perform flawlessly.
                </p>
                <p>
                  My approach prioritizes clean architecture, type safety, and modern deployment strategies to ensure high availability and spectacular user experiences.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Bento Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative p-6 rounded-[1.5rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] rounded-full blur-3xl group-hover:bg-white/[0.04] transition-colors duration-500" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 rounded-xl bg-white/5 text-neutral-400 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {skill.icon}
                      </div>
                      <h3 className="font-semibold tracking-tight text-white">{skill.name}</h3>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <li key={item} className="px-3 py-1 text-xs text-neutral-400 font-mono border border-white/10 rounded-md bg-black/40">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
