import { Bell, Search, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-20 bg-transparent border-b border-white/5 flex items-center justify-between px-8 z-10 sticky top-0 backdrop-blur-md">
      <div className="flex items-center w-96 relative">
        <Search className="w-5 h-5 text-gray-400 absolute left-3" />
        <input 
          type="text" 
          placeholder="Search for blocks, rooms, analytics..." 
          className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#00f0ff] transition-colors"
        />
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-[#00ff66] shadow-[0_0_8px_#00ff66] animate-pulse"></div>
          <span className="text-sm font-medium text-gray-300">System Online</span>
        </div>
        
        <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors group">
          <Bell className="w-6 h-6 text-gray-400 group-hover:text-white" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#090a0f]"></span>
        </button>

        <div className="flex items-center space-x-3 pl-4 border-l border-white/10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#aa3bff] p-[2px]">
            <div className="w-full h-full bg-[#090a0f] rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <div className="text-sm font-bold">Admin User</div>
            <div className="text-xs text-[#00f0ff]">Campus Director</div>
          </div>
        </div>
      </div>
    </header>
  );
}
