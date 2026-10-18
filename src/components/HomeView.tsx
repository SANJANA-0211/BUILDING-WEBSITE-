import React, { useState } from 'react';
import { PageView } from '../types';
import { PRODUCTS } from '../data/mockData';

interface HomeViewProps {
  onNavigate: (page: PageView) => void;
  onAddToCart: (productId: string, boxFormat: '6' | '12') => void;
  onOpenWhatsApp: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onAddToCart,
  onOpenWhatsApp,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [packSizes, setPackSizes] = useState<Record<string, '6' | '12'>>({
    'belgian-dark-chocolate': '12',
    'alphonso-mango-almond': '12',
    'royal-kesar-pista': '12',
  });

  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'high-protein') return p.category === 'whey';
    if (selectedCategory === 'keto') return p.category === 'keto';
    if (selectedCategory === 'plant') return p.category === 'plant';
    return true;
  });

  return (
    <div className="flex flex-col w-full">
      {/* Top Credibility Strip */}
      <section className="w-full bg-[#eae8e4] py-3 px-4 md:px-8 shadow-sm border-b border-[#e5e2de]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#5b4138]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#ffdbcd] text-[#2a170f] font-bold text-[11px] uppercase tracking-wider">
              <span className="material-symbols-outlined text-[15px] text-[#ff5e15]">bolt</span>
              Pan-India Same Day Dispatch
            </span>
            <span className="hidden md:inline text-[#e5e2de]">|</span>
            <span className="hidden md:flex items-center gap-1 font-semibold text-[#1c1c1a]">
              <span className="material-symbols-outlined text-[16px] text-[#7e5713]">verified_user</span>
              100% Grass-Fed Clean Whey
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#1c1c1a] font-bold">
              <span className="material-symbols-outlined text-[15px] text-[#ff5e15]">star</span>
              4.9/5 from 2,800+ Verified Gym Goers
            </span>
            <button
              onClick={() => onNavigate('products-and-nutrition')}
              className="text-[#a93800] hover:text-[#ff5e15] font-bold uppercase tracking-wider flex items-center gap-0.5 cursor-pointer"
            >
              View Batch Lab Reports
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative w-full bg-[#fcf9f5] pt-8 md:pt-14 pb-16 px-4 md:px-8 overflow-hidden">
        <div className="absolute -top-32 right-10 w-[520px] h-[520px] rounded-full bg-[#ff5e15]/10 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -left-28 w-[420px] h-[420px] rounded-full bg-[#b98b44]/10 blur-3xl pointer-events-none"></div>

        <div className="max-w-[1280px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#fcd8ca] text-[#785d52]">
                <span className="h-2 w-2 rounded-full bg-[#ff5e15] animate-ping"></span>
                <span className="text-xs uppercase tracking-wider font-extrabold text-[#541800]">
                  Engineered in Bengaluru • Zero Regret
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter text-[#1c1c1a] leading-[0.98]">
                RAW CRAVINGS. <br />
                <span className="text-[#ff5e15]">ZERO REGRET.</span> <br />
                21G PURE PROTEIN.
              </h1>

              <p className="text-base sm:text-lg text-[#5b4138] max-w-xl leading-relaxed">
                Built from scratch for Indian lifters, marathoners, and relentless hustlers. Formulated with zero palm oil, zero added sugar, digestive enzymes, and real Belgian dark cacao.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <div className="relative group">
                  <div className="absolute -top-3 right-3 z-10 px-2 py-0.5 rounded-full bg-[#2a170f] text-[#ffdbcf] text-[10px] font-extrabold shadow-sm animate-bounce">
                    FREE SHAKER INCLUDED
                  </div>
                  <button
                    onClick={() => {
                      onAddToCart('ultimate-variety-pack', '12');
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#ff5e15] hover:bg-[#a93800] text-white text-xs uppercase font-extrabold tracking-wider shadow-xl shadow-[#ff5e15]/25 transition-all active:scale-95 text-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">bolt</span>
                    Order Starter Box (₹899)
                  </button>
                </div>

                <button
                  onClick={() => onNavigate('products-and-nutrition')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#f0ede9] hover:bg-[#eae8e4] text-[#1c1c1a] text-xs uppercase font-bold tracking-wider transition-all text-center cursor-pointer"
                >
                  Explore Flavors & Macros
                  <span className="material-symbols-outlined text-[18px]">expand_more</span>
                </button>
              </div>

              {/* Trust Row */}
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[#5b4138]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ff5e15] text-[20px]">verified</span>
                  <span className="text-xs font-semibold">FSSAI Lic. #10823999000142</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#7e5713] text-[20px]">science</span>
                  <span className="text-xs font-semibold">Third-Party Labdoor Tested</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#a93800] text-[20px]">local_shipping</span>
                  <span className="text-xs font-semibold">Express 48h Metros Delivery</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full rounded-2xl bg-[#f0ede9] p-4 shadow-xl overflow-hidden border border-[#e5e2de]">
                <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5">
                  <span className="px-3 py-1.5 rounded-lg bg-[#2a170f] text-white text-sm uppercase tracking-tight shadow-md flex items-center gap-1.5 font-bold">
                    <span className="text-[#ff5e15] font-black">21g</span> PROTEIN
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white text-[#1c1c1a] text-[11px] font-bold shadow-sm flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a93800]"></span> 0g ADDED SUGAR
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md text-[#1c1c1a] shadow-md">
                  <div className="text-[10px] uppercase font-bold text-[#5b4138]">Energy</div>
                  <div className="text-lg font-black text-[#ff5e15]">
                    180 <span className="text-xs font-normal text-[#1c1c1a]">Kcal</span>
                  </div>
                </div>

                <div className="relative w-full h-[320px] sm:h-[380px] rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    alt="Dark Belgian chocolate chunks and crunchy almonds in ProteiNX bar"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4tcVm7toKds-Wbm_EaCap0beBygHLYKG1DaTCDDMSWKdpzPMpk7PYvdK2Neays_X1B6HLu0JrkBGOTlxuqVJ-pG9ZWzpqEG4Fj-FGGRefkzCuopi17GKnkBUz2O_VhXpFjKt0mtn6QGPz7DpYrBD8ukQw4X7LwqVriHMwcJRz0sfHDOHRJAbbqdLRtk0KRqpKyb5FbZR5nRi1gP9fUugI0EDQd1FrUI_oP1RSTRmS18KdSXniY24Usg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a170f]/80 via-transparent to-transparent"></div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-[11px] uppercase text-[#ffdbcf] tracking-wider font-semibold">
                        Top Indian Flavor
                      </span>
                      <span className="text-base font-black text-white">
                        Belgian Dark Hazelnut Crisp
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#ff5e15] text-white text-[11px] uppercase font-extrabold shadow-lg">
                      Batch #094
                    </span>
                  </div>
                </div>

                {/* Macro summary strip */}
                <div className="grid grid-cols-4 gap-2 pt-3 text-center">
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-[#e5e2de]">
                    <div className="text-sm font-black text-[#ff5e15]">21g</div>
                    <div className="text-[10px] uppercase text-[#5b4138] font-bold">Whey Isolate</div>
                  </div>
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-[#e5e2de]">
                    <div className="text-sm font-black text-[#1c1c1a]">8g</div>
                    <div className="text-[10px] uppercase text-[#5b4138] font-bold">Prebiotic Fiber</div>
                  </div>
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-[#e5e2de]">
                    <div className="text-sm font-black text-[#1c1c1a]">4.5g</div>
                    <div className="text-[10px] uppercase text-[#5b4138] font-bold">Net Carbs</div>
                  </div>
                  <div className="bg-white p-2 rounded-lg shadow-sm border border-[#e5e2de]">
                    <div className="text-sm font-black text-[#7e5713]">0g</div>
                    <div className="text-[10px] uppercase text-[#5b4138] font-bold">Maltitol</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section className="w-full bg-[#2a170f] text-white py-6 px-4 md:px-8 border-y border-[#380d00]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div>
            <span className="text-3xl font-black text-[#ff5e15] block">45,000+</span>
            <span className="text-xs text-[#dcdad6]">Daily Gym Lifters Powered</span>
          </div>
          <div>
            <span className="text-3xl font-black text-[#ffddb1] block">21.2g</span>
            <span className="text-xs text-[#dcdad6]">True Lab-Verified Protein</span>
          </div>
          <div>
            <span className="text-3xl font-black text-[#ff5e15] block">45 MINS</span>
            <span className="text-xs text-[#dcdad6]">Rapid Gut Bio-Absorption</span>
          </div>
          <div>
            <span className="text-3xl font-black text-[#ffdbcd] block">ZERO</span>
            <span className="text-xs text-[#dcdad6]">Palm Oil, Corn Syrup or Junk</span>
          </div>
        </div>
      </section>

      {/* Flagship Flavors Showcase with filter tabs */}
      <section className="w-full bg-[#fcf9f5] py-14 px-4 md:px-8" id="flavors">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8">
            <div>
              <span className="text-xs uppercase text-[#ff5e15] font-extrabold tracking-widest">
                High-Octane Flavors
              </span>
              <h2 className="text-2xl sm:text-4xl uppercase tracking-tight text-[#1c1c1a] font-extrabold mt-1">
                Handcrafted For The Serious Indian Palate
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'All Flagships' },
                { id: 'high-protein', label: '21g Whey Series' },
                { id: 'keto', label: 'Keto Low-Carb' },
                { id: 'plant', label: '100% Plant Pea & Rice' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                    selectedCategory === tab.id
                      ? 'bg-[#2a170f] text-[#ffdbcf] shadow-sm'
                      : 'bg-[#f0ede9] text-[#5b4138] hover:text-[#1c1c1a]'
                  }`}
                  type="button"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProducts.slice(0, 3).map((prod) => {
              const currentFormat = packSizes[prod.id] || '12';
              const price =
                currentFormat === '12' ? prod.prices.boxOf12 : prod.prices.boxOf6;

              return (
                <div
                  key={prod.id}
                  className="bg-[#f0ede9] rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-md hover:shadow-xl transition-all border border-[#e5e2de]"
                >
                  <div className="flex flex-col gap-3">
                    <div className="relative w-full h-52 rounded-xl overflow-hidden bg-[#e5e2de]">
                      {prod.badge && (
                        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-[#2a170f] text-[#ff5e15] text-[10px] uppercase tracking-wider font-black">
                          {prod.badge}
                        </span>
                      )}
                      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded bg-white/90 backdrop-blur text-[10px] uppercase font-bold text-[#1c1c1a] flex items-center gap-1 shadow-sm">
                        <span className="material-symbols-outlined text-[13px] text-[#7e5713]">star</span>
                        {prod.rating} ({prod.reviewsCount})
                      </span>
                      <img
                        src={prod.image}
                        alt={prod.altText}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#a93800] font-bold">
                        {prod.tag}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#1c1c1a]">{prod.name}</h3>
                      <p className="text-xs text-[#5b4138] pt-1 line-clamp-2">{prod.description}</p>
                    </div>

                    {/* Macro stats */}
                    <div className="grid grid-cols-3 gap-2 py-1 text-center">
                      <div className="p-2 rounded bg-white text-[#1c1c1a] shadow-sm">
                        <div className="text-sm font-extrabold text-[#ff5e15]">{prod.protein}g</div>
                        <div className="text-[10px] uppercase text-[#5b4138]">Protein</div>
                      </div>
                      <div className="p-2 rounded bg-white text-[#1c1c1a] shadow-sm">
                        <div className="text-sm font-extrabold">{prod.sugar}g</div>
                        <div className="text-[10px] uppercase text-[#5b4138]">Sugar</div>
                      </div>
                      <div className="p-2 rounded bg-white text-[#1c1c1a] shadow-sm">
                        <div className="text-sm font-extrabold">{prod.calories}</div>
                        <div className="text-[10px] uppercase text-[#5b4138]">Calories</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs text-[#5b4138]">
                      <span>Box of 6: ₹{prod.prices.boxOf6}</span>
                      <span>
                        Box of 12: <strong className="text-[#ff5e15]">₹{prod.prices.boxOf12}</strong>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPackSizes({ ...packSizes, [prod.id]: '6' });
                          onAddToCart(prod.id, '6');
                        }}
                        className="py-2.5 px-3 rounded-lg bg-white hover:bg-gray-100 text-[#1c1c1a] text-xs uppercase tracking-wider font-bold transition-colors text-center cursor-pointer border border-[#e5e2de]"
                      >
                        6-Pack (₹{prod.prices.boxOf6})
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPackSizes({ ...packSizes, [prod.id]: '12' });
                          onAddToCart(prod.id, '12');
                        }}
                        className="py-2.5 px-3 rounded-lg bg-[#ff5e15] hover:bg-[#a93800] text-white text-xs uppercase tracking-wider font-bold shadow-md transition-all active:scale-95 text-center flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
                        12-Pack
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Variety Box Promo Strip */}
          <div className="mt-10 p-6 rounded-2xl bg-[#ffdbcd] text-[#2a170f] flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-[#e4beb2]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#2a170f] text-[#ffdbcf] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[32px]">inventory_2</span>
              </div>
              <div>
                <h4 className="text-lg font-extrabold">Can't decide which flavor fuels your pump?</h4>
                <p className="text-xs text-[#5a4137]">
                  Get the 6-Flavor Athlete Variety Box (12 Bars, 2 of each flagship flavor) + Shaker Bottle.
                </p>
              </div>
            </div>
            <button
              onClick={() => onAddToCart('ultimate-variety-pack', '12')}
              className="px-6 py-3 rounded-lg bg-[#ff5e15] text-white hover:bg-[#a93800] text-xs uppercase tracking-wider font-extrabold shadow-md shrink-0 transition-transform active:scale-95 cursor-pointer"
            >
              Get Variety Pack (₹1,299)
            </button>
          </div>
        </div>
      </section>

      {/* Wholesale Gym Callout Banner */}
      <section className="w-full bg-[#f6f3ef] py-14 px-4 md:px-8 border-t border-[#e5e2de]">
        <div className="max-w-[1280px] mx-auto bg-[#2a170f] text-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#ff5e15]/40">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="px-3 py-1 rounded bg-[#ff5e15] text-white text-[10px] font-black uppercase tracking-wider w-max">
              Official Gym Partner Program
            </span>
            <h3 className="text-2xl sm:text-4xl uppercase font-black tracking-tight text-white">
              Run A Gym, CrossFit Box Or Fitness Cafe?
            </h3>
            <p className="text-sm text-[#e2bfb2] leading-relaxed">
              Earn up to 45% wholesale margins with India's #1 clean bar. Includes a complimentary 24-bar heavy-gauge acrylic display stand and 60-day buyback guarantee on unsold stock.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <button
              onClick={() => onNavigate('bulk-orders-for-gyms')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#ff5e15] hover:bg-[#a93800] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              Explore Gym Partner Slabs
            </button>
            <button
              onClick={onOpenWhatsApp}
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              WhatsApp B2B Desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
