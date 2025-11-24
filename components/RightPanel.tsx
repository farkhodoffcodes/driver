import React, { useState } from 'react';
import { Song } from '../types';
import { Navigation, Play, Pause, SkipForward, SkipBack, Heart, Volume2, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';

const currentSong: Song = {
  title: "What do you mean?",
  artist: "Dua Lipa & Justin",
  cover: "https://picsum.photos/200/200?random=1",
  duration: 220
};

export const RightPanel: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Map Widget */}
      <div className="flex-1 bg-slate-800/40 backdrop-blur-md rounded-3xl overflow-hidden border border-slate-700/30 relative group">
         {/* Simulated Map Background */}
         <img 
            src="https://picsum.photos/400/600?random=2" 
            alt="Navigation Map" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
         
         {/* Route Overlay */}
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
             <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-blue-500 filter drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
         </div>
         
         {/* Nav Info Card */}
         <div className="absolute top-4 left-4 right-4 bg-[#eef6ec] rounded-2xl p-4 shadow-xl">
            <div className="flex items-start gap-3">
                <div className="mt-1">
                    <Navigation className="text-slate-800 transform rotate-45" size={20} />
                </div>
                <div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">On route to <span className="text-slate-800 font-bold">San Francisco, CA</span></div>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-bold text-slate-900">800 m</span>
                    </div>
                    <div className="text-xs text-slate-600 font-medium">1901 Thornridge</div>
                </div>
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-slate-500 font-medium border-t border-slate-300 pt-2">
                <span>Arrival 13:31</span>
                <span>243 Mi left</span>
                <span>3:30 Pm</span>
            </div>
         </div>
         
         {/* 3D Path Simulation (SVG Overlay) */}
         <svg className="absolute bottom-0 left-0 w-full h-1/2 pointer-events-none" preserveAspectRatio="none">
             <path d="M-20,400 L150,150 L220,150 L420,400" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.5)" strokeWidth="2" />
             <path d="M185,150 L185,200 L185,250" stroke="white" strokeWidth="2" strokeDasharray="10,10" className="opacity-50" />
         </svg>
      </div>

      {/* Media Player */}
      <div className="h-48 bg-gradient-to-br from-[#d8ccaa] to-[#c7b993] rounded-3xl p-5 relative overflow-hidden shadow-lg text-slate-800">
         {/* Album Art Blur Background */}
         <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full overflow-hidden opacity-80 shadow-2xl rotate-12">
             <img src={currentSong.cover} alt="Album Art" className="w-full h-full object-cover" />
         </div>

         <div className="relative z-10 flex flex-col h-full justify-between">
             <div className="flex justify-between items-start">
                 <div>
                    <h3 className="font-bold text-lg leading-tight">{currentSong.title}</h3>
                    <p className="text-xs font-medium text-slate-600 mt-1">{currentSong.artist}</p>
                 </div>
                 <button><Maximize2 size={16} className="text-slate-600" /></button>
             </div>

             <div className="flex flex-col gap-2">
                 <div className="flex items-center justify-between">
                     <button className="text-slate-700 hover:text-black transition-colors"><SkipBack size={20} fill="currentColor" /></button>
                     <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-[#d8ccaa] hover:scale-105 transition-transform shadow-lg"
                     >
                        {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                     </button>
                     <button className="text-slate-700 hover:text-black transition-colors"><SkipForward size={20} fill="currentColor" /></button>
                 </div>
                 
                 <div className="flex items-center gap-2 mt-2">
                     <span className="text-[10px] font-bold text-slate-600">2:20</span>
                     <div className="flex-1 h-1 bg-slate-700/20 rounded-full overflow-hidden cursor-pointer">
                         <motion.div 
                            className="h-full bg-slate-800"
                            initial={{ width: '30%' }}
                            animate={{ width: isPlaying ? '35%' : '30%' }}
                            transition={{ duration: 1, ease: "linear" }}
                         />
                     </div>
                     <span className="text-[10px] font-bold text-slate-600">-1:20</span>
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
};
