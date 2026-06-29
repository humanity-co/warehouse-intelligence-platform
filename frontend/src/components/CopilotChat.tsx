"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Cpu, Activity } from 'lucide-react';

export default function CopilotChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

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
      
      setMessages(prev => [...prev, { 
        role: 'bot', 
        content: data.response,
        grounding: data.grounding 
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', content: "Error: Brain sync failed. Ensure backend is running." }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all z-[150] animate-pulse"
      >
        <Bot className="text-white w-8 h-8" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-8 right-8 w-96 h-[500px] nexus-glass border-white/10 flex flex-col z-[150] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden rounded-2xl">
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-blue-600/10">
         <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-blue-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">Nexus Copilot v1.0</span>
         </div>
         <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white">✕</button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
         {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
               <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center text-[10px] font-black ${
                  m.role === 'user' ? 'bg-purple-600 text-white' : 'bg-blue-600/20 text-blue-400'
               }`}>
                  {m.role === 'user' ? 'USR' : 'AI'}
               </div>
               <div className={`p-3 rounded-lg text-[11px] leading-relaxed ${
                  m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white/5 border border-white/5 rounded-tl-none text-gray-300'
               }`}>
                  {m.content}
                  {m.grounding && (
                    <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-2 text-[8px] font-black uppercase text-blue-500/60">
                       <Activity className="w-3 h-3" />
                       Ground: {m.grounding}
                    </div>
                  )}
               </div>
            </div>
         ))}
         {isTyping && (
           <div className="flex gap-3 animate-pulse">
              <div className="w-8 h-8 rounded bg-blue-600/10 shrink-0"></div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-[10px] text-gray-500">Reasoning...</div>
           </div>
         )}
      </div>

      <div className="p-4 border-t border-white/10 bg-black/40">
         <div className="flex gap-2 bg-black/60 border border-white/5 rounded-lg px-3 py-1 items-center">
            <input 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
               placeholder="Direct Command..."
               className="flex-1 h-10 bg-transparent text-xs text-white focus:outline-none"
            />
            <button onClick={sendMessage} className="p-2 hover:bg-blue-500/20 rounded-lg transition-colors">
               <Send className="w-4 h-4 text-blue-500" />
            </button>
         </div>
      </div>
    </div>
  );
}
