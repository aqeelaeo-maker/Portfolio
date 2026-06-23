import { motion } from 'motion/react';

const experiences = [
  {
    id: 1,
    role: 'Senior Full Stack Engineer',
    company: 'Tech Innovators Inc.',
    period: '2021 — Present',
    description: 'Leading the development of highly scalable microservices architecture. Spearheaded the migration from an aging monolith to a modern Node.js and React stack, dramatically improving performance metrics and developmental velocity.',
  },
  {
    id: 2,
    role: 'Software Engineer',
    company: 'Digital Solutions Agency',
    period: '2018 — 2021',
    description: 'Developed robust client-facing web applications. Implemented comprehensive CI/CD pipelines and automated testing protocols, which reduced overall deployment time by 60%.',
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'Creative Web Studio',
    period: '2016 — 2018',
    description: 'Engineered responsive, highly accessible, and interactive user interfaces using React and modern CSS architectures. Worked tightly with product designers to guarantee pixel-perfect translation of wireframes.',
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-12 bg-[#000000] border-t border-white/5 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-white mb-4">
            Professional <span className="text-neutral-500">Journey</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-8 md:p-10 rounded-[2rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-500"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white mb-2 group-hover:text-neutral-200 transition-colors">
                    {exp.role}
                  </h3>
                  <h4 className="text-lg text-neutral-400 font-medium">
                    {exp.company}
                  </h4>
                </div>
                <div className="mt-2 md:mt-0">
                  <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/10 bg-white/5 font-mono text-xs text-neutral-400 tracking-widest uppercase">
                    {exp.period}
                  </span>
                </div>
              </div>
              
              <p className="text-neutral-400 font-light leading-relaxed max-w-3xl mix-blend-plus-lighter">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
