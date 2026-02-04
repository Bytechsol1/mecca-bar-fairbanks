import React, { useState } from 'react';
import { Star, Quote, Send } from 'lucide-react';

interface Review {
  author: string;
  location?: string;
  date: string;
  title: string;
  content: string;
  rating: number;
  source: string;
}

const initialReviews: Review[] = [
  {
    author: "Jennifer P",
    location: "San Diego, California",
    date: "02/10/2020",
    title: "Winter Alaska trip",
    content: "Our tour group actually told us not to go to this establishment, so naturally, we felt it necessary to pay it a visit. It was stupendous. Most of the patrons were Native Alaskans, and they were friendly, amiable people.",
    rating: 5,
    source: "TripAdvisor"
  },
  {
    author: "Mindy L",
    location: "Columbus, Ohio",
    date: "09/15/2024",
    title: "Dive bar in downtown Fairbanks",
    content: "We stopped by today for drink and to get out the rain. Our barkeep there was very friendly and helpful with giving us tips today for Fairbanks sites to see while we were here.",
    rating: 4,
    source: "TripAdvisor"
  },
  {
    author: "Tresa G",
    location: "Alaska",
    date: "09/12/2024",
    title: "Alaskan Culture",
    content: "This bar is a great place to go when you are downtown, a visitor, an Alaskan or a regular. This is the only native bar that is still in existence in Fairbanks.",
    rating: 5,
    source: "TripAdvisor"
  },
  {
    author: "Ella W",
    location: "Fairbanks, Alaska",
    date: "04/20/2021",
    title: "Birthday Drinks",
    content: "Fun bar downtown Fairbanks, Everyone was having a good time, staff are very friendly. Drinks were a little high for the glass size but good atmosphere.",
    rating: 4,
    source: "TripAdvisor"
  }
];

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [isWriting, setIsWriting] = useState(false);
  
  // Form State
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    const newReview: Review = {
      author: name,
      date: new Date().toLocaleDateString('en-US'),
      title: title || "Visitor Review",
      content: comment,
      rating: rating,
      source: "Website",
      location: "Visitor"
    };

    setReviews([newReview, ...reviews]);
    
    // Reset form
    setName("");
    setRating(5);
    setComment("");
    setTitle("");
    setIsWriting(false);
  };

  return (
    <section id="reviews" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-rush font-medium tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-4xl font-display font-bold text-white mt-2">What People Say</h2>
        </div>

        {/* Review Form Toggle */}
        <div className="flex justify-center mb-12">
            {!isWriting ? (
                <button 
                    onClick={() => setIsWriting(true)}
                    className="px-8 py-3 bg-gold-rush text-midnight font-bold rounded hover:bg-white transition-colors uppercase tracking-widest text-sm"
                >
                    Write a Review
                </button>
            ) : (
                <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-midnight p-8 rounded-xl border border-slate-700 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white">Leave a Review</h3>
                        <button type="button" onClick={() => setIsWriting(false)} className="text-slate-400 hover:text-white">Cancel</button>
                    </div>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Your Name</label>
                            <input 
                                type="text" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:outline-none focus:border-gold-rush transition-colors"
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Title</label>
                            <input 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:outline-none focus:border-gold-rush transition-colors"
                                placeholder="Great atmosphere!"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase text-slate-500 font-bold mb-2">Rating</label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button 
                                        key={star} 
                                        type="button"
                                        onClick={() => setRating(star)}
                                        className="focus:outline-none transition-transform hover:scale-110"
                                    >
                                        <Star 
                                            size={24} 
                                            className={`${star <= rating ? 'fill-gold-rush text-gold-rush' : 'text-slate-600'}`} 
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Review</label>
                            <textarea 
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:outline-none focus:border-gold-rush transition-colors h-32"
                                placeholder="Tell us about your experience..."
                                required
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full py-4 bg-gold-rush text-midnight font-bold rounded hover:bg-white transition-colors uppercase tracking-widest text-sm flex items-center justify-center gap-2"
                        >
                            <Send size={16} /> Submit Review
                        </button>
                    </div>
                </form>
            )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-midnight p-8 rounded-xl border border-slate-800 relative group hover:border-slate-700 transition-all">
              <Quote className="absolute top-6 right-6 text-slate-800 group-hover:text-gold-rush/20 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={`${i < review.rating ? 'fill-gold-rush text-gold-rush' : 'text-slate-700'}`} 
                  />
                ))}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{review.title}</h3>
              <p className="text-slate-400 mb-6 italic leading-relaxed">"{review.content}"</p>

              <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                <div>
                  <p className="text-white font-medium">{review.author}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    {review.location && <span>{review.location}</span>}
                    {review.location && <span>•</span>}
                    <span className={`${review.source === 'Website' ? 'text-gold-rush' : ''}`}>{review.source}</span>
                  </div>
                </div>
                <div className="text-xs text-slate-600 font-mono">
                  {review.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};