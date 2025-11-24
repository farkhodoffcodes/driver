import React from 'react';
import { Home, LayoutGrid, Phone, Music, Settings, Wind, Thermometer, Volume2, Mic } from 'lucide-react';

interface BottomDockProps {
  onAssistantClick: () => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({ onAssistantClick }) => {
  return (
    <div className="h-20 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 flex items-center justify-between px-10 relative z-50">
       {/* Left: Seat/Climate */}
       <div className="flex items-center gap-8 text-slate-400">
           <button className="hover:text-white transition-colors"><img src="https://cdn-icons-png.flaticon.com/512/2087/2087649.png" className="w-6 h-6 opacity-60 invert" alt="Seat Heat" /></button>
           <button className="hover:text-white transition-colors"><Wind size={20} /></button>
           <div className="flex items-center gap-2 text-slate-300 font-medium cursor-pointer hover:text-white">
               <span className="text-xl text-blue-400">&lt;</span>
               <span className="text-2xl font-light">24°</span>
               <span className="text-xl text-red-400">&gt;</span>
           </div>
           <button className="hover:text-white transition-colors"><img src="https://cdn-icons-png.flaticon.com/512/2087/2087649.png" className="w-6 h-6 opacity-60 invert scale-x-[-1]" alt="Seat Heat" /></button>
       </div>

       {/* Center: Main Nav */}
       <div className="flex items-center gap-10">
           {[
               { icon: LayoutGrid, label: 'Menu' },
               { icon: Wind, label: 'Direction' }, // Placeholder icon for direction
               { icon: LayoutGrid, label: 'Apps' },
               { icon: Home, label: 'Home', active: true },
               { icon: Phone, label: 'Calls' },
               { icon: Music, label: 'Media' },
               { icon: Settings, label: 'Settings' },
           ].map((item, idx) => (
               <button key={idx} className="flex flex-col items-center gap-1 group">
                   <div className={`p-2 rounded-xl transition-all duration-300 ${item.active ? 'text-[#d8ccaa] bg-slate-800 shadow-[0_0_15px_rgba(216,204,170,0.2)]' : 'text-slate-500 group-hover:text-slate-300'}`}>
                       <item.icon size={22} fill={item.active ? "currentColor" : "none"} />
                   </div>
                   <span className={`text-[10px] font-medium ${item.active ? 'text-[#d8ccaa]' : 'text-slate-600'}`}>{item.label}</span>
               </button>
           ))}
       </div>

       {/* Right: Volume & Extras */}
       <div className="flex items-center gap-6 text-slate-400">
           <button className="hover:text-white transition-colors flex flex-col items-center gap-1">
                <Wind size={18} />
           </button>
            <button className="hover:text-white transition-colors flex flex-col items-center gap-1">
                <Thermometer size={18} />
           </button>
           <div className="w-px h-8 bg-slate-700 mx-2"></div>
           <div className="flex items-center gap-2">
                <Volume2 size={20} />
                <span className="font-mono text-sm">50%</span>
           </div>
           
           {/* Assistant Trigger */}
           <button 
              onClick={onAssistantClick}
              className="ml-4 w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white shadow-lg animate-pulse hover:animate-none hover:scale-110 transition-transform"
            >
               <Mic size={18} />
           </button>
       </div>
    </div>
  );
};
