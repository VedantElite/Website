import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { useStore } from '../lib/store';
import { getGeminiClient } from '../lib/gemini';
import { PRODUCTS, Product } from '../lib/data';
import { Link } from 'react-router-dom';

export function AISearch() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<Product[]>([]);
  const [aiMessage, setAiMessage] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    setAiMessage('');
    
    try {
      const ai = getGeminiClient();
      const prompt = `User is looking for: "${query}".
      Our product catalog: ${JSON.stringify(PRODUCTS.map(p => ({id: p.id, name: p.name, desc: p.description, category: p.category})))}.
      Return up to 3 product IDs that best match the query.
      Additionally, provide a short, enthusiastic 1-sentence sales pitch about these items.
      Format the output EXACTLY as JSON: {"ids": ["bat-1"], "message": "Here is our best bat..."}
      Do not include any markdown formatting, just pure JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });

      const text = response.text || "{}";
      const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
      
      const parsed = JSON.parse(cleaned);
      const matchedProducts = PRODUCTS.filter(p => parsed.ids?.includes(p.id));
      
      setResults(matchedProducts);
      setAiMessage(parsed.message || "Here's what I found for you:");
    } catch (err) {
      console.error(err);
      setAiMessage("Sorry, I had trouble searching right now.");
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl relative z-10 overflow-hidden border border-slate-200"
          >
            <div className="p-2">
              <form onSubmit={handleSearch} className="relative flex items-center bg-white border-b border-transparent focus-within:border-slate-100 transition-colors">
                <Search size={24} className="absolute left-6 text-slate-400" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask me to find anything (e.g. 'I need gear for a tennis match')"
                  className="w-full pl-16 pr-16 py-6 bg-transparent text-lg text-slate-900 outline-none placeholder:text-slate-400 font-medium"
                />
                {!isSearching && query && (
                  <button type="submit" className="absolute right-4 p-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors shadow-sm">
                    <ArrowRight size={20} />
                  </button>
                )}
                {isSearching && (
                  <div className="absolute right-8 flex gap-1.5 items-center h-full">
                    <motion.div className="w-1.5 h-1.5 bg-slate-400 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 bg-slate-400 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-1.5 h-1.5 bg-slate-400 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                )}
              </form>
            </div>

            {(aiMessage || results.length > 0) && (
              <div className="px-6 pb-6 pt-4 bg-slate-50 border-t border-slate-100">
                {aiMessage && (
                  <div className="flex items-start gap-3 text-sm text-slate-700 bg-white border border-slate-200 p-5 rounded-2xl mb-6 shadow-sm">
                    <Sparkles size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{aiMessage}</p>
                  </div>
                )}
                
                {results.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">Search Results</h4>
                    {results.map(product => (
                      <Link 
                        key={product.id} 
                        to={`/product/${product.id}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-4 bg-white p-4 rounded-2xl hover:shadow-md transition-all group border border-slate-200 hover:border-orange-500"
                      >
                        <div className="w-16 h-16 bg-slate-100 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                          <img src={product.image} alt={product.imageAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        </div>
                        <div className="flex-1">
                          <h5 className="font-bold text-sm text-slate-900 tracking-tight mb-1 group-hover:text-orange-500 transition-colors">{product.name}</h5>
                          <p className="text-slate-500 text-sm font-medium">₹{product.price.toLocaleString()}</p>
                        </div>
                        <div className="p-3 text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all">
                          <ArrowRight size={20} />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
