import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 bg-black/50 backdrop-blur-md border-b border-white/5"
    >
      <div className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
        AQEEL<span className="text-neutral-500 w-1.5 h-1.5 rounded-full bg-emerald-500 block mb-1"></span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
        <a href="#about" className="text-neutral-400 hover:text-white transition-colors">About</a>
        <a href="#projects" className="text-neutral-400 hover:text-white transition-colors">Projects</a>
        <a href="#experience" className="text-neutral-400 hover:text-white transition-colors">Experience</a>
      </div>

      <div className="flex items-center gap-5">
        <a href="https://github.com/aqeelaeo-maker" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-white transition-colors">
          <Github className="w-4 h-4" />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-white transition-colors">
          <Linkedin className="w-4 h-4" />
        </a>
        <a href="mailto:aqeelaeo@gmail.com" className="text-neutral-400 hover:text-white transition-colors">
          <Mail className="w-4 h-4" />
        </a>
      </div>
    </motion.nav>
  );
}
