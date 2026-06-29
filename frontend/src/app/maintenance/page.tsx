"use client";
import React from 'react';
import { Activity, ShieldAlert, Cpu, Zap, Settings, Tool } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-10">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-5xl font-nexus-header tracking-tighter text-white mb-2 italic">Equipment PHM</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Temporal Convolutional Networks (TCN) for Predictive Health</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-md flex items-center gap-3 text-purple-400">
              <Settings className="w-3.5 h-3.5 fill-current" />
              <span className="text-[10px] font-black uppercase tracking-widest leading-none text-purple-400">Prognostics: ONLINE</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { id: 'FLEET-AGV-001', health: 94, rul: '12 Days', status: 'Optimal', color: 'blue' },
          { id: 'CONVEYOR-SY-32', health: 18, rul: '4 Hours', status: 'CRITICAL', color: 'red' },
          { id: 'SORTER-ARRAY-A', health: 76, rul: '42 Days', status: 'Attention', color: 'blue' },
        ].map((unit, i) => (
          <div key={i} className="nexus-card-premium p-8 relative group overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:scale-125 transition-transform duration-1000">
                <Cpu className="w-24 h-24" />
             </div>
             
             <div className="flex justify-between items-start mb-8 relative z-10">
                <h3 className="text-lg font-nexus-header tracking-tighter text-white font-black italic">{unit.id}</h3>
                <span className={`text-[9px] font-black px-3 py-1 rounded border ${
                  unit.status === 'CRITICAL' ? 'bg-red-500/10 text-red-500 border-red-500/30' : 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                } uppercase tracking-widest`}>
                   {unit.status}
                </span>
             </div>
             
             <div className="space-y-8 relative z-10">
                <div>
                   <div className="flex justify-between text-[10px] font-black uppercase text-gray-600 mb-2">
                      <span>Predicted Reliability Index</span>
                      <span className={`${unit.health < 25 ? 'text-red-500' : 'text-blue-400'} font-bold`}>{unit.health}%</span>
                   </div>
                   <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
                      <div 
                         className={`h-full ${unit.health < 25 ? 'bg-red-500 animate-pulse' : 'bg-blue-500'} transition-all duration-1000`} 
                         style={{ width: `${unit.health}%`, boxShadow: `0 0 10px ${unit.health < 25 ? '#ff0044' : '#00e5ff'}` }}
                      ></div>
                   </div>
                </div>
                
                <div className="flex justify-between items-end pt-6 border-t border-white/5">
                   <div>
                      <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Est. RUL Horizon</p>
                      <p className="text-xl font-mono-nexus font-black text-white italic tracking-tighter">{unit.rul}</p>
                   </div>
                   <button className="flex items-center gap-2 text-[9px] font-black text-blue-500 hover:text-white transition-all uppercase tracking-[0.2em] group/btn">
                      TELEMETRY FEED
                      <Activity className="w-3 h-3 group-hover/btn:animate-pulse" />
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>

      <div className="nexus-card-premium p-10 bg-black/40 border border-white/5">
         <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-nexus-header tracking-tighter text-white flex items-center gap-3 italic">
               <Activity className="text-purple-500 w-5 h-5" />
               Vibration Telemetry Stream
            </h3>
            <div className="flex gap-4">
               <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded bg-purple-500"></span>
                  <span className="text-[9px] font-black text-gray-600 uppercase">Magnitude (g)</span>
               </div>
            </div>
         </div>
         <div className="h-64 flex items-end gap-[2px] px-2 overflow-hidden">
            {Array.from({ length: 150 }).map((_, i) => (
               <div 
                 key={i} 
                 className="flex-1 bg-purple-500/20 hover:bg-purple-500/60 transition-colors rounded-t-sm"
                 style={{ height: `${Math.random() * 80 + 20}%` }}
               ></div>
            ))}
         </div>
         <div className="mt-4 flex justify-between text-[10px] font-black uppercase text-gray-700 tracking-[0.5em] font-mono-nexus">
            <span>T: -120s</span>
            <span>T: -60s</span>
            <span>T: LIVE</span>
         </div>
      </div>
    </div>
  );
}
