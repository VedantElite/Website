import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { useStore } from '../lib/store';
import { Cart } from './Cart';
import { LiveChat } from './LiveChat';
import { ExitIntentModal } from './ExitIntentModal';

import { AISearch } from './AISearch';

export function Layout() {
  const { cart, setIsCartOpen, setIsSearchOpen } = useStore();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50 selection:bg-orange-200">
      <div className="bg-slate-900 text-white text-center py-2 px-4 text-xs font-semibold tracking-wide">
        LIMITED TIME: 20% OFF ALL CRICKET GEAR — USE CODE: CHAMP20
      </div>
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px]">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1">
                CHAMPION<span className="text-orange-500">SPORTS</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>
              <Link to="/shop" className="hover:text-orange-500 transition-colors">Shop</Link>
              <Link to="/about" className="hover:text-orange-500 transition-colors">Our Story</Link>
              <Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-6">
              <button onClick={() => setIsSearchOpen(true)} className="hidden md:flex flex-row items-center gap-2 bg-slate-100 border border-slate-200 rounded-lg px-4 py-2 text-slate-500 text-sm hover:border-slate-300 transition-colors w-[240px] text-left">
                <Search size={16} />
                <span>Search gear...</span>
              </button>
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-slate-800 hover:text-orange-500 transition-colors rounded-full relative flex items-center"
              >
                <ShoppingBag size={22} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                     {cartItemCount}
                  </span>
                )}
              </button>

              <button className="md:hidden p-2 text-slate-800">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h4 className="text-2xl font-extrabold tracking-tight mb-6 flex items-center gap-1">CHAMPION<span className="text-orange-500">SPORTS</span></h4>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              759/52, Fergusson College Rd, Pulachi Wadi, Deccan Gymkhana, Pune, Maharashtra 411004
            </p>
            <p className="text-slate-400 text-sm">
              Open today until 8:30 pm
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-sm">Shop</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/shop" className="hover:text-white transition-colors">Cricket</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Badminton</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Fitness</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-sm">Support</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-6 text-sm">Follow Us</h4>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Join our newsletter for exclusive offers and fitness tips.
            </p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-slate-800 border border-slate-700 text-white px-4 py-2.5 rounded-lg w-full text-sm outline-none focus:border-slate-500" />
              <button className="bg-orange-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-slate-500 text-xs text-center">
          &copy; {new Date().getFullYear()} Champion Sports. All rights reserved.
        </div>
      </footer>

      <Cart />
      <LiveChat />
      <AISearch />
      <ExitIntentModal />
    </div>
  );
}
