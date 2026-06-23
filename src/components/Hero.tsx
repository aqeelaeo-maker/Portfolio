import { motion } from 'motion/react';
import { ArrowDownRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20 overflow-hidden bg-[#000000]">
      {/* Structural background */}
      <div className="absolute inset-0 z-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/30 backdrop-blur-md mb-12"
          >
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-xs font-mono text-neutral-400 font-medium">Available for new opportunities</span>
          </motion.div>

          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-10 group"
          >
            <div className="absolute inset-0 rounded-full bg-white/10 blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
            <img 
              src="https://github.com/aqeelaeo-maker.png" 
              alt="Aqeel" 
              className="relative w-28 h-28 md:w-32 md:h-32 rounded-full border border-white/10 object-cover grayscale-[20%] hover:grayscale-0 hover:scale-105 transition-all duration-700 shadow-2xl"
            />
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[7.5rem] font-semibold tracking-tighter mb-8 text-white leading-[1.1]"
          >
            Software <span className="text-neutral-500">Engineer</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl font-light mb-16 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6"
          >
            <span>Building robust digital experiences</span>
            <span className="hidden md:block w-1 h-1 rounded-full bg-neutral-700" />
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Global</span>
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4"
          >
            <a 
              href="#projects" 
              className="group flex flex-col items-center gap-4"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-full border border-neutral-800 bg-neutral-900/50 group-hover:bg-white group-hover:border-white group-hover:scale-110 transition-all duration-500">
                <ArrowDownRight className="w-5 h-5 text-neutral-400 group-hover:text-black transition-colors duration-500" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 group-hover:text-neutral-300 transition-colors">Explore</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
