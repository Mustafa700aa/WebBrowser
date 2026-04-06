import { Search, RotateCcw, ArrowLeft, ArrowRight, Star, Settings } from 'lucide-react';

export const ControlBar = () => {
  return (
    <div className="h-12 border-b border-white/5 flex items-center px-4 gap-4 bg-nexus-bg/80 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <div className="p-1.5 hover:bg-white/5 rounded-full cursor-pointer text-white/40 hover:text-white transition-colors">
            <ArrowLeft size={16} />
        </div>
        <div className="p-1.5 hover:bg-white/5 rounded-full cursor-pointer text-white/40 hover:text-white transition-colors">
            <ArrowRight size={16} />
        </div>
        <div className="p-1.5 hover:bg-white/5 rounded-full cursor-pointer text-white/40 hover:text-white transition-colors">
            <RotateCcw size={16} />
        </div>
      </div>

      <div className="flex-1 relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-nexus-primary/50 transition-colors">
          <Search size={14} />
        </div>
        <input 
          type="text" 
          defaultValue="nexus://home"
          placeholder="Empty URL Bar"
          className="w-full bg-white/5 border border-white/10 rounded-full py-1.5 pl-10 pr-10 text-xs text-white/60 outline-none focus:border-nexus-primary/30 focus:bg-white/10 transition-all font-mono"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-solar-gold cursor-pointer transition-colors">
           <Star size={14} />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="p-1.5 hover:bg-white/5 rounded-full cursor-pointer text-white/40 hover:text-white transition-colors">
            <div className="w-4 h-4 rounded-sm border border-white/20 flex items-center justify-center text-[8px] font-bold">JS</div>
        </div>
        <div className="p-1.5 hover:bg-white/5 rounded-full cursor-pointer text-white/40 hover:text-white transition-colors">
            <Settings size={16} className="text-white/40" />
        </div>
        <div className="w-6 h-6 rounded-full overflow-hidden border border-white/10 cursor-pointer">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="profile" />
        </div>
      </div>
    </div>
  );
};

