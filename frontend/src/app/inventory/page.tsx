"use client";
import React, { useEffect, useState } from 'react';
import { Box, BarChart3, ShoppingCart, TrendingDown, Target, ShieldCheck, Cpu } from 'lucide-react';

interface Rec {
  sku: string;
  action: string;
  conf: string;
  reason: string;
}

export default function InventoryPage() {
  const [recs, setRecs] = useState<Rec[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/inventory/recommendations')
      .then(res => res.json())
      .then(data => setRecs(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-5xl font-nexus-header tracking-tighter text-white mb-2 italic">Decision Intel</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Autonomous Optimization via PPO-RL Agent</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-md flex items-center gap-3">
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest leading-none">Policy State: Optimal</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Stockouts Avoided', val: '99.8', unit: '%', color: 'blue', icon: ShieldCheck },
          { label: 'Econ Order Qty', val: '1,420', unit: 'U', color: 'purple', icon: ShoppingCart },
          { label: 'Safety Buffer', val: '400', unit: 'U', color: 'green', icon: Target },
          { label: 'Capital Leak', val: '2.4', unit: 'k', color: 'red', icon: TrendingDown },
        ].map((kpi, idx) => (
          <div key={idx} className="nexus-card-premium p-6 group">
            <div className={`p-2 w-fit rounded bg-white/5 mb-4 group-hover:bg-${kpi.color}-500/10 transition-colors`}>
               <kpi.icon className={`w-4 h-4 text-${kpi.color === 'blue' ? 'blue-400' : kpi.color === 'purple' ? 'purple-400' : kpi.color === 'green' ? 'green-400' : 'red-500'}`} />
            </div>
            <div className="flex items-baseline gap-1">
               <h3 className="text-3xl font-black tracking-tighter text-white">{kpi.val}<span className="text-gray-600 text-lg ml-1">{kpi.unit}</span></h3>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mt-1">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="nexus-card-premium p-10 bg-black/40">
        <h3 className="text-xl font-nexus-header tracking-tighter text-white mb-8 italic">Neural Policy Recommendations (OG Stream)</h3>
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full font-mono-nexus">
            <thead>
              <tr className="text-left text-[9px] text-gray-600 uppercase tracking-[0.3em] border-b border-white/5 pb-4">
                <th className="pb-6 px-4 font-black">SKU Identifer</th>
                <th className="pb-6 px-4 font-black">Policy Action</th>
                <th className="pb-6 px-4 font-black">Confidence</th>
                <th className="pb-6 px-4 font-black">Rationale Logic</th>
              </tr>
            </thead>
            <tbody className="text-[12px]">
              {recs.length > 0 ? recs.map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-all group">
                  <td className="py-6 px-4 font-black text-blue-400 group-hover:text-blue-300 transition-colors">{row.sku}</td>
                  <td className="py-6 px-4">
                    <span className={`px-4 py-1.5 rounded text-[9px] font-black tracking-widest uppercase border ${
                      row.action.includes('REORDER') ? 'bg-green-500/5 text-green-400 border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]' : 
                      row.action === 'HOLD' ? 'bg-blue-500/5 text-blue-400 border-blue-500/20' : 'bg-red-500/5 text-red-400 border-red-500/20'
                    }`}>
                      {row.action}
                    </span>
                  </td>
                  <td className="py-6 px-4 text-gray-400 font-bold">{row.conf}</td>
                  <td className="py-6 px-4 text-gray-500 font-medium italic opacity-70 group-hover:opacity-100 transition-opacity">
                     {row.reason}
                  </td>
                </tr>
              )) : (
                <tr>
                   <td colSpan={4} className="py-20 text-center opacity-30 italic text-sm">
                      Syncing with RL-Agent Policy...
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
