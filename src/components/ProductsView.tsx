import React, { useState } from 'react';
import { PRODUCTS } from '../data/mockData';

interface ProductsViewProps {
  onAddToCart: (productId: string, boxFormat: '6' | '12') => void;
  onOpenWhatsApp: () => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  onAddToCart,
  onOpenWhatsApp,
}) => {
  const [filter, setFilter] = useState<'all' | 'whey' | 'plant' | 'keto' | 'pack'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'protein' | 'price-low' | 'price-high'>('popular');
  const [packFormats, setPackFormats] = useState<Record<string, '6' | '12'>>({
    'belgian-dark-chocolate': '6',
    'alphonso-mango-almond': '6',
    'royal-kesar-pista': '6',
    'salted-caramel-cold-brew': '6',
    'peanut-butter-cocoa': '6',
    'ultimate-variety-pack': '12',
  });

  // Subscription planner states
  const [subCadence, setSubCadence] = useState<'2weeks' | 'monthly'>('2weeks');
  const [subBoxSize, setSubBoxSize] = useState<'6' | '12'>('12');
  const [subToast, setSubToast] = useState(false);

  // Filter products
  let list = PRODUCTS.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  // Sort products
  list = [...list].sort((a, b) => {
    if (sortBy === 'protein') return b.protein - a.protein;
    if (sortBy === 'price-low') return a.prices.boxOf6 - b.prices.boxOf6;
    if (sortBy === 'price-high') return b.prices.boxOf6 - a.prices.boxOf6;
    return b.reviewsCount - a.reviewsCount;
  });

  const subPrice = subBoxSize === '12' ? 1119 : 599;
  const subMrp = subBoxSize === '12' ? 1399 : 749;

  return (
    <div className="flex flex-col w-full">
      {/* Hero Header */}
      <section className="relative w-full bg-[#f6f3ef] overflow-hidden pb-10 pt-8 border-b border-[#e5e2de]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#fcd8ca]/70 text-[#785d52] text-xs uppercase font-bold tracking-wider">
              <span className="material-symbols-outlined text-[14px] text-[#ff5e15]">bolt</span>
              Clinical Batch #409 Certified
            </span>
            <span className="text-gray-300">•</span>
            <span className="text-xs uppercase tracking-wider text-[#5b4138] font-semibold">
              Pan-India Express Dispatch
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <h1 className="text-3xl sm:text-5xl uppercase tracking-tight font-black text-[#1c1c1a]">
                Engineered Fuel for <span className="text-[#ff5e15]">Peak Performance</span>
              </h1>
              <p className="text-sm sm:text-base text-[#5b4138]">
                Choose from our high-whey, vegan, and keto-crafted protein bars with transparent macro profiles and zero artificial fillers.
              </p>
            </div>

            {/* Macro bento strip */}
            <div className="flex items-center gap-2 p-2 rounded-xl bg-white shadow-sm border border-[#e5e2de]">
              <div className="px-4 py-2 rounded bg-[#f0ede9] text-center">
                <span className="block text-2xl font-black text-[#a93800] leading-none">21g</span>
                <span className="text-[10px] text-[#5b4138] uppercase font-bold tracking-wider">Max Whey</span>
              </div>
              <div className="px-4 py-2 rounded bg-[#f0ede9] text-center">
                <span className="block text-2xl font-black text-[#1c1c1a] leading-none">0g</span>
                <span className="text-[10px] text-[#5b4138] uppercase font-bold tracking-wider">Added Sugar</span>
              </div>
              <div className="px-4 py-2 rounded bg-[#f0ede9] text-center">
                <span className="block text-2xl font-black text-[#7e5713] leading-none">5.2g</span>
                <span className="text-[10px] text-[#5b4138] uppercase font-bold tracking-wider">BCAAs</span>
              </div>
            </div>
          </div>

          {/* Filter Controls & Sorter Bar */}
          <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: 'all', label: 'All Flavors (6)' },
                { id: 'whey', label: 'Whey Isolate (21g)' },
                { id: 'plant', label: '100% Plant Pea & Rice (18g)' },
                { id: 'keto', label: 'Keto Low-Carb (3g Net)' },
                { id: 'pack', label: 'Variety Sample Packs' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setFilter(btn.id as any)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-xs uppercase font-bold tracking-wider transition-all cursor-pointer ${
                    filter === btn.id
                      ? 'bg-[#2a170f] text-[#ffdbcf] shadow-sm'
                      : 'bg-[#f0ede9] text-[#1c1c1a] hover:bg-[#eae8e4]'
                  }`}
                  type="button"
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
              <span className="text-xs uppercase tracking-wider text-[#5b4138] font-bold">Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 rounded-lg bg-white border border-[#e5e2de] text-xs font-bold uppercase cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="protein">Highest Protein</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((prod) => {
            const format = packFormats[prod.id] || '6';
            const price = format === '12' ? prod.prices.boxOf12 : prod.prices.boxOf6;

            return (
              <article
                key={prod.id}
                className="flex flex-col justify-between rounded-2xl bg-white p-4 sm:p-5 shadow-sm hover:shadow-xl transition-all border border-[#e5e2de]"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    {prod.badge ? (
                      <span className="px-2 py-0.5 rounded bg-[#ff5e15] text-white text-[10px] uppercase tracking-wider font-extrabold">
                        {prod.badge}
                      </span>
                    ) : (
                      <span className="text-[10px] text-[#5b4138] uppercase font-bold">Batch Verified</span>
                    )}
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7e5713]">
                      <span className="material-symbols-outlined text-[14px]">star</span>
                      {prod.rating} ({prod.reviewsCount})
                    </span>
                  </div>

                  <div className="relative w-full h-52 rounded-xl bg-[#f6f3ef] overflow-hidden flex items-center justify-center p-3">
                    <img
                      src={prod.image}
                      alt={prod.altText}
                      className="w-full h-full object-cover rounded-lg transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#2a170f]/90 backdrop-blur-md px-2.5 py-1 rounded text-[#ffdbcf] text-[10px] uppercase tracking-wider font-bold">
                      {prod.tag}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase text-[#a93800] tracking-wider font-bold">
                      {prod.series}
                    </span>
                    <h3 className="text-base font-extrabold text-[#1c1c1a] uppercase">{prod.name}</h3>
                    <p className="text-xs text-[#5b4138] pt-1 line-clamp-2">{prod.description}</p>
                  </div>

                  {/* Macro Strip */}
                  <div className="grid grid-cols-3 gap-1.5 py-2 px-2.5 rounded-xl bg-[#f0ede9]">
                    <div className="text-center">
                      <span className="block text-base font-black text-[#a93800]">{prod.protein}g</span>
                      <span className="text-[10px] uppercase text-[#5b4138] font-bold">Protein</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-base font-black text-[#1c1c1a]">{prod.calories}</span>
                      <span className="text-[10px] uppercase text-[#5b4138] font-bold">Kcal</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-base font-black text-[#7e5713]">{prod.sugar}g</span>
                      <span className="text-[10px] uppercase text-[#5b4138] font-bold">Sugar</span>
                    </div>
                  </div>

                  {/* Pack size selector */}
                  <div className="flex flex-col gap-1.5 pt-1">
                    <span className="text-[10px] uppercase font-bold text-[#5b4138] tracking-wider">
                      Select Box Format:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPackFormats({ ...packFormats, [prod.id]: '6' })}
                        className={`text-left p-2 rounded-lg transition-all border ${
                          format === '6'
                            ? 'border-[#ff5e15] bg-[#ffdbcf]/40 text-[#a93800]'
                            : 'border-[#e5e2de] bg-white text-[#1c1c1a]'
                        }`}
                      >
                        <span className="block text-[11px] font-bold uppercase">Box of 6</span>
                        <span className="text-xs font-black text-[#a93800]">₹{prod.prices.boxOf6}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPackFormats({ ...packFormats, [prod.id]: '12' })}
                        className={`text-left p-2 rounded-lg transition-all border ${
                          format === '12'
                            ? 'border-[#ff5e15] bg-[#ffdbcf]/40 text-[#a93800]'
                            : 'border-[#e5e2de] bg-white text-[#1c1c1a]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="block text-[11px] font-bold uppercase">Box of 12</span>
                          <span className="text-[8px] px-1 rounded bg-[#fcd8ca] text-[#2a170f] font-extrabold uppercase">
                            Save 15%
                          </span>
                        </div>
                        <span className="text-xs font-black text-[#a93800]">₹{prod.prices.boxOf12}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-2 flex items-center justify-between gap-3 border-t border-[#e5e2de]">
                  <div>
                    <span className="block text-lg font-black text-[#1c1c1a]">₹{price}</span>
                    <span className="text-[11px] text-[#5b4138]">Single: ₹{prod.singleBarPrice}/bar</span>
                  </div>
                  <button
                    onClick={() => onAddToCart(prod.id, format)}
                    className="px-4 py-2.5 rounded-lg bg-[#ff5e15] hover:bg-[#a93800] text-white text-xs uppercase font-extrabold tracking-wider transition-all active:scale-95 flex items-center gap-1.5 shadow-md cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                    Add To Cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Deep Nutritional Transparency Breakdown & Clean Label Guarantee */}
      <section className="w-full bg-[#f6f3ef] py-14 border-t border-[#e5e2de]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-xl">
              <span className="text-xs uppercase text-[#a93800] font-bold tracking-wider">
                Absolute Lab Honesty
              </span>
              <h2 className="text-2xl sm:text-4xl uppercase tracking-tight text-[#1c1c1a] font-black mt-1">
                Full Spectrum Nutritional Breakdown
              </h2>
              <p className="text-xs sm:text-sm text-[#5b4138] mt-1.5">
                Zero hidden maltitol, zero palm fats, zero deceptive net carb calculations. Every batch is independently assayed for protein bioavailability.
              </p>
            </div>
            <a
              href="#trial-box"
              onClick={onOpenWhatsApp}
              className="px-4 py-2 rounded-lg bg-white border border-[#e5e2de] text-xs uppercase font-bold tracking-wider hover:bg-gray-100 flex items-center gap-2 w-max"
            >
              <span className="material-symbols-outlined text-[16px] text-[#7e5713]">download</span>
              Download NABL Lab Report
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Table */}
            <div className="lg:col-span-7 rounded-2xl bg-white p-6 shadow-sm border border-[#e5e2de] flex flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#e5e2de]">
                <div>
                  <span className="text-xs uppercase font-bold text-[#1c1c1a]">
                    Standardized Serving: 1 Bar (60g)
                  </span>
                  <p className="text-[11px] text-[#5b4138]">Reference recipe: Belgian Dark Chocolate Fudge Crisp</p>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#fcd8ca] text-[#2a170f] text-[10px] font-black uppercase">
                  100% Bioavailable
                </span>
              </div>

              <div className="flex flex-col gap-1.5 text-xs text-[#1c1c1a]">
                <div className="flex items-center justify-between p-2 rounded bg-[#f6f3ef] font-bold">
                  <span>Energy (Calories)</span>
                  <span className="text-sm font-black text-[#a93800]">190 kcal</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="font-semibold">Total Protein (Whey Isolate + Milk Protein)</span>
                  <span className="font-bold">21.0 g</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1 bg-[#f6f3ef]/50 rounded text-[#5b4138]">
                  <span className="pl-4">↳ Naturally Occurring BCAAs (Leucine, Isoleucine, Valine)</span>
                  <span className="font-semibold text-[#1c1c1a]">5.2 g</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="font-semibold">Total Carbohydrates</span>
                  <span className="font-bold">14.0 g</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1 bg-[#f6f3ef]/50 rounded text-[#5b4138]">
                  <span className="pl-4">↳ Dietary Fiber (Prebiotic Soluble Corn Fiber)</span>
                  <span className="font-semibold text-[#1c1c1a]">8.0 g</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1.5 bg-[#fcd8ca]/40 rounded font-bold text-[#2a170f]">
                  <span className="pl-4">↳ Effective Net Impact Carbs</span>
                  <span>3.0 g</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="font-semibold">Total Sugars (Natural Cocoa & Dairy lactose)</span>
                  <span className="font-bold text-[#7e5713]">0.0 g Added</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="font-semibold">Total Fat (Cold-Pressed Cocoa Butter & Almonds)</span>
                  <span className="font-bold">5.5 g</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1 bg-[#f6f3ef]/50 rounded text-[#5b4138]">
                  <span className="pl-4">↳ Trans Fat / Hydrogenated Oils</span>
                  <span className="font-semibold text-[#1c1c1a]">0.0 g (0%)</span>
                </div>
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="font-semibold">Electrolyte Potassium</span>
                  <span className="font-bold">185 mg</span>
                </div>
              </div>
            </div>

            {/* Clean Guarantee */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="rounded-2xl bg-[#2a170f] text-[#ffdbcf] p-6 shadow-md border border-[#ff5e15]/30">
                <div className="flex items-center gap-2 text-[#ff5e15] mb-2">
                  <span className="material-symbols-outlined text-[24px]">verified</span>
                  <h3 className="text-base uppercase text-white font-extrabold">The Clean-Label Guarantee</h3>
                </div>
                <p className="text-xs text-[#e2bfb2] leading-relaxed mb-4">
                  Most Indian protein bars mask low-grade soy isolate with chemical fillers. At ProteiNX, our formulation oath is absolute:
                </p>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15] shrink-0 mt-0.5">
                      cancel
                    </span>
                    <div>
                      <span className="block text-xs uppercase text-white font-bold">
                        Zero Sucralose or Aspartame
                      </span>
                      <span className="text-[11px] text-[#e2bfb2]">
                        Sweetened strictly with plant Stevia leaf extract & Non-GMO monk fruit.
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15] shrink-0 mt-0.5">
                      cancel
                    </span>
                    <div>
                      <span className="block text-xs uppercase text-white font-bold">
                        Zero Palm Oil / Hydrogenated Dalda
                      </span>
                      <span className="text-[11px] text-[#e2bfb2]">
                        We use unrefined single-press cocoa butter and whole California nut pastes.
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <div>
                      <span className="block text-xs uppercase text-white font-bold">
                        Cold-Extruded, Never Baked
                      </span>
                      <span className="text-[11px] text-[#e2bfb2]">
                        Heat-free manufacturing prevents protein denaturation, guaranteeing full peptide absorption.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white shadow-sm border border-[#e5e2de] flex items-center gap-3">
                  <span className="material-symbols-outlined text-[24px] text-[#7e5713]">eco</span>
                  <div>
                    <span className="block text-[11px] uppercase font-bold text-[#1c1c1a]">Gut-Friendly</span>
                    <span className="text-xs text-[#5b4138]">No Bloating</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white shadow-sm border border-[#e5e2de] flex items-center gap-3">
                  <span className="material-symbols-outlined text-[24px] text-[#ff5e15]">workspace_premium</span>
                  <div>
                    <span className="block text-[11px] uppercase font-bold text-[#1c1c1a]">FSSAI Central</span>
                    <span className="text-xs text-[#5b4138]">Lic #10022022000412</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription & Save Widget */}
      <section className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-14">
        <div className="relative rounded-3xl bg-[#2a170f] text-white p-6 sm:p-10 overflow-hidden shadow-xl border border-[#ff5e15]/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="px-3 py-1 rounded bg-[#ff5e15] text-white text-[10px] uppercase font-black tracking-wider w-max">
                Auto-Macro Replenishment
              </span>
              <h2 className="text-2xl sm:text-4xl uppercase tracking-tight font-black text-white">
                Never Miss Your Macros: <span className="text-[#ff5e15]">Subscribe & Save 20%</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#e2bfb2] max-w-xl leading-relaxed">
                Dial in your daily protein routine. Get fresh, temperature-controlled batches dispatched automatically every week or month. Pause or cancel with a single tap.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#ffdbcf] pt-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ff5e15] text-[16px]">check</span>
                  Flat 20% Off Every Box for Life
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ff5e15] text-[16px]">check</span>
                  Free 700ml ProteiNX Shaker with 1st Box
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ff5e15] text-[16px]">check</span>
                  Zero Commitment: Swap Flavors Anytime
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ff5e15] text-[16px]">check</span>
                  Guaranteed Fresh Batch (Under 14 Days)
                </div>
              </div>
            </div>

            {/* Interactive Subscription Box */}
            <div className="lg:col-span-5 rounded-2xl bg-white p-5 text-[#1c1c1a] shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase text-[#a93800] font-bold">Configure Your Plan</span>
                <span className="px-2 py-0.5 rounded bg-[#fcd8ca] text-[#2a170f] text-[10px] uppercase font-black">
                  20% Auto-Applied
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase text-[#5b4138] font-bold block mb-1">
                  Delivery Cadence
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSubCadence('2weeks')}
                    className={`p-2.5 rounded-lg text-xs uppercase font-bold text-center border transition-all ${
                      subCadence === '2weeks'
                        ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                        : 'border-[#e5e2de] bg-white text-[#5b4138]'
                    }`}
                  >
                    Every 2 Weeks
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubCadence('monthly')}
                    className={`p-2.5 rounded-lg text-xs uppercase font-bold text-center border transition-all ${
                      subCadence === 'monthly'
                        ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                        : 'border-[#e5e2de] bg-white text-[#5b4138]'
                    }`}
                  >
                    Monthly Refill
                  </button>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase text-[#5b4138] font-bold block mb-1">
                  Box Size
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSubBoxSize('6')}
                    className={`p-2.5 rounded-lg text-xs uppercase font-bold text-center border transition-all ${
                      subBoxSize === '6'
                        ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                        : 'border-[#e5e2de] bg-white text-[#5b4138]'
                    }`}
                  >
                    1x Box of 6
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubBoxSize('12')}
                    className={`p-2.5 rounded-lg text-xs uppercase font-bold text-center border transition-all ${
                      subBoxSize === '12'
                        ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                        : 'border-[#e5e2de] bg-white text-[#5b4138]'
                    }`}
                  >
                    1x Box of 12 (Best Value)
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#f6f3ef] flex items-center justify-between border border-[#e5e2de]">
                <div>
                  <span className="text-[11px] text-[#5b4138] block">Subscription Price:</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-black text-[#a93800]">₹{subPrice}</span>
                    <span className="text-xs line-through text-[#8f7066]">₹{subMrp}</span>
                  </div>
                </div>
                <span className="text-right text-[10px] uppercase text-[#7e5713] font-bold">
                  Saves ₹{subMrp - subPrice} <br /> every cycle
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubToast(true);
                  setTimeout(() => setSubToast(false), 3000);
                }}
                className="w-full py-3 rounded-lg bg-[#ff5e15] text-white text-xs uppercase tracking-wider font-extrabold hover:bg-[#a93800] transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">bolt</span>
                {subToast ? 'Subscription Activated!' : 'Start Recurring Fuel Pass'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
