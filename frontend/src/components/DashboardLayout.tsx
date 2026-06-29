"use client";
import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import CommandBar from '@/components/CommandBar';
import CopilotChat from '@/components/CopilotChat';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-[#020205] text-slate-200 overflow-hidden font-sans border-t-2 border-blue-600">
      {/* Sidebar - Fixed Width, no-overlap */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      {/* Main Area - Dynamic Width */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-500 ease-in-out`}>
        <CommandBar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative bg-nexus-gradient p-8 pt-6">
           {/* Global Aerospace Grid Overlay */}
           <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0" 
                style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
           
           <div className="max-w-[1600px] mx-auto relative z-10 pb-20">
              {children}
           </div>
        </main>
        <CopilotChat />
      </div>

      <style jsx global>{`
        body { background: #020205; margin: 0; padding: 0; }
        .bg-nexus-gradient {
          background: linear-gradient(180deg, #020205 0%, #050510 100%);
        }
      `}</style>
    </div>
  );
}
