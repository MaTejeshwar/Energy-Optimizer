import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, AlertCircle, CheckCircle2 } from 'lucide-react';

const initialBlocks = [
  { id: 'A', name: 'Block A', usage: 1240, capacity: 50, occupied: 42, wasted: 12, rating: 92, status: 'Optimal' },
  { id: 'B', name: 'Block B', usage: 1850, capacity: 50, occupied: 48, wasted: 24, rating: 76, status: 'Warning' },
  { id: 'C', name: 'Block C', usage: 980, capacity: 50, occupied: 35, wasted: 5, rating: 96, status: 'Excellent' },
  { id: 'D', name: 'Block D', usage: 1420, capacity: 50, occupied: 40, wasted: 18, rating: 84, status: 'Good' },
];

export default function Blocks() {
  const [blocks, setBlocks] = useState(initialBlocks);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlocks(prev => prev.map(block => ({
        ...block,
        usage: block.usage + Math.floor(Math.random() * 20 - 10),
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Excellent': return 'text-[#00ff66] bg-[#00ff66]/10';
      case 'Optimal': return 'text-[#00f0ff] bg-[#00f0ff]/10';
      case 'Good': return 'text-yellow-400 bg-yellow-400/10';
      case 'Warning': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold font-display">Block Monitoring</h2>
        <p className="text-gray-400 mt-1">Live telemetry from all hostel blocks</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blocks.map((block, index) => (
          <motion.div 
            key={block.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{block.name}</h3>
                  <span className={`text-xs font-medium px-2 py-1 rounded-md mt-1 inline-block ${getStatusColor(block.status)}`}>
                    {block.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold neon-text-blue">{block.usage}W</div>
                <div className="text-xs text-gray-400">Current Load</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Occupancy</span>
                  <span className="font-bold">{block.occupied}/{block.capacity} Rooms</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${(block.occupied / block.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div>
                  <div className="text-gray-400 text-xs mb-1 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1 text-red-400" /> Wasted Energy
                  </div>
                  <div className="text-lg font-bold text-red-400">{block.wasted}%</div>
                </div>
                <div>
                  <div className="text-gray-400 text-xs mb-1 flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1 text-[#00ff66]" /> AI Rating
                  </div>
                  <div className="text-lg font-bold text-[#00ff66]">{block.rating}/100</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
