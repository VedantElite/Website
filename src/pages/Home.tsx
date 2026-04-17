import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { STORE_REVIEWS, PRODUCTS } from '../lib/data';
import { useStore } from '../lib/store';

export function Home() {
  const { addToCart } = useStore();
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-slate-900 mb-16">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2000&auto=format&fit=crop" 
            alt="Sports background" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 px-8 py-24 sm:py-32 md:px-16 w-full max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 font-semibold text-xs tracking-wide mb-6">Pune's Premier Sports Outlet</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              Elevate Your <br />
              <span className="text-orange-500">Game</span> Today.
            </h1>
            <p className="text-slate-300 text-lg mb-10 max-w-xl leading-relaxed">
              Discover professional-grade equipment for cricket, badminton, and outdoor sports. Tested by champions, ready for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Link to="/shop" className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl transition-colors flex items-center gap-2">
                Shop Equipment
                <ArrowRight size={18} />
              </Link>
              <div className="flex items-center gap-3 text-sm text-slate-300 sm:ml-4">
                <div className="flex text-yellow-400">
                  <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
                </div>
                <span className="font-medium">4.0 (2,873 Reviews)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust & Categories */}
      <section className="mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[ 
            { icon: '🏏', name: 'Cricket' },
            { icon: '🏸', name: 'Badminton' },
            { icon: '🧗‍♂️', name: 'Outdoor' },
            { icon: '🏋️‍♀️', name: 'Fitness' }
          ].map((cat) => (
            <div key={cat.name} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-orange-500 hover:shadow-md transition-all cursor-pointer">
              <span className="text-4xl">{cat.icon}</span>
              <span className="font-semibold text-slate-800 text-sm tracking-wide">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mb-24">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Featured Gear</h2>
            <p className="text-slate-500 mt-2 text-sm">Equipment tested and approved by champions</p>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors hidden sm:flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
              <Link to={`/product/${product.id}`} className="block relative aspect-square bg-slate-100 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    SALE
                  </div>
                )}
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2 gap-4">
                   <Link to={`/product/${product.id}`}><h3 className="font-bold text-slate-900 leading-tight hover:text-orange-500 transition-colors">{product.name}</h3></Link>
                   <div className="text-right shrink-0">
                      <div className="font-bold text-slate-900">₹{product.price.toLocaleString()}</div>
                      {product.originalPrice && (
                        <div className="text-slate-400 line-through text-xs font-medium">₹{product.originalPrice.toLocaleString()}</div>
                      )}
                   </div>
                </div>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{product.description}</p>
                <div className="mt-auto">
                   <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product);
                    }}
                    className="w-full bg-slate-50 hover:bg-orange-500 text-slate-700 hover:text-white border border-slate-200 hover:border-orange-500 font-semibold py-2.5 px-4 rounded-xl transition-colors text-sm"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white border border-slate-200 rounded-3xl p-8 md:p-16 mb-16">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-4">What Athletes Say</h2>
           <p className="text-slate-500 text-sm max-w-2xl mx-auto">Don't just take our word for it. Here is what our community of professional athletes and fitness enthusiasts have to say.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STORE_REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
              <div className="flex text-yellow-400 mb-4 text-sm">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed text-sm mb-6 font-medium italic">"{review.text}"</p>
              <div className="mt-auto">
                <div className="font-bold text-slate-900 text-sm">{review.author}</div>
                <div className="text-xs text-slate-500">{review.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
