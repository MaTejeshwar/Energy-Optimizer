import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building2, BarChart2, Brain, Trophy, Settings, LogOut, Zap } from 'lucide-react';

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/blocks', icon: Building2, label: 'Block Monitoring' },
  { path: '/analytics', icon: BarChart2, label: 'Analytics' },
  { path: '/insights', icon: Brain, label: 'AI Insights' },
  { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 h-full bg-[#090a0f]/80 backdrop-blur-2xl border-r border-white/5 flex flex-col pt-6 z-20">
      <div className="flex items-center px-6 mb-10">
        <Zap className="w-8 h-8 text-[#00f0ff] mr-3" />
        <h1 className="text-2xl font-bold font-display tracking-wider">
          VOLT<span className="text-[#00f0ff]">MIND</span>
        </h1>
      </div>
      
      <div className="px-4 mb-6">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Menu</div>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#00f0ff]' : ''}`} />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto px-4 pb-6 space-y-1">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Preferences</div>
        <Link to="/settings" className="nav-item">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </Link>
        <Link to="/login" className="nav-item hover:text-red-400">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </Link>
      </div>
    </div>
  );
}
