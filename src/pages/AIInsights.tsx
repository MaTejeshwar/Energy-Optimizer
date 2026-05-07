import { motion } from 'framer-motion';
import { Brain, Cpu, Lightbulb, TrendingDown, Clock, Zap } from 'lucide-react';

export default function AIInsights() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-display">AI Insights & Predictions</h2>
          <p className="text-gray-400 mt-1">Smart recommendations based on historical usage data</p>
        </div>
        <div className="bg-[#aa3bff]/10 text-[#aa3bff] px-4 py-2 rounded-full text-sm font-bold flex items-center border border-[#aa3bff]/30">
          <Brain className="w-4 h-4 mr-2 animate-pulse" />
          NEURAL ENGINE ACTIVE
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-card p-6 border-[#aa3bff]/20 shadow-[0_0_30px_rgba(170,59,255,0.05)]">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#aa3bff]/10 flex items-center justify-center mr-4">
              <Cpu className="w-5 h-5 text-[#aa3bff]" />
            </div>
            <h3 className="text-xl font-bold font-display">Smart Recommendations</h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <Lightbulb className="w-5 h-5 text-yellow-400 mr-3" />
                  <h4 className="font-bold">Automated Lighting Control</h4>
                </div>
                <span className="text-xs bg-[#00ff66]/10 text-[#00ff66] px-2 py-1 rounded-md">High Impact</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">
                Implementing motion-sensor lighting in Block C corridors can save an estimated 14% of daily usage. The AI model has detected 6 hours of unnecessary lighting per night.
              </p>
              <button className="mt-3 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-colors">
                Apply Policy
              </button>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-[#00f0ff] mr-3" />
                  <h4 className="font-bold">Peak Load Shifting</h4>
                </div>
                <span className="text-xs bg-yellow-400/10 text-yellow-400 px-2 py-1 rounded-md">Medium Impact</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">
                Shift water heater scheduling in Block A & B to off-peak hours (2 AM - 5 AM). This will reduce the peak grid load by 8% and lower costs.
              </p>
              <button className="mt-3 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-colors">
                Schedule Job
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="glass-card p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f0ff]/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="flex items-center mb-6 relative">
            <div className="w-10 h-10 rounded-xl bg-[#00f0ff]/10 flex items-center justify-center mr-4">
              <TrendingDown className="w-5 h-5 text-[#00f0ff]" />
            </div>
            <h3 className="text-xl font-bold font-display">Predictive Forecasting</h3>
          </div>

          <div className="space-y-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#090a0f]/50 p-4 rounded-xl border border-white/5">
                <div className="text-gray-400 text-xs mb-1">Estimated Next Month Savings</div>
                <div className="text-2xl font-bold neon-text-blue">1,250 kWh</div>
              </div>
              <div className="bg-[#090a0f]/50 p-4 rounded-xl border border-white/5">
                <div className="text-gray-400 text-xs mb-1">Predicted Peak Usage Day</div>
                <div className="text-2xl font-bold text-white">Thursday</div>
              </div>
            </div>

            <div className="p-5 border border-white/10 rounded-xl bg-gradient-to-br from-white/5 to-transparent">
              <h4 className="font-bold mb-2 flex items-center">
                <Zap className="w-4 h-4 text-yellow-400 mr-2" />
                Appliance Level Detection
              </h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                The neural network has identified an anomaly in <strong className="text-white">Block B, Room 104</strong>. The signature matches an unauthorized high-wattage appliance (likely a heater). Power signature is 300% above the room average.
              </p>
              <div className="mt-4 flex space-x-3">
                <button className="bg-red-500/20 text-red-400 hover:bg-red-500/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-red-500/20">
                  Send Warning
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Ignore
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
