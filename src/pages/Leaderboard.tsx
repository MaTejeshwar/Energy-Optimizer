import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Star } from 'lucide-react';

const leaderboardData = [
  { rank: 1, block: 'Block C', score: 96, savings: '22%', icon: Trophy, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { rank: 2, block: 'Block A', score: 92, savings: '18%', icon: Medal, color: 'text-gray-300', bg: 'bg-gray-300/10' },
  { rank: 3, block: 'Block D', score: 84, savings: '12%', icon: Award, color: 'text-amber-600', bg: 'bg-amber-600/10' },
  { rank: 4, block: 'Block B', score: 76, savings: '5%', icon: Star, color: 'text-[#00f0ff]', bg: 'bg-[#00f0ff]/10' },
];

export default function Leaderboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-display">Gamification Leaderboard</h2>
          <p className="text-gray-400 mt-1">Encouraging energy efficiency through friendly competition</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Top 3 Podium */}
        <div className="md:col-span-3 flex justify-center items-end h-64 space-x-4 mb-4">
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="w-32 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-gray-300/10 flex items-center justify-center border-2 border-gray-300 mb-4 relative">
              <Medal className="w-8 h-8 text-gray-300" />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-300 rounded-full text-[#090a0f] font-bold flex items-center justify-center text-xs">2</div>
            </div>
            <div className="h-32 w-full bg-gradient-to-t from-gray-300/20 to-gray-300/5 rounded-t-xl border-t border-x border-gray-300/20 flex flex-col items-center pt-4">
              <span className="font-bold text-gray-300">Block A</span>
              <span className="text-2xl font-bold mt-2">92</span>
            </div>
          </motion.div>

          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-40 flex flex-col items-center z-10">
            <div className="w-20 h-20 rounded-full bg-yellow-400/10 flex items-center justify-center border-2 border-yellow-400 mb-4 relative shadow-[0_0_30px_rgba(250,204,21,0.3)]">
              <Trophy className="w-10 h-10 text-yellow-400" />
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-yellow-400 rounded-full text-[#090a0f] font-bold flex items-center justify-center text-sm">1</div>
            </div>
            <div className="h-40 w-full bg-gradient-to-t from-yellow-400/20 to-yellow-400/5 rounded-t-xl border-t border-x border-yellow-400/20 flex flex-col items-center pt-4">
              <span className="font-bold text-yellow-400">Block C</span>
              <span className="text-3xl font-bold mt-2 text-white">96</span>
            </div>
          </motion.div>

          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="w-32 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-amber-600/10 flex items-center justify-center border-2 border-amber-600 mb-4 relative">
              <Award className="w-8 h-8 text-amber-600" />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-600 rounded-full text-[#090a0f] font-bold flex items-center justify-center text-xs">3</div>
            </div>
            <div className="h-24 w-full bg-gradient-to-t from-amber-600/20 to-amber-600/5 rounded-t-xl border-t border-x border-amber-600/20 flex flex-col items-center pt-4">
              <span className="font-bold text-amber-600">Block D</span>
              <span className="text-2xl font-bold mt-2">84</span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Rank</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Block</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Eco Score</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Weekly Savings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {leaderboardData.map((item) => (
              <tr key={item.block} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${item.bg} ${item.color}`}>
                    {item.rank}
                  </div>
                </td>
                <td className="px-6 py-4 font-bold">{item.block}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-full bg-white/10 rounded-full h-2 mr-3 max-w-[100px]">
                      <div className={`h-2 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#00ff66]`} style={{ width: `${item.score}%` }}></div>
                    </div>
                    <span className="font-bold">{item.score}</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-[#00ff66]">
                  +{item.savings}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
