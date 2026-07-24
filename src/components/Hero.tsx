import { motion } from 'motion/react';
import { ArrowDownRight, MapPin, Sparkles, Code2, CheckCircle2, Send, ExternalLink } from 'lucide-react';
import { WhatsappIcon } from './Icons';

export default function Hero() {
  const whatsappUrl = "https://wa.me/923325059526?text=Hello%20Aqeel,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20full-stack%20project.";

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20 overflow-hidden bg-[#07090e]">
      
      {/* Background Gradients & Grids */}
      <div className="absolute inset-0 z-0 bg-line-grid opacity-60" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-950/30 backdrop-blur-md mb-8 shadow-inner"
          >
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </div>
            <span className="text-xs font-mono text-emerald-300 font-semibold tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              AVAILABLE FOR 2026 CONTRACTS & FULL-TIME ROLES
            </span>
          </motion.div>

          {/* Profile Card & Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-8 group"
          >
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 to-blue-600 opacity-30 group-hover:opacity-70 blur-md transition duration-700" />
            <div className="relative flex items-center gap-4 p-2 pl-3 pr-5 rounded-full border border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-2xl">
              <img 
                src="https://github.com/aqeelaeo-maker.png" 
                alt="Aqeel" 
                className="w-16 h-16 rounded-full object-cover border border-emerald-500/40 shadow-md"
              />
              <div className="text-left">
                <h2 className="text-lg font-bold text-white flex items-center gap-1.5">
                  Aqeel
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                </h2>
                <p className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-emerald-400" /> Full Stack Developer
                </p>
              </div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 text-white leading-[1.08] max-w-5xl"
          >
            Crafting Scalable <br />
            <span className="text-gradient-emerald">Full Stack Applications</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl font-normal mb-10 leading-relaxed"
          >
            Specializing in modern web architectures, React/Next.js systems, Node.js microservices, and seamless API integrations with enterprise reliability.
          </motion.p>
          
          {/* Action Buttons including WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            {/* Direct WhatsApp Action Button */}
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-3 px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-bold text-base shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <WhatsappIcon className="w-5 h-5 text-black" />
              <span>Connect on WhatsApp</span>
            </a>

            {/* Explore Projects Button */}
            <a 
              href="#projects" 
              className="flex items-center gap-2 px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white border border-white/10 hover:border-white/20 font-semibold text-base transition-all duration-300"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="w-5 h-5 text-slate-400" />
            </a>

            {/* Email CTA */}
            <a 
              href="mailto:aqeelaeo@gmail.com" 
              className="flex items-center gap-2 px-5 py-4 rounded-2xl text-slate-400 hover:text-white font-medium text-sm transition-colors"
            >
              <Send className="w-4 h-4 text-emerald-400" />
              <span>aqeelaeo@gmail.com</span>
            </a>
          </motion.div>

          {/* Key Metrics Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl p-6 rounded-3xl glass-panel border border-white/10"
          >
            <div className="flex flex-col items-center p-3 border-r border-white/5 last:border-0">
              <span className="text-3xl font-extrabold text-white">5+</span>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">Years Experience</span>
            </div>
            <div className="flex flex-col items-center p-3 border-r border-white/5 last:border-0">
              <span className="text-3xl font-extrabold text-emerald-400">25+</span>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">Projects Shipped</span>
            </div>
            <div className="flex flex-col items-center p-3 border-r border-white/5 last:border-0">
              <span className="text-3xl font-extrabold text-white">99.9%</span>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">Uptime & Reliability</span>
            </div>
            <div className="flex flex-col items-center p-3">
              <span className="text-3xl font-extrabold text-emerald-400">2026</span>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">Tech Stack</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
