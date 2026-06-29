"use client";
import React from 'react';
import { 
  BarChart3, 
  Box, 
  Camera, 
  LayoutDashboard, 
  Navigation, 
  Zap, 
  ShieldAlert, 
  MessageSquare, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { icon: LayoutDashboard, label: "Nexus Overview", href: "/" },
  { icon: BarChart3, label: "Demand Intel", href: "/forecast" },
  { icon: Box, label: "Decision Intel", href: "/inventory" },
  { icon: Camera, label: "Visual Perception", href: "/vision" },
  { icon: LayoutDashboard, label: "Spatial Logic", href: "/slotting" },
  { icon: Navigation, label: "Routing Engine", href: "/routing" },
  { icon: ShieldAlert, label: "Vigilance Feed", href: "/anomalies" },
  { icon: Zap, label: "Equipment PHM", href: "/maintenance" },
  { icon: MessageSquare, label: "AI Copilot", href: "/copilot" },
];

export default function Sidebar({ isCollapsed, setIsCollapsed }: { isCollapsed: boolean, setIsCollapsed: (v: boolean) => void }) {
  const pathname = usePathname();

  return (
    <div 
      className={`h-screen bg-black border-r border-white/5 flex flex-col transition-all duration-500 ease-in-out flex-shrink-0 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      <div className={`p-6 mb-2 border-b border-white/5 flex items-center h-[72px] ${isCollapsed ? "justify-center" : "justify-between"}`}>
        <div className="flex items-baseline gap-2 overflow-hidden">
           <span className={`font-black text-white italic tracking-tighter ${isCollapsed ? "text-xl" : "text-2xl"}`}>NEX</span>
           {!isCollapsed && <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] animate-pulse">COMMAND</span>}
        </div>
      </div>
      
      <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto scrollbar-hide">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded transition-all relative group ${
                isActive 
                  ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(37,99,235,0.1)]" 
                  : "text-gray-500 hover:text-white hover:bg-white/[0.03]"
              } ${isCollapsed ? "justify-center" : ""}`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!isCollapsed && (
                <span className="text-[9px] font-black uppercase tracking-[0.1em] pointer-events-none">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/5 bg-white/[0.01]">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center justify-center w-full py-2.5 hover:bg-white/5 rounded transition-colors text-gray-600 group"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4 group-hover:text-blue-500" /> : <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest group-hover:text-blue-500"><ChevronLeft className="w-3 h-3" /> RETRACT</div>}
        </button>
      </div>
    </div>
  );
}
