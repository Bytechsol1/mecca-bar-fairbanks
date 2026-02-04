import React from 'react';
import { Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1 rounded-sm">
                <span className="text-white font-display font-bold text-lg tracking-tighter">MB</span>
            </div>
            <span className="text-slate-400 font-display font-bold text-xl tracking-wide uppercase">Mecca Bar</span>
        </div>

        <div className="text-slate-500 text-sm text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} Mecca Bar. All rights reserved.</p>
          <div className="flex items-center justify-center md:justify-end gap-4 mt-2">
            <a href="https://www.facebook.com/Mecca-Bar-171694992915994" target="_blank" rel="noreferrer" className="hover:text-gold-rush transition-colors">
                <Facebook size={20} />
            </a>
            <span className="text-xs">Payment Method: Cash Only</span>
          </div>
        </div>

      </div>
    </footer>
  );
};