import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory, secure payments, and an intuitive admin dashboard.',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
    tech: ['Next.js', 'TypeScript', 'Stripe', 'Prisma', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: 'https://github.com/aqeelaeo-maker'
  },
  {
    id: '02',
    title: 'AI Content Generator',
    description: 'SaaS application leveraging OpenAI to generate marketing copy, blog posts, and social media content.',
    image: 'https://picsum.photos/seed/ai/800/600',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI'],
    liveUrl: '#',
    githubUrl: 'https://github.com/aqeelaeo-maker'
  },
  {
    id: '03',
    title: 'Real-time Collaboration Tool',
    description: 'A workspace for teams to collaborate on documents in real-time with live cursors and chat.',
    image: 'https://picsum.photos/seed/collab/800/600',
    tech: ['Vue.js', 'Socket.io', 'Redis', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: 'https://github.com/aqeelaeo-maker'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 bg-[#000000] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter text-white mb-6">
            Selected Work
          </h2>
          <p className="max-w-xl text-neutral-400 font-light text-lg">
            A curated collection of web applications focused on performance, highly functional UI, and scalable architecture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col p-2 rounded-[2rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-500 ${index === 2 ? 'md:col-span-2 md:flex-row' : ''}`}
            >
              {/* Image Container */}
              <div className={`relative overflow-hidden rounded-[1.5rem] bg-neutral-900 ${index === 2 ? 'md:w-1/2 aspect-video' : 'w-full aspect-[4/3]'} mb-6 md:mb-0`}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 group-hover:rotate-1 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                />
              </div>

              {/* Content Container */}
              <div className={`flex flex-col justify-center p-6 md:p-8 ${index === 2 ? 'md:w-1/2' : ''}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="font-mono text-neutral-500 text-xs tracking-widest uppercase">
                    Project {project.id}
                  </div>
                  <div className="flex items-center gap-4">
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-neutral-500 hover:text-white transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-neutral-500 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4">
                  {project.title}
                </h3>
                <p className="text-neutral-400 font-light leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-3 py-1 rounded-md border border-white/10 text-xs font-mono text-neutral-400 bg-black/50 backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
