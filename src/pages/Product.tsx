import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../lib/data';
import { useStore } from '../lib/store';
import { Star, ShieldCheck, Truck, Plus, Minus, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getGeminiClient } from '../lib/gemini';

export function Product() {
  const { id } = useParams<{id: string}>();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  // AI Fit Advisor State
  const [fitQuery, setFitQuery] = useState('');
  const [fitResponse, setFitResponse] = useState('');
  const [isFitLoading, setIsFitLoading] = useState(false);

  if (!product) {
    return <div className="p-24 text-center font-bold text-2xl tracking-tight text-slate-800">Product not found.</div>;
  }

  const runFitAdvisor = async () => {
    if(!fitQuery) return;
    setIsFitLoading(true);
    setFitResponse('');
    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `I am looking at ${product.name}. My specs are: ${fitQuery}. Is this a good fit for me? Give a short, helpful, expert answer.`,
        config: {
          systemInstruction: "You are an expert sports equipment advisor. Keep answers concise, enthusiastic, and under 3 sentences."
        }
      });
      setFitResponse(response.text || 'It looks like a great standard fit!');
    } catch (e) {
      setFitResponse('Oops, I could not determine fit right now. Please chat with our assistant for help.');
    } finally {
      setIsFitLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="flex gap-2 text-sm font-medium text-slate-500 mb-6">
        <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-slate-900 transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-slate-900 capitalize">{product.category}</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col lg:flex-row gap-8 mb-8">
        {/* Images */}
        <div className="w-full lg:w-[400px] h-auto lg:h-[480px] bg-slate-100 rounded-xl flex items-center justify-center shrink-0 overflow-hidden relative">
          <img 
            src={product.image} 
            alt={product.imageAlt} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col">
          {product.stock < 10 && (
            <div className="bg-orange-100 text-orange-800 px-3 py-1.5 rounded-md text-xs font-semibold flex w-fit items-center gap-1.5 mb-5">
              🔥 Only {product.stock} items left in stock
            </div>
          )}
          
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {product.name}
          </h1>
          
          {product.reviews.length > 0 && (
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400 text-lg">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
              </div>
              <span className="text-sm text-slate-500 font-medium">({product.reviews.length} Reviews)</span>
            </div>
          )}

          <div className="text-[28px] font-bold text-slate-900 mb-6 flex items-center gap-3">
            ₹{product.price.toLocaleString()}
            {product.originalPrice && (
              <span className="text-slate-400 line-through text-lg font-normal">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex gap-3 mb-8">
             <div className="border border-slate-200 px-6 py-3 rounded-lg font-semibold text-sm text-slate-800">Standard Spec</div>
          </div>

          <div className="mt-auto flex gap-4">
             <div className="flex items-center border border-slate-200 rounded-xl px-4 py-3 bg-white w-32">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-slate-400 hover:text-slate-800 p-1"><Minus size={18} /></button>
              <span className="w-full text-center font-bold text-sm">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="text-slate-400 hover:text-slate-800 p-1"><Plus size={18} /></button>
            </div>
            <button 
              onClick={() => addToCart(product, quantity)}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl transition-colors text-base text-center"
            >
              ADD TO CART — ₹{(product.price * quantity).toLocaleString()}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
         {/* Custom details / reviews box */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <div className="flex gap-8 border-b border-slate-200 mb-6">
              <button 
                onClick={() => setActiveTab('details')}
                className={`pb-4 font-semibold text-sm transition-colors relative ${activeTab === 'details' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Features
                {activeTab === 'details' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />}
              </button>
              <button 
                onClick={() => setActiveTab('reviews')}
                className={`pb-4 font-semibold text-sm transition-colors relative ${activeTab === 'reviews' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Customer Reviews
                {activeTab === 'reviews' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />}
              </button>
            </div>
            <div className="mt-6">
              {activeTab === 'details' ? (
                <ul className="space-y-3">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                      <ShieldCheck size={16} className="text-orange-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-6">
                  {product.reviews.length === 0 ? (
                    <p className="text-slate-500 text-sm italic">No reviews yet.</p>
                  ) : (
                    product.reviews.map((r, i) => (
                      <div key={i} className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex text-yellow-400">
                           {Array.from({length: r.rating}).map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                          </div>
                          <span className="font-semibold text-sm text-slate-800 ml-2">{r.author}</span>
                          <span className="text-xs text-slate-400 ml-auto">{r.date}</span>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm">"{r.text}"</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
        </div>

        {/* AI Advisor Card */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col gap-4 relative">
          <div className="flex items-center gap-3 mb-2">
             <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center font-bold text-lg">
                G
             </div>
             <div>
                <div className="font-bold text-sm">Gemini 2.0 Pro Advisor</div>
                <div className="text-xs text-slate-400">Real-time Fit Expert</div>
             </div>
          </div>
          
          <div className="bg-white/10 p-4 rounded-xl text-sm leading-relaxed mb-2 min-h-[80px]">
             {fitResponse || "Hi! Provide your height, weight, or play style above and I'll tell you if this product is a good match."}
             {isFitLoading && " Thinking..."}
          </div>

          <div className="flex gap-2">
            <input 
              type="text" 
              value={fitQuery}
              onChange={e => setFitQuery(e.target.value)}
              placeholder="e.g. 5'10, beginner, looking for power" 
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-white focus:bg-white/10 placeholder:text-slate-500"
              onKeyDown={e => e.key === 'Enter' && runFitAdvisor()}
            />
            <button 
              onClick={runFitAdvisor}
              disabled={isFitLoading}
              className="bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm disabled:opacity-50 hover:bg-orange-600 transition-colors"
            >
              Check
            </button>
          </div>

          <div className="mt-4 space-y-3">
             <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="flex justify-between text-xs mb-2"><span>Dynamic Fit Score</span><span className="font-bold text-green-400">Analysis Pending</span></div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 w-0 transition-all duration-1000"></div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
