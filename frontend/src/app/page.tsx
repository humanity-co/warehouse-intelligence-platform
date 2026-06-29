"use client";
import React, { useEffect, useState } from 'react';
import KPIGrid from '@/components/KPIGrid';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { Bot, Zap, ShieldCheck, Terminal, Layers, Globe } from 'lucide-react';

export default function OverviewPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [opacityMap, setOpacityMap] = useState<number[]>([]);

  const fetchEvents = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/v1/events/');
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error("Event fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // Use stable opacities to prevent hydration errors
    setOpacityMap(Array.from({ length: 18 }).map(() => Math.random() * 0.8 + 0.2));
    
    const interval = setInterval(fetchEvents, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <KPIGrid />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 nexus-card-premium p-8">
           {/* ... existing chart code ... */}
           <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded bg-blue-500/10 flex items-center justify-center">
                    <Zap className="text-blue-500 w-5 h-5 fill-current" />
                 </div>
                 <div>
                    <h3 className="text-xl font-nexus-header tracking-tighter text-white">Throughput Velocity</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Live Telemetry Feed: H1-SORTER-4</p>
                 </div>
              </div>
              <div className="flex gap-2">
                 <span className="text-[9px] font-black text-blue-400 bg-blue-500/10 px-3 py-1 rounded border border-blue-500/20 animate-pulse">LIVE STREAMING</span>
              </div>
           </div>
           <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={[
                   { time: '08:00', val: 400 + events.length }, { time: '10:00', val: 300 + events.length * 2 }, { time: '12:00', val: 600 - events.length },
                   { time: '14:00', val: 278 + events.length }, { time: '16:00', val: 189 + events.length * 4 }, { time: '18:00', val: 539 - events.length },
                   { time: '20:00', val: 449 },
                 ]}>
                    <defs>
                       <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="time" stroke="#222" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#222" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#020205', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px', fontSize: '10px' }}
                    />
                    <Area type="step" dataKey="val" stroke="#00e5ff" strokeWidth={2} fillOpacity={1} fill="url(#glowGradient)" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <div className="nexus-card-premium p-6 bg-blue-600/5 group">
              <div className="flex items-center gap-4 mb-6">
                 <Bot className="text-blue-400 w-8 h-8 group-hover:scale-110 transition-transform" />
                 <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-white">Nexus Copilot</h4>
                    <p className="text-[10px] text-blue-500 font-bold">READY FOR REASONING</p>
                 </div>
              </div>
              <button className="w-full py-2.5 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded transition-all hover:bg-blue-500 active:scale-95">
                 EXECUTE OPTIMIZATION
              </button>
           </div>

           <div className="nexus-card-premium p-6">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                 <Globe className="w-3 h-3 text-purple-500" />
                 Spatial Analysis
              </h4>
              <div className="grid grid-cols-6 gap-2">
                 {opacityMap.map((op, i) => (
                    <div key={i} className="aspect-square bg-white/5 rounded-sm hover:bg-blue-500/40 transition-colors cursor-help border border-white/5"
                         style={{ opacity: op }}></div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      <div className="nexus-card-premium p-8 overflow-hidden">
         <h3 className="text-xl font-nexus-header tracking-tighter text-white mb-8 flex items-center gap-3">
            <Terminal className="text-gray-500 w-5 h-5" />
            Neural Action Stream (LIVE)
         </h3>
         <div className="space-y-3 font-mono-nexus">
            {events.slice(0).reverse().map((evt, i) => (
              <div key={i} className="flex gap-6 items-center p-3 rounded bg-white/[0.02] border border-white/5 text-[11px] animate-in slide-in-from-left-2 transition-all">
                 <span className="text-blue-500 opacity-40">[{new Date(evt.timestamp * 1000).toLocaleTimeString()}]</span>
                 <span className="text-blue-400 font-black uppercase w-40 truncate">{evt.event_type}</span>
                 <span className="flex-1 text-gray-400 truncate opacity-80">
                    {JSON.stringify(evt.payload).replace(/{|}|"/g, '')}
                 </span>
                 <div className="text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 border border-blue-500/20">LIVE</div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
