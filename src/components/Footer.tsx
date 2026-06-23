import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 px-6 md:px-12 bg-[#000000] border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        <div className="flex flex-col gap-4 text-center md:text-left">
          <h2 className="text-3xl font-semibold tracking-tighter text-white">
            Let's build something <span className="text-neutral-500">together.</span>
          </h2>
          <a href="mailto:aqeelaeo@gmail.com" className="text-neutral-500 font-mono text-sm tracking-widest uppercase hover:text-white transition-colors duration-300">
            aqeelaeo@gmail.com
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/aqeelaeo-maker" target="_blank" rel="noreferrer" className="p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="mailto:aqeelaeo@gmail.com" className="p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
            <Mail className="w-5 h-5" />
          </a>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-600 uppercase tracking-widest">
        <p>© 2026 Aqeel</p>
        <p>Engineered with Precision</p>
      </div>
    </footer>
  );
}
