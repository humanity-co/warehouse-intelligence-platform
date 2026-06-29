"use client";
import React from 'react';
import { ArrowRightLeft, MoveRight, Layers, Globe, Zap } from 'lucide-react';

export default function SlottingPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-4xl font-nexus-header tracking-tighter text-white mb-2 italic">Spatial Logic</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Affinity-Grounded ABC-XYZ Rebalancing Algorithm</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-blue-600/10 border border-blue-500/20 px-4 py-2 rounded-md flex items-center gap-3">
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest leading-none">Map Resolution: HIGH</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 nexus-card-premium p-10">
           <h3 className="text-xl font-nexus-header tracking-tighter text-white mb-10 flex items-center gap-3">
              <ArrowRightLeft className="text-blue-500 w-5 h-5" />
              Structural Rebalance Pipeline
           </h3>
           <div className="space-y-4">
              {[
                { sku: 'SKU-882', from: 'Zone C (Slow)', to: 'Gold Zone (Fast)', reason: 'Velocity Surge', impact: 'Pick Distance -15%' },
                { sku: 'SKU-441', from: 'Zone A', to: 'Zone D (Bulk)', reason: 'Demand Drop', impact: 'Space Opt +8%' },
                { sku: 'SKU-102', from: 'Rack 12', to: 'Rack 02', reason: 'High Affinity SKU-901', impact: 'Efficiency +22%' },
              ].map((rec, i) => (
                <div key={i} className="p-6 rounded-lg bg-white/[0.02] border border-white/5 hover:border-blue-500/40 transition-all group relative overflow-hidden">
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-mono-nexus font-black text-lg text-blue-400 tracking-tighter">{rec.sku}</span>
                    <span className="text-[9px] font-black bg-blue-500/10 text-blue-500 px-3 py-1 rounded border border-blue-500/20 uppercase tracking-widest">{rec.impact}</span>
                  </div>
                  <div className="flex items-center gap-6 font-mono-nexus">
                    <span className="text-gray-500 text-xs uppercase">{rec.from}</span>
                    <div className="flex-1 h-[1px] bg-white/10 relative">
                       <MoveRight className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-blue-500 animate-pulse" />
                    </div>
                    <span className="text-white text-xs uppercase tracking-wider">{rec.to}</span>
                  </div>
                  <p className="text-[9px] text-gray-600 mt-4 uppercase font-black tracking-[0.2em] italic">{rec.reason}</p>
                </div>
              ))}
           </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
           <div className="nexus-card-premium p-8 h-full bg-black/40">
              <h3 className="text-xl font-nexus-header tracking-tighter text-white mb-8 flex items-center gap-3">
                 <Layers className="text-purple-500 w-5 h-5" />
                 Global Affinity Matrix
              </h3>
              <div className="grid grid-cols-8 gap-2 aspect-square">
                 {Array.from({ length: 64 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="rounded-sm bg-blue-500/20 hover:bg-blue-400 transition-colors pointer-events-auto border border-white/5 hover:shadow-[0_0_15px_#00e5ff]"
                      style={{ opacity: Math.random() * 0.9 + 0.1 }}
                    ></div>
                 ))}
              </div>
              <div className="mt-8 flex justify-between text-[8px] font-black uppercase text-gray-600 tracking-[0.3em]">
                 <span>Cold Storage</span>
                 <span>Gold Retrieval</span>
              </div>
              
              <div className="mt-10 p-4 rounded bg-blue-600/5 border border-blue-500/10 flex items-center gap-4">
                 <Zap className="w-5 h-5 text-blue-400 animate-glow" />
                 <p className="text-[10px] font-black text-blue-400/80 uppercase tracking-widest">Rebalance logic synchronized with H1 throughput SLIs.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
