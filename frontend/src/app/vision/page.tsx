"use client";
import React from 'react';
import { Camera, Box, ShieldAlert, CheckCircle, Crosshair, Cpu, Eye } from 'lucide-react';

export default function VisionPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-5xl font-nexus-header tracking-tighter text-white mb-2">Visual Perception</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">YOLOv8 Precise Inference + ResNet Damage Classification</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-green-500/10 border border-green-500/30 px-4 py-2 rounded-md flex items-center gap-3">
              <Eye className="w-3.5 h-3.5 text-green-400" />
              <span className="text-[10px] font-black text-green-400 uppercase tracking-widest leading-none">Global Feed: STABLE</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Core Vision Feed Container */}
        <div className="lg:col-span-8 nexus-card-premium overflow-hidden aspect-video relative group">
           {/* Scanline Effect Overlay */}
           <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_2px,3px_100%]"></div>
           
           <div className="absolute inset-0 bg-[#08080c] flex items-center justify-center">
              <div className="relative">
                 <Camera className="w-24 h-24 text-white/5 group-hover:text-blue-500/20 transition-colors duration-1000" />
                 <div className="absolute inset-0 animate-ping opacity-20 bg-blue-500 rounded-full blur-2xl"></div>
              </div>
           </div>

           {/* UI Overlays */}
           <div className="absolute top-8 left-8 flex flex-col gap-2 z-20">
              <div className="flex items-center gap-3 glass-pill px-4 py-1.5 border border-white/10 bg-black/60 shadow-xl">
                 <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                 <span className="text-[9px] font-black text-white uppercase tracking-widest">LIVE REC // CAM-ALPHA-01</span>
              </div>
              <span className="text-[10px] font-mono-nexus text-gray-500 opacity-60">X: 1920 | Y: 1080 | FPS: 60.1</span>
           </div>

           {/* Detection Boxes */}
           <div className="absolute top-[25%] left-[35%] w-48 h-56 border-2 border-blue-500/40 rounded-sm z-20 group-hover:border-blue-400 transition-colors">
              <div className="absolute -top-6 left-[-1px] bg-blue-500 text-[8px] px-2 py-0.5 font-black uppercase tracking-widest text-white flex items-center gap-2">
                 <Crosshair className="w-2.5 h-2.5" />
                 Pallet-Unit [99%]
              </div>
              {/* Corner Brackets */}
              <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-white"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-white"></div>
           </div>

           <div className="absolute bottom-[30%] right-[15%] w-32 h-32 border-2 border-red-500/40 rounded-sm z-20 group-hover:border-red-400 transition-colors">
              <div className="absolute -top-6 right-[-1px] bg-red-500 text-[8px] px-2 py-0.5 font-black uppercase tracking-widest text-white flex items-center gap-2">
                 <ShieldAlert className="w-2.5 h-2.5" />
                 Damage [94.2%]
              </div>
           </div>
        </div>

        {/* Vision Stats sidebar */}
        <div className="lg:col-span-4 space-y-6">
           <div className="nexus-card-premium p-8 bg-black/40">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 italic">Perception SLIs</h4>
              <div className="space-y-6">
                 {[
                   { label: 'Object Detection', val: '99.1%', sub: 'YOLOv8 Inference' },
                   { label: 'Classification', val: '94.8%', sub: 'ResNet Classification' },
                   { label: 'OCR Extraction', val: '91.0%', sub: 'Barcode/QR Engine' },
                 ].map((sli, i) => (
                    <div key={i} className="space-y-2">
                       <div className="flex justify-between items-end">
                          <span className="text-[11px] font-black text-white/80">{sli.label}</span>
                          <span className="text-[12px] font-mono-nexus text-blue-400">{sli.val}</span>
                       </div>
                       <div className="h-[2px] w-full bg-white/5 relative">
                          <div className="absolute top-0 left-0 h-full bg-blue-500 animate-glow" style={{ width: sli.val }}></div>
                       </div>
                       <p className="text-[8px] text-gray-600 uppercase font-black tracking-widest">{sli.sub}</p>
                    </div>
                 ))}
              </div>
           </div>

           <div className="nexus-card-premium p-8 h-full bg-black/20 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Cpu className="w-20 h-20" />
              </div>
              <h3 className="text-xl font-nexus-header tracking-tighter text-white mb-6">OCR Raw Extract</h3>
              <div className="p-4 rounded bg-black/40 border border-white/5 font-mono-nexus text-xl font-black text-blue-400 tracking-tighter">
                 WMS-SKU-9941-B
              </div>
              <div className="mt-4 flex items-center gap-3">
                 <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                 <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Confidence: HIGH</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
