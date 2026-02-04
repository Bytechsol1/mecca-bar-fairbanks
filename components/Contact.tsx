import React from 'react';
import { Clock, MapPin, Phone, ExternalLink } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-midnight relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-rush/5 -skew-x-12 translate-x-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl font-display font-bold text-white uppercase mb-6">Visit Us</h2>
              <p className="text-slate-400 text-lg">
                Stop by for a drink, stay for the company. We're located in the heart of downtown.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg text-gold-rush">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Address</h3>
                  <p className="text-slate-400">549 2nd Ave</p>
                  <p className="text-slate-400">Fairbanks, AK 99701</p>
                  <a href="https://www.google.com/maps/dir//549+2nd+Ave,+Fairbanks,+AK+99701" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-gold-rush text-sm mt-2 hover:underline">
                    Get Directions <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg text-gold-rush">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Phone</h3>
                  <p className="text-slate-400 mb-2">(907) 456-6320</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-slate-800 p-3 rounded-lg text-gold-rush">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Hours</h3>
                  <div className="space-y-1 text-slate-400 text-sm font-mono">
                    <div className="flex justify-between w-48">
                      <span>Mon - Thu:</span>
                      <span>10:00 am - 2:00 am</span>
                    </div>
                    <div className="flex justify-between w-48 text-white font-bold">
                      <span>Fri:</span>
                      <span>10:00 am - 3:30 am</span>
                    </div>
                    <div className="flex justify-between w-48 text-white font-bold">
                      <span>Sat:</span>
                      <span>10:00 am - 3:00 am</span>
                    </div>
                    <div className="flex justify-between w-48">
                      <span>Sun:</span>
                      <span>10:00 am - 2:00 am</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-96 lg:h-auto bg-slate-800 rounded-2xl overflow-hidden border-4 border-slate-800 relative group">
            {/* Using a static map image for demo purposes since actual Google Maps Embed requires API Key. 
                In production, replace with <iframe src="https://www.google.com/maps/embed/..." /> */}
            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                 <img 
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1748&auto=format&fit=crop" 
                    alt="Map Location Visual"
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity"
                 />
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <MapPin size={48} className="text-gold-rush drop-shadow-lg animate-bounce" />
                    <span className="mt-4 bg-midnight px-4 py-2 rounded text-white font-bold shadow-lg">549 2nd Ave, Fairbanks</span>
                 </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};