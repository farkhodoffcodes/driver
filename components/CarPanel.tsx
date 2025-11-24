import React from 'react';
import { DriveMode, Gear } from '../types';
import { motion } from 'framer-motion';
import { Circle, CarFront, Lock, Zap, Gauge, Cloud } from 'lucide-react'; // Simulating car icons

interface CarPanelProps {
  currentGear: Gear;
  setGear: (gear: Gear) => void;
  driveMode: DriveMode;
  setDriveMode: (mode: DriveMode) => void;
}

// Simple SVG Car Representation
const CarGraphic = () => (
  <svg viewBox="0 0 200 400" className="w-full h-full drop-shadow-2xl opacity-90">
    <defs>
      <linearGradient id="carGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: '#334155', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#1e293b', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#334155', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    {/* Chassis */}
    <path d="M40,60 C40,20 160,20 160,60 L170,120 L170,280 L160,360 C160,390 40,390 40,360 L30,280 L30,120 Z" fill="url(#carGradient)" stroke="#475569" strokeWidth="2" />
    {/* Windshield */}
    <path d="M50,110 L150,110 L145,160 L55,160 Z" fill="#0f172a" opacity="0.8" />
    {/* Roof */}
    <path d="M55,165 L145,165 L140,240 L60,240 Z" fill="#1e293b" />
    {/* Rear Window */}
    <path d="M60,245 L140,245 L135,270 L65,270 Z" fill="#0f172a" opacity="0.8" />
    {/* Headlights */}
    <path d="M40,70 L60,75 L60,65 Z" fill="#e2e8f0" filter="url(#glow)" />
    <path d="M160,70 L140,75 L140,65 Z" fill="#e2e8f0" filter="url(#glow)" />
    {/* Tail lights */}
    <path d="M40,360 L60,355 L60,365 Z" fill="#ef4444" filter="url(#glow)" />
    <path d="M160,360 L140,355 L140,365 Z" fill="#ef4444" filter="url(#glow)" />
  </svg>
);

export const CarPanel: React.FC<CarPanelProps> = ({ currentGear, setGear, driveMode, setDriveMode }) => {
  return (
    <div className="relative h-full flex flex-col justify-between p-6 bg-gradient-to-b from-slate-800/40 to-slate-900/40 rounded-3xl backdrop-blur-md border border-slate-700/30 overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
      
      {/* Top Section: Speed & Map Mini */}
      <div className="flex justify-between items-start z-10">
        <div>
          <h1 className="text-7xl font-bold text-white tracking-tighter">25 <span className="text-2xl font-normal text-slate-400">Km</span></h1>
        </div>
        <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-slate-600 shadow-lg">
           <img src="https://picsum.photos/100/100?grayscale" alt="Mini Map" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Center Car Visualization */}
      <div className="flex-1 relative flex items-center justify-center py-4">
        {/* Gear Selector (Left Vertical) */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 flex flex-col gap-6 text-slate-500 font-bold text-lg">
          {Object.values(Gear).map((g) => (
            <button 
              key={g} 
              onClick={() => setGear(g)}
              className={`transition-all duration-300 ${currentGear === g ? 'text-white scale-125' : 'hover:text-slate-300'}`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Car Graphic */}
        <div className="w-48 h-auto transform transition-transform duration-500 hover:scale-105">
           <CarGraphic />
           {/* Sensor Arc */}
           <div className="absolute top-10 right-0 w-24 h-24 border-t-2 border-r-2 border-red-500 rounded-tr-full opacity-60 animate-pulse"></div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-col gap-4 z-10">
        {/* Modes */}
        <div className="grid grid-cols-3 gap-3 p-1 bg-slate-800/50 rounded-2xl backdrop-blur-sm">
          {Object.values(DriveMode).map((mode) => (
            <button
              key={mode}
              onClick={() => setDriveMode(mode)}
              className={`py-3 px-2 rounded-xl text-xs font-semibold transition-all duration-300 flex flex-col items-center gap-1 ${
                driveMode === mode 
                  ? 'bg-[#d8ccaa] text-slate-900 shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              {mode === DriveMode.CHILL && <Cloud size={14} />}
              {mode === DriveMode.INSANE && <Zap size={14} />}
              {mode === DriveMode.PLAID && <Gauge size={14} />}
              {mode}
            </button>
          ))}
        </div>

        {/* Adjustments */}
        <div className="flex justify-between items-center px-2">
            <span className="text-xs font-bold text-slate-500 tracking-wider">ADJUSTMENTS</span>
            <span className="text-xs font-bold text-slate-500 tracking-wider">OTHER CONTROLS</span>
        </div>
        
        <div className="grid grid-cols-5 gap-3">
            <button className="h-12 w-12 rounded-full bg-slate-800/80 border border-slate-700 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors">
                <Circle size={20} />
            </button>
            <button className="h-12 w-12 rounded-full bg-slate-800/80 border border-slate-700 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors">
                <CarFront size={20} />
            </button>
            <button className="h-12 w-12 rounded-full bg-slate-800/80 border border-slate-700 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors">
                <div className="w-5 h-5 border-2 border-current rounded-md"></div>
            </button>
            {/* Spacer */}
            <div></div>
            <div className="flex gap-3 col-span-1 justify-end">
                <button className="h-12 w-12 rounded-full bg-slate-800/80 border border-slate-700 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors">
                    <div className="w-4 h-4 bg-current rounded-full"></div>
                </button>
                 <button className="h-12 w-12 rounded-full bg-slate-800/80 border border-slate-700 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors">
                    <Lock size={20} />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};