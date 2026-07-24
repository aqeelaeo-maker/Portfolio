import { Github, Linkedin, Mail, Twitter, ArrowUp, Send } from 'lucide-react';
import { WhatsappIcon } from './Icons';

export default function Footer() {
  const whatsappUrl = "https://wa.me/923325059526?text=Hi%20Aqeel,%20I'd%20like%20to%20connect%20with%20you%20regarding%20a%20project.";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="py-24 px-6 md:px-12 bg-[#05070a] border-t border-white/10 relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Contact Banner Card */}
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl glass-panel border border-emerald-500/20 bg-gradient-to-br from-slate-900/90 to-emerald-950/20 mb-20 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-3">Get In Touch</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                Have a project in mind? <br />
                <span className="text-gradient-emerald">Let's connect today.</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed">
                Whether you need a full-stack web application, API architecture, or custom AI integration, I am available for new opportunities.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
              {/* WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-bold text-base shadow-xl shadow-emerald-500/25 transition-all duration-300"
              >
                <WhatsappIcon className="w-5 h-5 text-black" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* Email Button */}
              <a
                href="mailto:aqeelaeo@gmail.com"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white border border-white/10 hover:border-white/20 font-semibold text-base transition-all duration-300"
              >
                <Mail className="w-5 h-5 text-emerald-400" />
                <span>Send Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Navigation & Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5">
          
          {/* Brand & Email */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              AQEEL
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-slate-400">Senior Full Stack Engineer</span>
            <a href="mailto:aqeelaeo@gmail.com" className="text-xs font-mono text-emerald-400 hover:underline mt-1">
              aqeelaeo@gmail.com
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noreferrer" 
              title="WhatsApp" 
              className="p-3 rounded-2xl border border-white/10 bg-slate-900/80 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all duration-300 shadow-lg"
            >
              <WhatsappIcon className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/aqeelaeo-maker" 
              target="_blank" 
              rel="noreferrer" 
              title="GitHub" 
              className="p-3 rounded-2xl border border-white/10 bg-slate-900/80 text-slate-300 hover:bg-white hover:text-black transition-all duration-300 shadow-lg"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              title="LinkedIn" 
              className="p-3 rounded-2xl border border-white/10 bg-slate-900/80 text-slate-300 hover:bg-white hover:text-black transition-all duration-300 shadow-lg"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              title="Twitter" 
              className="p-3 rounded-2xl border border-white/10 bg-slate-900/80 text-slate-300 hover:bg-white hover:text-black transition-all duration-300 shadow-lg"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="mailto:aqeelaeo@gmail.com" 
              title="Email" 
              className="p-3 rounded-2xl border border-white/10 bg-slate-900/80 text-slate-300 hover:bg-white hover:text-black transition-all duration-300 shadow-lg"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-xs font-mono text-slate-400 hover:text-white hover:border-white/20 transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
          </button>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 uppercase tracking-widest">
          <p>© 2026 Aqeel. All rights reserved.</p>
          <p>Full Stack Architecture & Design</p>
        </div>

      </div>
    </footer>
  );
}
