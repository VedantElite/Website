import React, { useState } from 'react';
import { PRODUCTS } from '../lib/data';
import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { Filter } from 'lucide-react';

const CATEGORIES = ['All', 'cricket', 'badminton', 'helmets', 'tennis', 'fitness'];

export function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToCart } = useStore();

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="w-full">
      <div className="mb-12 border-b border-slate-200 pb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">Shop Gear</h1>
        <p className="text-slate-500 text-base max-w-2xl leading-relaxed">
          From professional cricket bats to aerodynamic helmets, find the exact gear you need to elevate your game.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Filters Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="sticky top-[100px] bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2 pb-4 border-b border-slate-100">
              <Filter size={18} className="text-slate-400" />
              Categories
            </h3>
            <ul className="space-y-2">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left text-sm font-medium py-2.5 px-4 rounded-xl transition-colors capitalize ${
                      activeCategory === cat 
                        ? 'bg-slate-900 text-white' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
             <div key={product.id} className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
               <Link to={`/product/${product.id}`} className="block relative bg-slate-100 aspect-square overflow-hidden border-b border-slate-100">
                 <img 
                   src={product.image} 
                   alt={product.imageAlt}
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                   referrerPolicy="no-referrer"
                 />
                 {product.originalPrice && (
                    <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                      SALE
                    </div>
                  )}
               </Link>
               <div className="p-6 flex flex-col flex-1">
                 <Link to={`/product/${product.id}`}><h3 className="font-bold text-slate-900 leading-tight mb-4 hover:text-orange-500 transition-colors line-clamp-2">{product.name}</h3></Link>
                 <div className="mt-auto flex items-center justify-between">
                   <div className="flex flex-col">
                     <span className="font-bold text-slate-900 leading-none">₹{product.price.toLocaleString()}</span>
                     {product.originalPrice && (
                       <span className="text-slate-400 line-through text-xs font-medium mt-1">₹{product.originalPrice.toLocaleString()}</span>
                     )}
                   </div>
                   <button 
                     onClick={() => addToCart(product)}
                     className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                   >
                     Add
                   </button>
                 </div>
               </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
