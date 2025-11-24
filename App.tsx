import React, { useState } from 'react';
import { Header } from './components/Header';
import { CarPanel } from './components/CarPanel';
import { InfoPanel } from './components/InfoPanel';
import { RightPanel } from './components/RightPanel';
import { BottomDock } from './components/BottomDock';
import { GeminiAssistant } from './components/GeminiAssistant';
import { DriveMode, Gear } from './types';

function App() {
  const [currentGear, setGear] = useState<Gear>(Gear.PARK);
  const [driveMode, setDriveMode] = useState<DriveMode>(DriveMode.CHILL);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  return (
    <div className="relative w-screen h-screen bg-slate-900 overflow-hidden flex flex-col text-slate-200 font-sans selection:bg-blue-500/30">
      
      <Header />

      {/* Main Grid Content */}
      <main className="flex-1 px-8 pb-4 pt-2 gap-6 grid grid-cols-12 min-h-0">
        
        {/* Left: Car Control (40% width approx, col-span-5) */}
        <section className="col-span-5 h-full">
          <CarPanel 
            currentGear={currentGear} 
            setGear={setGear}
            driveMode={driveMode}
            setDriveMode={setDriveMode}
          />
        </section>

        {/* Middle: Info (30% width approx, col-span-4) */}
        <section className="col-span-4 h-full">
          <InfoPanel />
        </section>

        {/* Right: Map & Media (30% width approx, col-span-3) */}
        <section className="col-span-3 h-full">
           <RightPanel />
        </section>

      </main>

      <BottomDock onAssistantClick={() => setIsAssistantOpen(!isAssistantOpen)} />
      
      <GeminiAssistant isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
      
      {/* Overlay noise texture for realism */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[9999]"></div>
    </div>
  );
}

export default App;
