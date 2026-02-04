import React from 'react';
import { Award, Users, Beer } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-tight">
              A Fairbanks <span className="text-gold-rush">Original</span>
            </h2>
            <div className="w-20 h-1 bg-gold-rush"></div>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              Located at <span className="text-white">549 2nd Ave</span>, The Mecca Bar stands as a testament to Alaskan culture. For over 19 years, we've served as a refuge from the cold and a celebration of the midnight sun. Whether you're a regular sharing a story or a visitor just passing through, there's a stool waiting for you.
            </p>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              We pride ourselves on being a "Native Bar" that maintains the authentic spirit of downtown Fairbanks. No pretenses, just good drinks, honest people, and memories made one glass at a time.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                <div className="flex flex-col gap-2">
                    <Award className="text-gold-rush" size={32} />
                    <h3 className="font-bold text-white">Top Rated</h3>
                    <p className="text-sm text-slate-500">Local favorite on TripAdvisor</p>
                </div>
                <div className="flex flex-col gap-2">
                    <Users className="text-gold-rush" size={32} />
                    <h3 className="font-bold text-white">Community</h3>
                    <p className="text-sm text-slate-500">Where locals and travelers meet</p>
                </div>
                <div className="flex flex-col gap-2">
                    <Beer className="text-gold-rush" size={32} />
                    <h3 className="font-bold text-white">Full Bar</h3>
                    <p className="text-sm text-slate-500">Wide selection of spirits & brews</p>
                </div>
            </div>
          </div>

          <div className="relative">
             <div className="absolute -inset-4 bg-gold-rush/10 rounded-xl transform rotate-3"></div>
             <img 
                src="https://images.unsplash.com/photo-1572116469696-958721b7d6ca?q=80&w=2574&auto=format&fit=crop" 
                alt="Bartender pouring drink" 
                className="relative rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
             />
             <div className="absolute -bottom-6 -left-6 bg-midnight border border-slate-700 p-6 rounded shadow-xl max-w-xs">
                <p className="font-display text-3xl font-bold text-gold-rush">"Stupendous"</p>
                <p className="text-slate-400 text-sm mt-2">- Jennifer P, San Diego</p>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};