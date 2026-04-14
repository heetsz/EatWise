import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, User, Bot, ChevronLeft } from 'lucide-react';

const SmartCoach = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hi Heet! I’ve analyzed your logs from today. You’ve had quite a bit of carbs already. Want some high-protein dinner suggestions?' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), type: 'user', text: input };
    setMessages([...messages, userMsg]);
    setInput('');

    // Simulate Bot response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'bot',
        text: "That's a great question! Based on your 5-day streak and muscle gain goal, I recommend a grilled salmon salad with extra quinoa. It'll hit your protein target without overdoing the fats."
      }]);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col -mt-8 -mx-5 bg-surface relative">
      {/* Header */}
      <header className="p-6 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10">
        <div className="bg-primary/10 p-2 rounded-xl text-primary">
          <Sparkles size={20} />
        </div>
        <div>
          <h2 className="font-display font-bold text-gray-900 leading-none">Smart AI Coach</h2>
          <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online & Processing</span>
        </div>
      </header>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 pb-32">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} 
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed shadow-sm
                ${msg.type === 'user' 
                  ? 'bg-primary text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-50'}`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-surface via-surface to-transparent">
        <div className="flex flex-wrap gap-2 mb-4">
          <SuggestionChip text="Dinner ideas" icon="🍴" />
          <SuggestionChip text="Protein status" icon="💪" />
        </div>
        <div className="bg-white p-2 pl-6 rounded-full shadow-lg border border-gray-100 flex items-center gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..." className="flex-1 bg-transparent border-none outline-none text-sm font-medium h-12" />
          <button onClick={handleSend} className="bg-primary p-3 rounded-full text-white active:scale-90 transition-transform">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const SuggestionChip = ({ text, icon }) => (
  <button className="bg-white/50 border border-gray-100 px-4 py-2 rounded-full text-xs font-bold text-gray-600 flex items-center gap-2 hover:bg-white transition-colors">
    <span>{icon}</span> {text}
  </button>
);

export default SmartCoach;
