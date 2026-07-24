import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { WhatsappIcon } from './Icons';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Professional WhatsApp link with target phone number
  const whatsappUrl = "https://wa.me/923325059526?text=Hi%20Aqeel,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.";

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#07090e]/80 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl shadow-black/50' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-black font-extrabold text-lg shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
              AQEEL
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </span>
            <span className="text-[10px] font-mono text-emerald-400/90 tracking-widest uppercase">
              Full Stack Engineer
            </span>
          </div>
        </a>
        
        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#about" className="text-slate-300 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-emerald-500 after:absolute after:bottom-0 after:left-0 after:transition-all">About</a>
          <a href="#skills" className="text-slate-300 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-emerald-500 after:absolute after:bottom-0 after:left-0 after:transition-all">Skills</a>
          <a href="#projects" className="text-slate-300 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-emerald-500 after:absolute after:bottom-0 after:left-0 after:transition-all">Projects</a>
          <a href="#experience" className="text-slate-300 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-emerald-500 after:absolute after:bottom-0 after:left-0 after:transition-all">Experience</a>
          <a href="#contact" className="text-slate-300 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-emerald-500 after:absolute after:bottom-0 after:left-0 after:transition-all">Contact</a>
        </nav>

        {/* Social & WhatsApp Action */}
        <div className="flex items-center gap-3">
          <a 
            href="https://github.com/aqeelaeo-maker" 
            target="_blank" 
            rel="noreferrer" 
            title="GitHub Profile"
            className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer" 
            title="LinkedIn Profile"
            className="hidden sm:flex p-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          {/* WhatsApp Primary Button */}
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:border-emerald-500/60 font-medium text-xs sm:text-sm transition-all duration-300 shadow-lg shadow-emerald-500/10 group"
          >
            <WhatsappIcon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">WhatsApp Chat</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>

      </div>
    </motion.header>
  );
}
