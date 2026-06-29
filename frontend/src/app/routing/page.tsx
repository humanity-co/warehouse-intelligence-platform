"use client";
import React from 'react';
import { Navigation, Map, Shield, Play, Activity, Globe, Zap } from 'lucide-react';

export default function RoutingPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-10">
      <div className="flex justify-between items-end border-b border-white/5 pb-8 mb-4">
        <div>
          <h1 className="text-5xl font-nexus-header tracking-tighter text-white mb-2 italic">Routing Engine</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">GNN-based Dynamic Multi-Agent Pathfinding (D-MAP)</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-xl shadow-blue-600/30 transition-all active:scale-95 group flex items-center gap-3">
          <Play className="w-3.5 h-3.5 fill-current" />
          OPTIMIZE BATCH-H2
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Dynamic Map Visualizer */}
        <div className="lg:col-span-8 nexus-card-premium overflow-hidden relative min-h-[600px] bg-[#020205] border border-white/5 group">
           {/* Grid Lines */}
           <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
           
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Globe className="w-64 h-64 text-white/[0.02] rotate-12" />
           </div>

           {/* Central Animated Path Overlay */}
           <svg className="absolute inset-0 w-full h-full opacity-60">
              <path d="M 100 200 L 250 200 L 250 450 L 550 450 L 550 150 L 750 150" 
                    fill="none" stroke="#00e5ff" strokeWidth="2" strokeDasharray="6 4" 
                    className="animate-[dash_20s_linear_infinite]" />
              <circle cx="100" cy="200" r="1.5" fill="#00e5ff" />
              <circle cx="750" cy="150" r="1.5" fill="#00ffaa" />
           </svg>
           
           <div className="absolute top-8 right-8 space-y-2">
              <div className="nexus-glass px-4 py-1.5 flex items-center gap-3 border border-blue-500/20">
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                 <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Agent 0x921 Active</span>
              </div>
              <div className="nexus-glass px-4 py-1.5 flex items-center gap-3 border border-white/10 opacity-60">
                 <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">ETA: 1.2m</span>
              </div>
           </div>

           <div className="absolute bottom-8 left-8 flex gap-6">
              <div>
                 <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Fleet Utilization</p>
                 <p className="text-xl font-mono-nexus font-black text-white italic">84.2%</p>
              </div>
              <div>
                 <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Energy Saving</p>
                 <p className="text-xl font-mono-nexus font-black text-green-400 italic">22.1%</p>
              </div>
           </div>
        </div>

        {/* Path Status Sidebar */}
        <div className="lg:col-span-4 space-y-6">
           <div className="nexus-card-premium p-8 bg-black/40">
              <h3 className="text-xl font-nexus-header tracking-tighter text-white mb-8 flex items-center gap-3">
                 <Activity className="text-blue-500 w-5 h-5" />
                 Neural Path Logs
              </h3>
              <div className="space-y-8">
                 {[
                   { id: 'PATH-ALPHA-9', status: 'In Transit', progress: 72, color: 'blue' },
                   { id: 'PATH-OMEGA-2', status: 'Computing', progress: 41, color: 'purple' },
                   { id: 'PATH-SIGMA-1', status: 'Sync Error', progress: 12, color: 'red' },
                 ].map((path, i) => (
                    <div key={i} className="group">
                       <div className="flex justify-between items-end mb-3">
                          <span className="text-[11px] font-black text-white/90 group-hover:text-blue-400 transition-colors uppercase tracking-widest">{path.id}</span>
                          <span className={`text-[9px] font-bold ${path.color === 'red' ? 'text-red-500' : 'text-gray-500'} uppercase`}>{path.status}</span>
                       </div>
                       <div className="h-[2px] w-full bg-white/5 relative">
                          <div className={`absolute top-0 left-0 h-full ${
                             path.color === 'blue' ? 'bg-blue-500' : path.color === 'purple' ? 'bg-purple-500' : 'bg-red-500 animate-pulse'
                          }`} style={{ width: `${path.progress}%`, boxShadow: `0 0 10px ${path.color === 'red' ? '#ff0044' : '#00e5ff'}` }}></div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="nexus-card-premium p-8 bg-blue-600/[0.02] border-blue-500/10">
              <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-6">Simulation grounding</h4>
              <p className="text-sm font-medium text-gray-400 italic leading-relaxed">
                 "Rerouting Picker-48 via <span className="text-blue-400 font-bold">Corridor 9</span> to avoid congestion at G-Rack-1. Optimal travel reduction: 14.1m."
              </p>
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-4">
                 <Zap className="w-5 h-5 text-blue-500 animate-glow" />
                 <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Routing Policy: GNN-V4</span>
              </div>
           </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
    </div>
  );
}
