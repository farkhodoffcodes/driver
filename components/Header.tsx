import React, { useState, useEffect } from 'react';
import { User, Cloud, Lock, Wifi, Bluetooth, Battery } from 'lucide-react';

export const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="flex items-center justify-between px-8 py-4 text-slate-300">
      <div className="flex items-center gap-6">
        <div className="font-bold text-2xl tracking-tighter text-white">
          <span className="w-8 h-8 inline-flex items-center justify-center border-2 border-white rounded-full mr-2">N</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <User size={16} />
          <span>Sheikh</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <Cloud size={16} />
          <span>17°C</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm font-medium">
        <div className="flex items-center gap-1">
          <span>90%</span>
          <div className="relative w-6 h-3 border border-slate-400 rounded-sm p-0.5">
             <div className="h-full w-[90%] bg-green-400 rounded-sm"></div>
          </div>
        </div>
        <Lock size={16} />
        <Wifi size={16} />
        <Bluetooth size={16} />
      </div>
    </header>
  );
};
