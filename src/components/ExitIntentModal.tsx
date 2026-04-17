import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasTriggered) {
        setIsOpen(true);
        setHasTriggered(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 z-50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div className="bg-white rounded-3xl p-8 relative overflow-hidden text-center shadow-2xl mx-4 border border-slate-200">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute right-5 top-5 text-slate-400 hover:text-slate-800 transition-colors bg-slate-50 hover:bg-slate-100 p-2 rounded-full"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              
              <div className="text-4xl mb-6">🎁</div>
              <h3 className="font-extrabold text-2xl text-slate-900 mb-3 tracking-tight">
                Wait! Don't leave empty-handed.
              </h3>
              <p className="text-slate-600 mb-8 text-sm leading-relaxed max-w-xs mx-auto">
                Unlock 15% off your first Champion Sports order. 
                Get professional gear for less.
              </p>
              
              <form onSubmit={(e) => { e.preventDefault(); setIsOpen(false); alert('Thanks for subscribing!'); }} className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white outline-none transition-colors text-sm"
                />
                <button 
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl transition-colors shadow-sm text-sm"
                >
                  Get My 15% Off
                </button>
              </form>
              <button 
                onClick={() => setIsOpen(false)}
                className="mt-6 text-xs text-slate-400 hover:text-slate-600 font-medium transition-colors"
              >
                No thanks, I prefer paying full price
              </button>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
