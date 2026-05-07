import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingDown, Users, Activity, Lightbulb, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockChartData = [
  { time: '00:00', usage: 120 }, { time: '04:00', usage: 80 },
  { time: '08:00', usage: 250 }, { time: '12:00', usage: 380 },
  { time: '16:00', usage: 350 }, { time: '20:00', usage: 420 },
  { time: '24:00', usage: 290 }
];

export default function Dashboard() {
  const [data, setData] = useState({
    consumption: 4280,
    predicted: 5100,
    savings: 18.4,
    activeRooms: 142,
    score: 86
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        consumption: prev.consumption + Math.floor(Math.random() * 10 - 5),
        activeRooms: prev.activeRooms + Math.floor(Math.random() * 3 - 1),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-display">Overview</h2>
          <p className="text-gray-400 mt-1">Real-time campus energy monitoring</p>
        </div>
        <div className="bg-[#00f0ff]/10 text-[#00f0ff] px-4 py-2 rounded-full text-sm font-bold flex items-center border border-[#00f0ff]/30">
          <Activity className="w-4 h-4 mr-2 animate-pulse" />
          LIVE PREDICTION ACTIVE
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric Cards */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-[#00f0ff]/10 rounded-xl">
              <Zap className="w-6 h-6 text-[#00f0ff]" />
            </div>
            <span className="text-sm font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-md flex items-center">
              <TrendingDown className="w-3 h-3 mr-1" /> 2.4%
            </span>
          </div>
          <p className="text-gray-400 text-sm font-medium">Total Consumption</p>
          <h3 className="text-3xl font-bold mt-1 neon-text-blue">{data.consumption} <span className="text-sm text-gray-500 font-normal">kWh</span></h3>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-[#00ff66]/10 rounded-xl">
              <Lightbulb className="w-6 h-6 text-[#00ff66]" />
            </div>
            <span className="text-sm font-medium text-[#00ff66] bg-[#00ff66]/10 px-2 py-1 rounded-md">Predicted</span>
          </div>
          <p className="text-gray-400 text-sm font-medium">Est. Energy Savings</p>
          <h3 className="text-3xl font-bold mt-1 neon-text-green">{data.savings}%</h3>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Users className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <p className="text-gray-400 text-sm font-medium">Active Rooms</p>
          <h3 className="text-3xl font-bold mt-1 text-purple-400">{data.activeRooms} <span className="text-sm text-gray-500 font-normal">/ 200</span></h3>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="glass-card p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-yellow-500/10 rounded-xl">
              <Activity className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
          <p className="text-gray-400 text-sm font-medium">Efficiency Score</p>
          <h3 className="text-3xl font-bold mt-1 text-yellow-400">{data.score} <span className="text-sm text-gray-500 font-normal">/ 100</span></h3>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card p-6 lg:col-span-2">
          <h3 className="text-xl font-bold mb-6 font-display">Energy Consumption Forecast</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#4b5563" fontSize={12} />
                <YAxis stroke="#4b5563" fontSize={12} />
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(16, 18, 27, 0.9)', borderColor: 'rgba(0, 240, 255, 0.3)', borderRadius: '8px' }}
                  itemStyle={{ color: '#00f0ff' }}
                />
                <Area type="monotone" dataKey="usage" stroke="#00f0ff" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6 font-display flex items-center">
            <AlertTriangle className="w-5 h-5 text-yellow-500 mr-2" />
            AI Alerts
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444] mr-3 shrink-0"></div>
              <div>
                <h4 className="text-sm font-bold text-red-400">High Usage Detected</h4>
                <p className="text-xs text-gray-400 mt-1">Block B AC usage unusually high for current temperature.</p>
              </div>
            </div>
            
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-start">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-yellow-500 shadow-[0_0_8px_#eab308] mr-3 shrink-0"></div>
              <div>
                <h4 className="text-sm font-bold text-yellow-400">Empty Room Active</h4>
                <p className="text-xs text-gray-400 mt-1">Lights active in empty Room 203. Auto-shutoff in 5m.</p>
              </div>
            </div>

            <div className="p-4 bg-[#00ff66]/10 border border-[#00ff66]/20 rounded-xl flex items-start">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-[#00ff66] shadow-[0_0_8px_#00ff66] mr-3 shrink-0"></div>
              <div>
                <h4 className="text-sm font-bold text-[#00ff66]">Optimization Success</h4>
                <p className="text-xs text-gray-400 mt-1">Saved 45kWh in Block A over the last 3 hours.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
