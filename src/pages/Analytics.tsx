import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Calendar, Download, Filter } from 'lucide-react';

const weeklyData = [
  { day: 'Mon', actual: 4000, predicted: 4200 },
  { day: 'Tue', actual: 3800, predicted: 3900 },
  { day: 'Wed', actual: 4200, predicted: 4000 },
  { day: 'Thu', actual: 3900, predicted: 4100 },
  { day: 'Fri', actual: 4500, predicted: 4600 },
  { day: 'Sat', actual: 4800, predicted: 4900 },
  { day: 'Sun', actual: 4300, predicted: 4500 },
];

const savingsData = [
  { month: 'Jan', savings: 120 },
  { month: 'Feb', savings: 145 },
  { month: 'Mar', savings: 160 },
  { month: 'Apr', savings: 190 },
  { month: 'May', savings: 210 },
  { month: 'Jun', savings: 240 },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-display">Analytics Hub</h2>
          <p className="text-gray-400 mt-1">Deep dive into consumption patterns</p>
        </div>
        <div className="flex space-x-3">
          <button className="glass-card px-4 py-2 flex items-center text-sm font-medium hover:bg-white/10">
            <Calendar className="w-4 h-4 mr-2" /> This Week
          </button>
          <button className="glass-card px-4 py-2 flex items-center text-sm font-medium hover:bg-white/10">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
          <button className="bg-[#00f0ff] text-[#090a0f] px-4 py-2 rounded-xl text-sm font-bold flex items-center hover:bg-[#00f0ff]/90 transition-colors shadow-[0_0_15px_rgba(0,240,255,0.4)]">
            <Download className="w-4 h-4 mr-2" /> Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6 font-display">Weekly Usage vs Prediction</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="day" stroke="#4b5563" fontSize={12} />
                <YAxis stroke="#4b5563" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(16, 18, 27, 0.9)', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="actual" fill="#00f0ff" radius={[4, 4, 0, 0]} name="Actual Usage" />
                <Bar dataKey="predicted" fill="#1f2937" radius={[4, 4, 0, 0]} name="AI Prediction" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6 font-display">Cumulative Energy Savings ($)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={savingsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="month" stroke="#4b5563" fontSize={12} />
                <YAxis stroke="#4b5563" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(16, 18, 27, 0.9)', borderColor: 'rgba(0, 255, 102, 0.3)', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="savings" stroke="#00ff66" strokeWidth={4} dot={{ r: 6, fill: '#090a0f', stroke: '#00ff66', strokeWidth: 2 }} name="Savings" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="glass-card p-6">
        <h3 className="text-xl font-bold mb-4 font-display">Environmental Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="text-gray-400 text-sm mb-2">CO2 Emissions Reduced</div>
            <div className="text-2xl font-bold neon-text-green">1,240 kg</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="text-gray-400 text-sm mb-2">Equivalent Trees Planted</div>
            <div className="text-2xl font-bold neon-text-blue">54 Trees</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <div className="text-gray-400 text-sm mb-2">Carbon Footprint Reduction</div>
            <div className="text-2xl font-bold text-purple-400">18.5%</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
