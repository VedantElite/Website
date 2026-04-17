import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export function Contact() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">Contact Us</h1>
          <p className="text-slate-500 text-base mb-12 leading-relaxed">
            Have a question? Visit our store or drop us a line. We are here to help you gear up.
          </p>
          
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center shrink-0">
                 <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Store Location</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  759/52, Fergusson College Rd, <br/>
                  Pulachi Wadi, Deccan Gymkhana, <br/>
                  Pune, Maharashtra 411004
                </p>
              </div>
            </div>
            <div className="flex gap-4">
               <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center shrink-0">
                 <Phone size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Phone</h3>
                <p className="text-slate-500 text-sm">096739 96614</p>
              </div>
            </div>
            <div className="flex gap-4">
               <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center shrink-0">
                 <Clock size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Hours</h3>
                <p className="text-slate-500 text-sm">Open daily until 8:30 pm</p>
              </div>
            </div>
            <div className="flex gap-4">
               <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center shrink-0">
                 <Mail size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                <p className="text-slate-500 text-sm">info@championsports.in</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-extrabold text-2xl text-slate-900 mb-6 tracking-tight">Send a Message</h3>
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
              <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-slate-400 focus:bg-white outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-slate-400 focus:bg-white outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
              <textarea required rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-slate-400 focus:bg-white outline-none transition-colors resize-none"></textarea>
            </div>
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-colors text-sm">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
