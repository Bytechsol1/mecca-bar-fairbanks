import React from 'react';

interface MenuItem {
  name: string;
  price: string;
  description: string;
  image?: string;
}

interface MenuCategory {
  title: string;
  subtitle: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: "Draft & Bottles",
    subtitle: "Local Alaskan Brews & Classics",
    items: [
      {
        name: "Alaskan Amber",
        price: "$7.00",
        description: "The local legend. Rich, malty, and smooth.",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee8874a3?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Denali Stout",
        price: "$8.00",
        description: "Dark, creamy, and perfect for winter nights.",
        image: "https://images.unsplash.com/photo-1559526323-cb2f2fe2591b?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Rainier",
        price: "$5.00",
        description: "Classic American lager. Crisp and refreshing.",
        image: "https://images.unsplash.com/photo-1618183182604-0aa25f82d1c6?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Midnight Sun IPA",
        price: "$8.00",
        description: "Hoppy, piney, and distinctly Alaskan.",
        image: "https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=500&auto=format&fit=crop&q=60"
      }
    ]
  },
  {
    title: "Cocktails & Spirits",
    subtitle: "Strong Pours & Signature Mixes",
    items: [
      {
        name: "Duck Fart",
        price: "$9.00",
        description: "The Alaskan classic. Kahlúa, Bailey's, and Crown Royal layered to perfection.",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Old Fashioned",
        price: "$11.00",
        description: "Bourbon, bitters, sugar, and orange peel.",
        image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Mecca Bloody Mary",
        price: "$12.00",
        description: "Spicy house mix with a skewer of pickled goodness.",
        image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Irish Coffee",
        price: "$10.00",
        description: "Hot coffee, Irish whiskey, sugar, topped with cream.",
        image: "https://images.unsplash.com/photo-1515442261605-65987783cb6a?w=500&auto=format&fit=crop&q=60"
      }
    ]
  },
  {
    title: "Bar Snacks",
    subtitle: "Comfort Food for the Cold",
    items: [
      {
        name: "Reindeer Sausage",
        price: "$12.00",
        description: "Grilled authentic reindeer sausage with grilled onions.",
        image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Halibut Basket",
        price: "$18.00",
        description: "Fresh Alaskan halibut chunks, beer battered and fried.",
        image: "https://images.unsplash.com/photo-1579208030884-563b2f8a5501?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Dive Bar Nachos",
        price: "$14.00",
        description: "Loaded with cheese, jalapeños, olives, and salsa.",
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop&q=60"
      },
      {
        name: "Pub Wings",
        price: "$13.00",
        description: "Buffalo, BBQ, or Dry Rub. Served with ranch.",
        image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&auto=format&fit=crop&q=60"
      }
    ]
  },
  {
    title: "Wine",
    subtitle: "Simple & Satisfying",
    items: [
      {
        name: "House Red",
        price: "$8.00",
        description: "Cabernet Sauvignon or Merlot.",
      },
      {
        name: "House White",
        price: "$8.00",
        description: "Chardonnay or Pinot Grigio.",
      }
    ]
  }
];

export const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-20 bg-midnight relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-rush font-medium tracking-widest uppercase text-sm">Eat & Drink</span>
          <h2 className="text-4xl font-display font-bold text-white mt-2 uppercase">The Menu</h2>
        </div>

        <div className="space-y-20">
          {menuData.map((category, catIndex) => (
            <div key={catIndex}>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-slate-800 flex-grow"></div>
                <div className="text-center">
                  <h3 className="text-2xl font-display font-bold text-gold-rush uppercase tracking-wider">{category.title}</h3>
                  <p className="text-slate-500 text-sm mt-1">{category.subtitle}</p>
                </div>
                <div className="h-px bg-slate-800 flex-grow"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className={`group bg-slate-900/50 rounded-lg overflow-hidden border border-slate-800 hover:border-gold-rush/30 transition-all duration-300 ${!item.image ? 'lg:col-span-2' : ''}`}>
                    {item.image && (
                      <div className="h-40 overflow-hidden relative">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-white text-lg font-display tracking-wide">{item.name}</h4>
                        <span className="text-gold-rush font-bold font-mono">{item.price}</span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};