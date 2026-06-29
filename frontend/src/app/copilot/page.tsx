"use client";
import React, { useEffect, useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  BrainCircuit, 
  Cpu, 
  ShieldAlert, 
  Database,
  Search,
  Zap,
  Terminal,
  Activity
} from 'lucide-react';

export default function CopilotPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:8000/api/v1/copilot/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: input }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'bot', content: data.response, grounding: data.grounding }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', content: "Neural sync interrupted. Backend unreachable." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-5xl font-nexus-header tracking-tighter text-white mb-2 italic">Neural Orchestration</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Autonomous Reasoning & RAG-Grounding Center</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-md flex items-center gap-3">
              <BrainCircuit className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest leading-none">Cortex: Online</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1 overflow-hidden">
        {/* Left Stats Side */}
        <div className="space-y-6 hidden lg:block">
           <div className="nexus-card-premium p-6 bg-black/40">
              <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-6">Active Context</h4>
              <div className="space-y-4">
                 {[
                   { label: 'RAG Grounding', val: 'Active', icon: Database, color: 'blue' },
                   { label: 'Logical Steps', val: '12-Cycle', icon: Cpu, color: 'purple' },
                   { label: 'Security Vigil', val: '99.9%', icon: ShieldAlert, color: 'green' },
                 ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-4">
                       <stat.icon className={`w-4 h-4 text-${stat.color}-500`} />
                       <div>
                          <p className="text-[8px] font-black text-gray-700 uppercase">{stat.label}</p>
                          <p className="text-xs font-mono-nexus font-bold text-white">{stat.val}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="nexus-card-premium p-6 bg-blue-600/5">
              <p className="text-[9px] font-black text-blue-500 uppercase tracking-[0.2em] mb-4">Current Objective</p>
              <p className="text-[11px] text-gray-400 italic leading-relaxed">
                 "Monitoring live SKU-9999 surge. Preparing pick-path reroutes for Sector 4."
              </p>
           </div>
        </div>

        {/* Chat Center */}
        <div className="lg:col-span-3 nexus-card-premium flex flex-col overflow-hidden bg-black/60 relative">
           <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '100% 20px' }}></div>
           
           <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center opacity-20">
                   <Sparkles className="w-12 h-12 mb-4 text-blue-500 animate-pulse" />
                   <p className="text-[10px] font-black uppercase tracking-[0.4em]">Initialize Conversation</p>
                </div>
              )}
              {messages.map((m, i) => (
                 <div key={i} className={`flex gap-6 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10 ${m.role === 'user' ? 'border-purple-500/30' : 'border-blue-500/30'}`}>
                       {m.role === 'user' ? <UserIcon /> : <Bot className="w-5 h-5 text-blue-500" />}
                    </div>
                    <div className={`max-w-2xl p-5 rounded-lg text-[13px] leading-relaxed relative ${
                       m.role === 'user' ? 'bg-blue-600 text-white shadow-[0_5px_20px_rgba(37,99,235,0.2)]' : 'bg-white/[0.03] border border-white/5 text-gray-300'
                    }`}>
                       {m.content}
                       {m.grounding && (
                         <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-3 text-[9px] font-black uppercase text-blue-500/60 font-mono-nexus">
                            <Database className="w-3 h-3" />
                            Source: {m.grounding}
                         </div>
                       )}
                    </div>
                 </div>
              ))}
              {isTyping && (
                <div className="flex gap-6 animate-pulse">
                   <div className="w-10 h-10 rounded bg-white/5 border border-white/10"></div>
                   <div className="bg-white/[0.03] p-5 rounded-lg text-[11px] text-gray-600 italic">Thinking...</div>
                </div>
              )}
           </div>

           <div className="p-8 border-t border-white/5 bg-black/40">
              <div className="flex gap-4 items-center bg-black/60 border border-white/10 rounded-xl px-6 py-2 group focus-within:border-blue-500/50 transition-all">
                 <Terminal className="w-4 h-4 text-gray-600" />
                 <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Enter command or query..."
                    className="flex-1 h-12 bg-transparent text-sm text-white focus:outline-none placeholder:text-gray-700"
                 />
                 <button onClick={sendMessage} className="p-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-all text-white shadow-lg active:scale-90">
                    <Send className="w-4 h-4" />
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function UserIcon() {
  return <div className="text-[10px] font-black text-purple-400 uppercase tracking-widest">USR</div>;
}
