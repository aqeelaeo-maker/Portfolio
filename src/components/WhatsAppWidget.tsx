import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, MessageCircle } from 'lucide-react';
import { WhatsappIcon } from './Icons';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("Hi Aqeel! I visited your portfolio and would like to connect regarding a project.");

  const quickPrompts = [
    "Hi Aqeel! I'm interested in building a web application.",
    "Hello! Are you available for freelance/contract work?",
    "Hi! Let's discuss a full-stack developer role."
  ];

  const handleSend = () => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/923325059526?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 text-black shadow-2xl shadow-emerald-500/50 hover:bg-emerald-400 transition-all duration-300 focus:outline-none group"
        aria-label="Open WhatsApp Chat"
      >
        <div className="absolute -inset-1 rounded-full bg-emerald-400 opacity-40 animate-ping pointer-events-none" />
        {isOpen ? (
          <X className="w-6 h-6 text-black relative z-10" />
        ) : (
          <WhatsappIcon className="w-7 h-7 text-black relative z-10" />
        )}
      </motion.button>

      {/* Quick Chat Popup Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-20 right-0 w-[90vw] sm:w-[380px] rounded-3xl glass-panel border border-emerald-500/30 shadow-2xl shadow-black/80 overflow-hidden bg-[#0a0e17]/95 backdrop-blur-2xl"
          >
            {/* Popup Header */}
            <div className="p-5 bg-gradient-to-r from-emerald-900/60 to-slate-900 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img 
                    src="https://github.com/aqeelaeo-maker.png" 
                    alt="Aqeel" 
                    className="w-10 h-10 rounded-full border border-emerald-400 object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-black" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    Aqeel
                    <span className="text-[10px] font-mono text-emerald-400 font-normal bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">Online</span>
                  </h4>
                  <p className="text-xs text-slate-400">Full Stack Engineer</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Popup Body */}
            <div className="p-5 space-y-4">
              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/20 text-xs text-emerald-200 leading-relaxed flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Typically responds on WhatsApp within an hour. Send a quick inquiry below!</span>
              </div>

              {/* Quick Prompt Selection */}
              <div>
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2">Quick Messages:</label>
                <div className="space-y-1.5">
                  {quickPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setMessage(prompt)}
                      className="w-full text-left p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/5 hover:border-emerald-500/30 text-xs text-slate-300 transition-all truncate"
                    >
                      "{prompt}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Message Textarea */}
              <div>
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Your Message:</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                  placeholder="Type your message..."
                />
              </div>

              {/* Send Button */}
              <button
                onClick={handleSend}
                className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all duration-300"
              >
                <WhatsappIcon className="w-4 h-4 text-black" />
                <span>Start WhatsApp Chat</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Popup Footer */}
            <div className="px-5 py-2.5 bg-black/40 border-t border-white/5 text-center">
              <span className="text-[10px] font-mono text-slate-500">Direct WhatsApp Integration</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
