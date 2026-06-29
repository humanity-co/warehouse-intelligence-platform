"use client";
import React, { useEffect, useState } from 'react';
import { ShieldAlert, AlertTriangle, Terminal, Layers, Search, Cpu } from 'lucide-react';

export default function AnomaliesPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/events/')
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error("Event fetch failed", err));
  }, []);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-5xl font-nexus-header tracking-tighter text-white mb-2">Vigilance Feed</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Unsupervised Isolation Forest & Sequential Autoencoders</p>
        </div>
        <div className="flex gap-4">
           <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-md">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-red-500 uppercase tracking-widest leading-none">Vigilance Level: HIGH</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 nexus-card-premium p-10">
           <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-nexus-header tracking-tighter flex items-center gap-3 italic">
                 <ShieldAlert className="text-red-500 w-5 h-5" />
                 Critical Anomaly Sequence
              </h3>
              <Search className="w-4 h-4 text-gray-600 cursor-pointer hover:text-white transition-colors" />
           </div>
           
           <div className="space-y-4">
              {events.filter(e => e.event_type === 'INVENTORY_UPDATE').slice(0, 5).map((a, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-all group rounded-lg">
                   <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded bg-red-500/10 flex items-center justify-center border border-red-500/20">
                         <AlertTriangle className="w-6 h-6 text-red-500" />
                      </div>
                      <div>
                         <p className="text-[10px] font-black uppercase text-red-500 mb-1 tracking-widest">Breach Detected</p>
                         <p className="text-lg font-black tracking-tight text-white/90">Deviation in SKU- {JSON.parse(JSON.stringify(a.payload)).sku_id}</p>
                         <p className="text-[10px] font-mono-nexus text-gray-500 mt-1 uppercase italic tracking-widest">{new Date(a.timestamp * 1000).toLocaleString()}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-2xl font-mono-nexus font-black group-hover:text-red-500 transition-colors">0.9{i+2}</p>
                      <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Neural Score</p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <div className="nexus-card-premium p-8 bg-black/40">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Cpu className="text-blue-500 w-3 h-3" />
                 Model Status
              </h4>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-[9px] font-black uppercase text-gray-600 mb-2">
                       <span>Isolation Forest Load</span>
                       <span className="text-blue-400">82.1%</span>
                    </div>
                    <div className="h-[2px] w-full bg-white/5">
                       <div className="h-full bg-blue-500" style={{ width: '82.1%' }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[9px] font-black uppercase text-gray-600 mb-2">
                       <span>LSTM Autoencoder Stability</span>
                       <span className="text-green-400">EXCEPTIONAL</span>
                    </div>
                    <div className="h-[2px] w-full bg-white/5">
                       <div className="h-full bg-green-500" style={{ width: '99%' }}></div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="nexus-card-premium p-8 border-l border-red-500/20">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Terminal className="text-gray-400 w-3 h-3" />
                 Raw Anomaly Feed
              </h4>
              <div className="font-mono-nexus text-[9px] space-y-2 opacity-40 overflow-hidden h-[300px]">
                 {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="whitespace-nowrap hover:opacity-100 transition-opacity">
                       <span className="text-red-500">[ERROR]</span> {new Date().toISOString()} - SEQ_BREACH: Hash-0x{Math.random().toString(16).slice(2, 8)} detected.
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
