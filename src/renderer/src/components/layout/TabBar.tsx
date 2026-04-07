import { Plus, X, Globe } from 'lucide-react';
import { cn } from '../common/GlassBox';

export const TabBar = () => {
    const tabs = [
        { id: '1', title: 'Nexus Home', url: 'nexus://home', active: true },
    ];

    return (
        <div className="flex items-center h-10 bg-black/40 border-b border-white/5 px-2 gap-1 overflow-x-auto no-scrollbar title-bar-drag">
            {tabs.map((tab) => (
                <div 
                    key={tab.id}
                    className={cn(
                        "flex items-center gap-2 px-3 py-1 h-8 min-w-[140px] max-w-[200px] rounded-t-lg transition-all cursor-pointer no-drag",
                        tab.active ? "bg-nexus-bg border-x border-t border-white/10 text-white" : "text-white/40 hover:bg-white/5 hover:text-white/60"
                    )}
                >
                    <Globe size={12} className={cn(tab.active ? "text-nexus-primary" : "text-white/20")} />
                    <span className="text-xs truncate flex-1 font-medium">{tab.title}</span>
                    <X size={12} className="hover:text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
            ))}
            <div className="p-1.5 hover:bg-white/10 rounded-full cursor-pointer text-white/40 hover:text-white no-drag">
                <Plus size={14} />
            </div>
        </div>
    );
};
