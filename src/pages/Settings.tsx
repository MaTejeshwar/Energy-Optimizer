import { motion } from 'framer-motion';
import { Save } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-3xl font-bold font-display">System Configuration</h2>
        <p className="text-gray-400 mt-1">Manage AI thresholds and notification preferences</p>
      </div>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-card p-8">
        <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">AI Parameters</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Anomaly Detection Threshold</label>
            <input type="range" min="0" max="100" defaultValue="75" className="w-full accent-[#00f0ff]" />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Sensitive</span>
              <span>Balanced</span>
              <span>Strict</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Auto-Optimization Control</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input type="radio" name="auto" defaultChecked className="text-[#00f0ff] focus:ring-[#00f0ff] bg-transparent border-white/20" />
                <span>Manual Approval (Recommended)</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="radio" name="auto" className="text-[#00f0ff] focus:ring-[#00f0ff] bg-transparent border-white/20" />
                <span>Fully Autonomous</span>
              </label>
            </div>
          </div>
        </div>

        <h3 className="text-xl font-bold mt-10 mb-6 border-b border-white/10 pb-4">Alert Preferences</h3>
        <div className="space-y-4">
          <label className="flex items-center space-x-3">
            <input type="checkbox" defaultChecked className="rounded text-[#00f0ff] focus:ring-[#00f0ff] bg-transparent border-white/20" />
            <span>Notify on High Consumption Spikes</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" defaultChecked className="rounded text-[#00f0ff] focus:ring-[#00f0ff] bg-transparent border-white/20" />
            <span>Daily Savings Report Email</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" className="rounded text-[#00f0ff] focus:ring-[#00f0ff] bg-transparent border-white/20" />
            <span>SMS Alerts for Critical Events</span>
          </label>
        </div>

        <div className="mt-8 flex justify-end">
          <button className="bg-[#00f0ff] text-[#090a0f] px-6 py-2 rounded-xl text-sm font-bold flex items-center hover:bg-[#00f0ff]/90 transition-colors shadow-[0_0_15px_rgba(0,240,255,0.4)]">
            <Save className="w-4 h-4 mr-2" /> Save Configuration
          </button>
        </div>
      </motion.div>
    </div>
  );
}
