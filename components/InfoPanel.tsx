import React from 'react';
import { CalendarEvent } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';
import { Calendar, BatteryCharging, Wrench, MoreHorizontal, Drill, Droplets } from 'lucide-react';

const events: CalendarEvent[] = [
  { id: '1', title: 'Apple Keynote', time: '10:00 - 12:00' },
  { id: '2', title: 'Product Design', time: '10:00 - 12:00' }
];

const energyData = [
  { day: 'Sat', val: 30 },
  { day: 'Sun', val: 50 },
  { day: 'Mon', val: 45 },
  { day: 'Tues', val: 60 },
  { day: 'Wed', val: 40 },
  { day: 'Thus', val: 75 },
  { day: 'Fri', val: 55 },
];

export const InfoPanel: React.FC = () => {
  return (
    <div className="flex flex-col h-full gap-4">
      {/* Calendar */}
      <div className="bg-slate-800/40 backdrop-blur-md rounded-3xl p-5 border border-slate-700/30 flex gap-4 items-center">
        <div className="flex flex-col justify-center items-center">
            <h3 className="text-slate-400 text-xs font-medium mb-1">My Calendar</h3>
            <div className="text-4xl font-bold text-white">29</div>
            <div className="text-sm text-slate-400">October</div>
        </div>
        
        <div className="h-12 w-px bg-slate-700 mx-2"></div>
        
        <div className="flex-1 flex flex-col gap-2">
            <button className="absolute top-5 right-5 h-8 w-8 rounded-full bg-[#fca5a5] flex items-center justify-center text-slate-900 font-bold hover:scale-110 transition-transform">
                +
            </button>
            {events.map(ev => (
                <div key={ev.id} className="bg-slate-900/50 p-2 rounded-lg border-l-2 border-slate-500">
                    <div className="text-xs font-bold text-slate-200">{ev.title}</div>
                    <div className="text-[10px] text-slate-400">{ev.time}</div>
                </div>
            ))}
        </div>
      </div>

      {/* Charging & Maintenance Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Charging */}
        <div className="bg-slate-800/40 backdrop-blur-md rounded-3xl p-5 border border-slate-700/30 relative overflow-hidden group">
           <div className="flex justify-between items-center mb-4">
               <h3 className="text-white font-semibold">Charging</h3>
               <BatteryCharging size={16} className="text-green-400" />
           </div>
           
           <div className="bg-slate-900/50 rounded-xl p-3 mb-4 border border-green-500/20">
             <div className="text-green-400 text-sm font-bold flex items-center gap-2">
                 <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                 54 min 2 secs left
             </div>
             <div className="w-full bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                 <div className="bg-green-400 h-full w-[65%]"></div>
             </div>
           </div>

           <div className="flex justify-between text-xs">
             <div>
                 <div className="text-white font-bold text-lg">234 <span className="text-slate-400 text-xs font-normal">km</span></div>
                 <div className="text-slate-500">Range</div>
             </div>
             <div>
                 <div className="text-white font-bold text-lg">62 <span className="text-slate-400 text-xs font-normal">kwh</span></div>
                 <div className="text-slate-500">Capacity</div>
             </div>
           </div>
        </div>

        {/* Maintenance */}
        <div className="bg-slate-800/40 backdrop-blur-md rounded-3xl p-5 border border-slate-700/30 relative">
           <div className="flex justify-between items-center mb-2">
               <h3 className="text-slate-300 text-sm">Maintenance</h3>
               <button className="text-slate-500 hover:text-white"><MoreHorizontal size={16} /></button>
           </div>
           
           <div className="text-3xl font-bold text-white mb-4">80 <span className="text-sm font-normal text-slate-400">days left</span></div>

           <div className="flex gap-2">
              <div className="flex-1 bg-slate-900/50 rounded-xl p-2 flex flex-col items-center justify-center gap-1 border border-slate-700/50">
                  <div className="p-1.5 rounded-full border border-orange-500/50 text-orange-500">
                    <Droplets size={14} />
                  </div>
                  <span className="text-[9px] text-slate-400 text-center leading-tight">Oil Change<br/>Mid: 21/01/2023</span>
              </div>
              <div className="bg-blue-500/20 rounded-xl p-2 flex items-center justify-center border border-blue-500/30">
                  <Drill size={24} className="text-blue-400" />
              </div>
           </div>
        </div>
      </div>

      {/* Energy Usage */}
      <div className="flex-1 bg-slate-800/40 backdrop-blur-md rounded-3xl p-5 border border-slate-700/30 flex flex-col">
         <div className="flex justify-between items-center mb-4">
             <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Energy Usage</h3>
             <div className="flex gap-4 text-[10px] font-medium text-slate-400">
                 <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-sm"></div> Charging</span>
                 <span className="flex items-center gap-1"><div className="w-2 h-2 bg-orange-400 rounded-sm"></div> Usage</span>
             </div>
             <div className="flex bg-slate-900/50 rounded-lg p-0.5 text-[10px]">
                 <button className="px-2 py-1 bg-slate-700 rounded text-white">24 Hours</button>
                 <button className="px-2 py-1 text-slate-400">Last 10 Days</button>
             </div>
         </div>
         
         <div className="flex-1 w-full min-h-[100px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={energyData}>
                    <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#94a3b8', fontSize: 10 }}
                        dy={10}
                    />
                    <Tooltip 
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                        {energyData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#60a5fa' : '#fbbf24'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
};
