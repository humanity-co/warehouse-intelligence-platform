"use client";
import React from 'react';
import { 
  Zap, 
  Target, 
  BarChart3, 
  ShieldAlert, 
  ChevronUp, 
  ChevronDown 
} from 'lucide-react';

interface MetricProps {
  label: string;
  value: string;
  trend: number;
  unit?: string;
  icon: React.ElementType;
  color: string;
  status: string;
}

const KPICard = ({ label, value, trend, unit, icon: Icon, color, status }: MetricProps) => (
  <div className="nexus-card-premium p-6 flex flex-col gap-4 group">
    <div className="flex justify-between items-start">
      <div className={`p-2 rounded-md bg-white/5 border border-white/5 group-hover:bg-blue-500/10 transition-colors`}>
        <Icon className={`w-4 h-4 ${color === 'blue' ? 'text-blue-400' : color === 'purple' ? 'text-purple-400' : color === 'green' ? 'text-green-400' : 'text-red-400'}`} />
      </div>
      <div className="flex flex-col items-end">
        <span className="text-[9px] font-black uppercase tracking-widest text-gray-500 mb-1">{status}</span>
        <div className={`flex items-center gap-1 text-[10px] font-mono-nexus ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
          {trend > 0 ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {Math.abs(trend)}%
        </div>
      </div>
    </div>
    
    <div>
      <h3 className="text-3xl font-black tracking-tighter text-white mb-1">{value}<span className="text-gray-600 text-lg ml-1">{unit}</span></h3>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">{label}</p>
    </div>

    <div className="mt-2 h-[2px] w-full bg-white/5 relative overflow-hidden">
       <div className={`absolute top-0 left-0 h-full ${color === 'blue' ? 'bg-blue-500' : color === 'purple' ? 'bg-purple-500' : 'bg-green-500'} animate-pulse`} 
            style={{ width: '70%', boxShadow: '0 0 10px currentColor' }}></div>
    </div>
  </div>
);

export default function KPIGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <KPICard label="Accuracy Index" value="99.8" status="Nominal" trend={0.2} unit="%" icon={Target} color="blue" />
      <KPICard label="Neural Recall" value="94.2" status="Nominal" trend={1.4} unit="%" icon={BarChart3} color="purple" />
      <KPICard label="Pulse Latency" value="12" status="Optimal" trend={-8.0} unit="ms" icon={Zap} color="green" />
      <KPICard label="Bypasses" value="03" status="Warning" trend={-50} icon={ShieldAlert} color="red" />
    </div>
  );
}
