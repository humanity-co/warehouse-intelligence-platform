"use client";
import React, { useEffect, useState } from 'react';
import { Wifi, Cpu, Activity, Shield, RefreshCw } from 'lucide-react';

export default function CommandBar() {
  const [status, setStatus] = useState<'STABLE' | 'FAILED' | 'CONNECTING'>('CONNECTING');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch('http://localhost:8000/health');
        if (res.ok) setStatus('STABLE');
        else setStatus('FAILED');
      } catch {
        setStatus('FAILED');
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[72px] border-b border-white/5 bg-black/40 backdrop-blur-xl flex items-center justify-between px-10 relative z-50 flex-shrink-0">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full animate-pulse ${status === 'STABLE' ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : status === 'FAILED' ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-yellow-500'}`}></div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Nexus API: <span className={status === 'STABLE' ? 'text-green-400' : 'text-red-500'}>{status}</span></span>
        </div>
        
        <div className="hidden lg:flex items-center gap-6 border-l border-white/10 pl-8">
           <Metric icon={Activity} label="Throughput" val="1,240" unit="U/PH" />
           <Metric icon={Cpu} label="Neural Load" val="42.2" unit="%" />
           <Metric icon={Shield} label="Vigilance" val="99.9" unit="%" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => window.location.reload()}
          className="p-2 hover:bg-white/5 rounded-md transition-all group"
        >
          <RefreshCw className="w-4 h-4 text-gray-500 group-hover:text-blue-500 group-active:rotate-180 transition-transform" />
        </button>
        <div className="bg-blue-600/10 border border-blue-500/20 px-4 py-2 rounded text-[9px] font-black text-blue-500 uppercase tracking-widest">
           PHASE-I CONTROL
        </div>
      </div>
    </div>
  );
}

function Metric({ icon: Icon, label, val, unit }: any) {
  return (
    <div className="flex items-center gap-3 group">
      <Icon className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors" />
      <div>
        <p className="text-[11px] font-black text-white italic tracking-tighter">{val}<span className="text-[8px] text-gray-600 ml-0.5">{unit}</span></p>
      </div>
    </div>
  );
}
