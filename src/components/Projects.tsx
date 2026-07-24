import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Sparkles, FolderGit2 } from 'lucide-react';
import { WhatsappIcon } from './Icons';

const projects = [
  {
    id: '01',
    category: 'Full Stack',
    title: 'Enterprise E-Commerce Engine',
    description: 'High-concurrency full-stack e-commerce system featuring real-time inventory synchronization, Stripe payment checkout, and an administrative metrics portal.',
    image: 'https://picsum.photos/seed/ecommerce2026/800/600',
    tech: ['Next.js 15', 'TypeScript', 'Stripe API', 'Prisma', 'PostgreSQL', 'Tailwind'],
    liveUrl: 'https://github.com/aqeelaeo-maker',
    githubUrl: 'https://github.com/aqeelaeo-maker'
  },
  {
    id: '02',
    category: 'AI & SaaS',
    title: 'AI Content Generation Suite',
    description: 'Production SaaS platform utilizing Gemini AI models for multi-channel content creation, automated SEO optimization, and intelligent prompt templates.',
    image: 'https://picsum.photos/seed/aisaas2026/800/600',
    tech: ['React 19', 'Gemini API', 'Node.js', 'Express', 'MongoDB', 'Redis'],
    liveUrl: 'https://github.com/aqeelaeo-maker',
    githubUrl: 'https://github.com/aqeelaeo-maker'
  },
  {
    id: '03',
    category: 'Real-Time',
    title: 'Collaborative Workspace Platform',
    description: 'Real-time multi-user document editor with presence tracking, live cursor streaming via WebSockets, and encrypted team channel communication.',
    image: 'https://picsum.photos/seed/realtime2026/800/600',
    tech: ['React', 'WebSockets', 'Node.js', 'Redis Pub/Sub', 'Tailwind CSS'],
    liveUrl: 'https://github.com/aqeelaeo-maker',
    githubUrl: 'https://github.com/aqeelaeo-maker'
  },
  {
    id: '04',
    category: 'Full Stack',
    title: 'Financial Portfolio Tracker',
    description: 'Real-time crypto and equity analytics dashboard with live market data feeds, custom alert triggers, and interactive performance charts.',
    image: 'https://picsum.photos/seed/fintech2026/800/600',
    tech: ['Next.js', 'TypeScript', 'Recharts', 'PostgreSQL', 'Docker'],
    liveUrl: 'https://github.com/aqeelaeo-maker',
    githubUrl: 'https://github.com/aqeelaeo-maker'
  }
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');
  const categories = ['All', 'Full Stack', 'AI & SaaS', 'Real-Time'];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-28 px-6 md:px-12 bg-[#07090e] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-mono mb-4">
              <FolderGit2 className="w-3.5 h-3.5" /> FEATURED PORTFOLIO
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Featured <span className="text-gradient-emerald">Projects</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl glass-panel">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  activeTab === cat
                    ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col p-4 rounded-3xl glass-panel glass-panel-hover"
            >
              {/* Thumbnail Image */}
              <div className="relative overflow-hidden rounded-2xl bg-slate-900 aspect-[16/10] mb-6">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md border border-white/10 text-[11px] font-mono font-medium text-emerald-400">
                  {project.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-2 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                      Project #{project.id}
                    </span>
                    <div className="flex items-center gap-3">
                      <a 
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="GitHub Code"
                        className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a 
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="Live Demo"
                        className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-white/5 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Inquiry CTA on WhatsApp */}
                  <a 
                    href={`https://wa.me/923325059526?text=Hi%20Aqeel,%20I%20am%20interested%20in%20a%20project%20similar%20to%20${encodeURIComponent(project.title)}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-400 font-semibold text-xs transition-all duration-300"
                  >
                    <WhatsappIcon className="w-3.5 h-3.5" />
                    <span>Inquire About Similar Build on WhatsApp</span>
                  </a>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
