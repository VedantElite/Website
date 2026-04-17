import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Send, Sparkles } from 'lucide-react';
import { useStore } from '../lib/store';
import { getGeminiClient } from '../lib/gemini';
import { PRODUCTS } from '../lib/data';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function LiveChat() {
  const { isChatOpen, setIsChatOpen, addToCart } = useStore();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hi! Welcome to Champion Sports. Looking for equipment, gear, or have a question about sizing? I am your AI assistant here to help!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) scrollToBottom();
  }, [messages, isChatOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = getGeminiClient();
      
      const systemInstruction = `You are an expert AI sales assistant for Champion Sports, an outdoor sports store in Pune. 
      You are friendly, concise, and helpful. You recommend products from our catalog. 
      Here is our product catalog: ${JSON.stringify(PRODUCTS.map(p => ({id: p.id, name: p.name, desc: p.description, price: p.price})))}.
      Keep answers under 3 sentences. Be enthusiastic!`;

      // Build context history
      // We pass the last 6 messages strictly formatted for the google genai sdk
      const conversationContext = messages.map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`).join('\n');
      
      const prompt = `${conversationContext}\nUser: ${userMsg.content}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const assistantMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: response.text || "I'm having trouble connecting right now, please try again." 
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: "Oops, something went wrong on my end. Need help? Call us at 096739 96614." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isChatOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-6 right-6 bg-slate-900 border border-slate-700 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform z-40 group flex items-center gap-2"
            aria-label="Open chat"
          >
            <Sparkles size={20} className="group-hover:animate-pulse text-orange-500" />
            <span className="font-semibold hidden md:inline pr-2 text-sm">Chat with AI</span>
            <MessageSquare size={24} />
          </motion.button>
        )}

        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-[360px] h-[500px] bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col z-50 border border-slate-200"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white px-5 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-orange-500" />
                <h3 className="font-semibold text-sm tracking-wide">Champion AI Assistant</h3>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-orange-500 text-white rounded-tr-sm' 
                      : 'bg-white text-slate-700 border border-slate-200 shadow-sm rounded-tl-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 shadow-sm rounded-2xl rounded-tl-sm px-4 py-4 max-w-[85%] flex gap-1">
                    <motion.div className="w-1.5 h-1.5 bg-slate-400 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 bg-slate-400 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-1.5 h-1.5 bg-slate-400 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-100 shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about cricket bats..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 text-sm outline-none focus:border-slate-400 focus:bg-white placeholder:text-slate-400 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="bg-orange-500 text-white w-10 h-10 rounded-full hover:bg-orange-600 disabled:opacity-50 transition-colors flex shrink-0 items-center justify-center shadow-sm"
                >
                  <Send size={16} className="translate-[1px] translate-x-[1px]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
