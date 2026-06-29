"use client";
import React, { useEffect, useState } from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Line
} from 'recharts';
import { TrendingUp, Target, BarChart3, Activity } from 'lucide-react';

interface ForecastPoint {
  day: string;
  actual: number | null;
  p50: number;
  p10: number;
  p90: number;
}

export default function ForecastPage() {
  const [data, setData] = useState<ForecastPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/v1/forecast/SKU-4821');
        const result = await response.json();
        setData(result.predictions || []);
      } catch (err) {
        console.error("Failed to fetch OG data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-5xl font-nexus-header tracking-tighter text-white mb-2">Demand Intelligence</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Temporal Fusion Transformer (TFT) Neural Meta-Model</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-black/40 border border-white/5 px-4 py-2 rounded-md flex items-center gap-3">
            <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Model Link:</span>
            <span className="text-[11px] font-mono-nexus font-bold text-white">TFT-ALPHA-V9.2.4</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 nexus-card-premium p-10">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-nexus-header tracking-tighter flex items-center gap-3 italic">
              <BarChart3 className="text-blue-500 w-5 h-5" />
              Probabilistic Forecast (Quantiles)
            </h3>
            <div className="flex gap-4 items-center">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded bg-blue-500 opacity-20"></div>
                  <span className="text-[9px] font-black text-gray-600 uppercase">P10/P90 Noise</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded bg-blue-500"></div>
                  <span className="text-[9px] font-black text-blue-500 uppercase">P50 Mean</span>
               </div>
            </div>
          </div>
          
          <div className="h-[450px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="glowForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff03" vertical={false} />
                <XAxis dataKey="day" stroke="#222" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#222" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020205', border: '1px solid rgba(255,255,255,0.05)', fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="p90" stroke="transparent" fill="#3b82f6" fillOpacity={0.03} />
                <Area type="monotone" dataKey="p10" stroke="transparent" fill="#020205" fillOpacity={1} />
                <Area type="step" dataKey="p50" stroke="#00e5ff" strokeWidth={2} fill="url(#glowForecast)" />
                <Line type="monotone" dataKey="actual" stroke="#fff" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4, fill: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <div className="nexus-card-premium p-8 border-l-2 border-blue-500 bg-blue-600/[0.02]">
              <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4">Neural Insight</h4>
              <p className="text-xl font-black tracking-tight leading-tight text-white mb-6 italic">
                Model predicts <span className="text-blue-400">seasonal demand shift</span> within 48-hour horizon.
              </p>
              <div className="space-y-4">
                 {[
                   { label: 'Signal-to-Noise', val: 'Low', color: 'text-green-500' },
                   { label: 'MAPE Variance', val: '±1.2%', color: 'text-blue-400' },
                 ].map((stat, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-white/5">
                       <span className="text-[9px] font-black text-gray-500 uppercase">{stat.label}</span>
                       <span className={`text-[11px] font-mono-nexus font-bold ${stat.color}`}>{stat.val}</span>
                    </div>
                 ))}
              </div>
           </div>

           <div className="nexus-card-premium p-8">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Activity className="w-3 h-3 text-purple-500" />
                 Confidence SLI
              </h4>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase text-gray-600 mb-2">
                       <span>P90 Interval Accuracy</span>
                       <span className="text-blue-400">97.4%</span>
                    </div>
                    <div className="h-[3px] w-full bg-white/5">
                       <div className="h-full bg-blue-500 shadow-[0_0_10px_#00e5ff]" style={{ width: '97.4%' }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase text-gray-600 mb-2">
                       <span>Real-time Delta</span>
                       <span className="text-green-400">-0.2%</span>
                    </div>
                    <div className="h-[3px] w-full bg-white/5">
                       <div className="h-full bg-green-500 shadow-[0_0_10px_#00ffaa]" style={{ width: '80%' }}></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
