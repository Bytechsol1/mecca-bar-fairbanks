import React from 'react';
import { Clock, Phone } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2574&auto=format&fit=crop"
          alt="Bar Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/80 to-transparent" />
        <div className="absolute inset-0 bg-midnight/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-rush/30 bg-midnight/50 backdrop-blur-sm text-gold-rush text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-rush opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-rush"></span>
          </span>
          19 Years in Business
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 tracking-tight uppercase shadow-xl">
          The <span className="text-gold-rush">Mecca</span> Bar
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-200 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
          The heart of Downtown Fairbanks. A historic gathering place for locals, visitors, and storytellers alike.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
           <a 
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 bg-gold-rush text-midnight font-bold rounded hover:bg-white transition-colors uppercase tracking-widest text-sm"
           >
            View Menu
           </a>
           <a 
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white text-white font-bold rounded hover:bg-white/10 transition-colors uppercase tracking-widest text-sm"
           >
            Visit Us
           </a>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
                <Clock size={16} className="text-gold-rush" />
                <span>Open Today: 10:00 am - 2:00 am</span>
            </div>
            <div className="hidden md:block w-1 h-1 bg-slate-600 rounded-full"></div>
            <div className="flex items-center gap-2">
                <Phone size={16} className="text-gold-rush" />
                <span>(907) 456-6320</span>
            </div>
        </div>
      </div>
    </div>
  );
};