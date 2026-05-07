import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#090a0f] flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <div className="relative mb-8">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="w-24 h-24 rounded-full border-t-2 border-b-2 border-[#00f0ff] absolute top-0 left-0"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="w-24 h-24 rounded-full border-l-2 border-r-2 border-[#00ff66] absolute top-0 left-0"
          />
          <div className="w-24 h-24 flex items-center justify-center">
            <Zap className="w-10 h-10 text-[#00f0ff] drop-shadow-[0_0_15px_#00f0ff]" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold font-display tracking-widest mb-2">
          VOLT<span className="text-[#00f0ff]">MIND</span>
        </h1>
        <p className="text-gray-400 font-mono text-sm tracking-widest">INITIALIZING AI PROTOCOLS...</p>
        
        <div className="w-64 h-1 bg-white/10 rounded-full mt-6 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-[#00f0ff] to-[#aa3bff]"
          />
        </div>
      </motion.div>
    </div>
  );
}
