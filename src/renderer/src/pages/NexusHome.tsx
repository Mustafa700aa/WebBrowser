import { Search, Mic } from 'lucide-react';
import { GlassBox, cn } from '../components/common/GlassBox';
<<<<<<< HEAD
import nexusLogo from '../assets/nexus-logo.jpeg';
=======
>>>>>>> 1fd61dbbb542982677fc7b7a637058427bdd7aef

export const NexusHome = () => {
    const sites = [
        { name: 'YouTube', icon: 'https://www.youtube.com/favicon.ico', color: 'bg-red-500' },
        { name: 'Reddit', icon: 'https://www.reddit.com/favicon.ico', color: 'bg-orange-600' },
        { name: 'Instagram', icon: 'https://www.instagram.com/favicon.ico', color: 'bg-pink-500' },
        { name: 'Wikipedia', icon: 'https://en.wikipedia.org/favicon.ico', color: 'bg-white' },
        { name: 'Gmail', icon: 'https://ssl.gstatic.com/ui/v1/icons/mail/images/2/favicon.ico', color: 'bg-red-400' },
        { name: 'Netflix', icon: 'https://www.netflix.com/favicon.ico', color: 'bg-red-700' },
    ];

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden bg-nexus-gradient">
            {/* Background elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-nexus-primary/10 blur-[130px] rounded-full animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nexus-secondary/10 blur-[130px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />

            {/* Logo Section */}
            <div className="flex flex-col items-center gap-6 mb-16 relative z-10">
                <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
<<<<<<< HEAD
                    <div className="w-44 h-44 relative group-hover:scale-105 transition-transform duration-500 rounded-full overflow-hidden border border-white/10 shadow-2xl bg-white flex items-center justify-center">
                        <img
                            src={nexusLogo}
                            alt="Nexus Logo"
                            className="w-full h-full object-cover scale-100"
                        />
                    </div>
                </div>
=======
                    <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(0,210,255,0.3)]">
                        <path d="M40 120L60 100M60 100L80 80M80 80L100 60M100 60L120 40" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.1"/>
                        <circle cx="45" cy="115" r="5" fill="#3a7bd5" className="animate-pulse" />
                        <circle cx="75" cy="105" r="6" fill="#00d2ff" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <circle cx="65" cy="75" r="5" fill="#3a7bd5" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
                        <circle cx="105" cy="65" r="6" fill="#00d2ff" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
                        <circle cx="115" cy="105" r="5" fill="#3a7bd5" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
                        <circle cx="125" cy="45" r="5" fill="#F4D03F" className="animate-pulse" style={{ animationDelay: '1s' }} />
                        <path d="M45 115C45 115 65 65 105 55C145 45 125 45 125 45" stroke="url(#nexus-grad)" strokeWidth="8" strokeLinecap="round" className="drop-shadow-lg" />
                        <path d="M45 115C45 115 115 115 115 105C115 95 105 65 105 65" stroke="url(#nexus-grad-2)" strokeWidth="8" strokeLinecap="round" className="drop-shadow-lg" />
                        <defs>
                            <linearGradient id="nexus-grad" x1="45" y1="115" x2="125" y2="45" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#3a7bd5" />
                                <stop offset="1" stopColor="#00d2ff" />
                            </linearGradient>
                            <linearGradient id="nexus-grad-2" x1="45" y1="115" x2="105" y2="65" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#3a7bd5" />
                                <stop offset="1" stopColor="#00d2ff" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                <h2 className="text-5xl font-black tracking-[0.2em] text-white italic">NEXUS</h2>
>>>>>>> 1fd61dbbb542982677fc7b7a637058427bdd7aef
            </div>

            {/* Search Section */}
            <div className="w-full max-w-2xl relative z-10 mb-16">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-white/10 via-nexus-primary/20 to-white/10 rounded-full blur-sm"></div>
                <div className="relative flex items-center bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full h-14 pr-2 pl-6 focus-within:border-nexus-primary/30 transition-all shadow-2xl">
                    <Search className="text-white/20 mr-4 shrink-0" size={20} />
<<<<<<< HEAD
                    <input
                        type="text"
=======
                    <input 
                        type="text" 
>>>>>>> 1fd61dbbb542982677fc7b7a637058427bdd7aef
                        placeholder="Search Nexus or enter a URL..."
                        className="flex-1 bg-transparent border-none outline-none text-white text-base placeholder:text-white/20"
                    />
                    <div className="flex items-center gap-4 px-4 border-l border-white/10 py-2">
                        <Mic size={20} className="text-white/20 hover:text-nexus-primary cursor-pointer transition-colors" />
<<<<<<< HEAD
                        <button className="bg-white/5 hover:bg-white/10 text-white/50 hover:text-white px-6 py-1.5 rounded-full text-sm font-bold border border-white/10 transition-all shadow-lg active:scale-95">Search</button>
=======
                        <button className="bg-white/5 hover:bg-white/10 text-white/50 hover:text-white px-6 py-1.5 rounded-full text-sm font-bold border border-white/10 transition-all shadow-lg active:scale-95">Go</button>
>>>>>>> 1fd61dbbb542982677fc7b7a637058427bdd7aef
                    </div>
                </div>
            </div>

            {/* Quick Links Section */}
            <div className="grid grid-cols-6 gap-8 relative z-10">
                {sites.map((site) => (
                    <div key={site.name} className="flex flex-col items-center gap-4 group cursor-pointer">
                        <div className="relative">
                            <div className="absolute -inset-2 bg-nexus-primary/0 group-hover:bg-nexus-primary/10 rounded-full blur-xl transition-all duration-500"></div>
                            <GlassBox className="w-20 h-20 rounded-[28px] flex items-center justify-center p-5 group-hover:scale-110 group-hover:border-nexus-primary/40 transition-all shadow-xl">
                                <div className={cn("w-full h-full rounded-full flex items-center justify-center text-sm font-bold text-nexus-bg", site.color)}>
                                    {site.name[0]}
                                </div>
                            </GlassBox>
                        </div>
                        <span className="text-sm font-medium text-white/40 group-hover:text-white transition-colors tracking-wide">{site.name}</span>
                    </div>
                ))}
            </div>

            {/* Floating Nodes Effect (CSS Only) */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-20 right-[10%] w-2 h-2 bg-nexus-primary rounded-full blur-sm animate-pulse" />
                <div className="absolute top-[60%] left-[5%] w-2 h-2 bg-nexus-secondary rounded-full blur-sm animate-pulse" />
                <div className="absolute bottom-20 right-[20%] w-2 h-2 bg-solar-gold rounded-full blur-sm animate-pulse" />
            </div>
        </div>
    );
};
