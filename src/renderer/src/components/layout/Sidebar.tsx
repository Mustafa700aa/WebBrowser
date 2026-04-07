import { Home, Bookmark, History, Download, Puzzle, Settings, User } from 'lucide-react';
import { cn } from '../common/GlassBox'; // I'll refine the exports

const NavItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
  <div className={cn(
    "flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-300 rounded-xl group",
    active ? "bg-nexus-primary/20 text-nexus-primary border border-nexus-primary/30" : "text-white/60 hover:bg-white/5 hover:text-white"
  )}>
    <Icon size={20} className={cn("transition-transform duration-300 group-hover:scale-110", active && "text-nexus-primary")} />
    <span className="font-medium text-sm">{label}</span>
  </div>
);

export const Sidebar = () => {
  return (
    <aside className="w-64 h-full bg-black/20 backdrop-blur-xl border-r border-white/10 flex flex-col p-4 gap-2">
      <div className="flex items-center gap-3 px-4 py-6 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-nexus-primary to-nexus-secondary flex items-center justify-center font-bold text-white">N</div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent italic">NEXUS</h1>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        <NavItem icon={Home} label="Nexus Home" active />
        <NavItem icon={Bookmark} label="Bookmarks" />
        <NavItem icon={History} label="History" />
        <NavItem icon={Download} label="Downloads" />
        <NavItem icon={Puzzle} label="Extensions" />
        <NavItem icon={Settings} label="Settings" />
      </nav>

      <div className="mt-auto pt-4 border-t border-white/5">
        <NavItem icon={User} label="Profile" />
      </div>
    </aside>
  );
};
