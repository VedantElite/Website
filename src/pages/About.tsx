import React from 'react';

export function About() {
  return (
    <div className="w-full">
      <div className="max-w-3xl bg-white rounded-3xl border border-slate-200 p-8 md:p-12 my-8 shadow-sm">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-8">The Champion Legacy</h1>
        <div className="space-y-6 text-slate-600 text-base leading-relaxed">
          <p>
            Established in the heart of Pune on Fergusson College Road, Champion Sports has been equipping athletes, enthusiasts, and beginners with top-tier gear for over two decades.
          </p>
          <p>
            We believe that every athlete deserves access to the right equipment. That’s why we meticulously source our inventory, from handcrafted English Willow cricket bats to aerodynamic cycling helmets. 
          </p>
          <p className="border-l-4 border-orange-500 pl-6 my-8 italic font-medium text-slate-700 bg-slate-50 py-4 pr-4 rounded-r-xl">
            "Assured good quality and reasonable pricing hence a choice of place for many." - Customer Review
          </p>
          <p>
            With our new AI-powered platform, we're bringing our renowned in-store expertise online. Whether you need a fit check, equipment recommendations, or just have a quick query, our AI assistant and expert staff are here to help you perform at your best.
          </p>
        </div>
      </div>
    </div>
  );
}
