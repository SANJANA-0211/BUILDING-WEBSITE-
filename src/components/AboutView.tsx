import React from 'react';
import { PageView } from '../types';

interface AboutViewProps {
  onNavigate: (page: PageView) => void;
  onOpenWhatsApp: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigate,
  onOpenWhatsApp,
}) => {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HERO FOUNDER SPOTLIGHT */}
      <section className="relative w-full overflow-hidden pb-14 pt-8 md:pt-12 bg-[#fcf9f5]">
        <div className="absolute -top-32 right-1/4 w-96 h-96 bg-[#ff5e15]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#b98b44]/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fcd8ca]/60 text-[#2a170f] text-xs uppercase tracking-widest font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#ff5e15] animate-pulse"></span>
              Founder Genesis & Laboratory Standards
            </span>
            <span className="text-[#5b4138] text-xs font-semibold hidden sm:inline">
              • CFTRI Mysore Alum • Pune Facility
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div>
                <span className="text-xs uppercase text-[#a93800] tracking-widest font-extrabold block mb-2">
                  Uncompromising Fuel
                </span>
                <h1 className="text-3xl sm:text-5xl font-black text-[#1c1c1a] tracking-tight leading-none uppercase">
                  Born from Frustration with Fake{' '}
                  <span className="text-[#ff5e15] italic font-black">“Healthy”</span> Indian Snacks.
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#5b4138] leading-relaxed">
                Meet <strong className="text-[#1c1c1a] font-bold">Arjun Sharma</strong>, Food Scientist (CFTRI Mysore graduate) and competitive powerlifter who got tired of imported chalky bars and sugar-loaded Indian “protein” snacks disguised as clean nutrition.
              </p>

              {/* Athlete Stat Strip */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-[#f0ede9] rounded-xl shadow-sm border border-[#e5e2de]">
                  <span className="block text-2xl font-black text-[#ff5e15]">
                    520<span className="text-xs font-normal text-[#5b4138]">kg</span>
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#5b4138]">
                    Powerlifting Total
                  </span>
                </div>
                <div className="p-3 bg-[#f0ede9] rounded-xl shadow-sm border border-[#e5e2de]">
                  <span className="block text-2xl font-black text-[#1c1c1a]">500+</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#5b4138]">
                    Lab Batches Tested
                  </span>
                </div>
                <div className="p-3 bg-[#f0ede9] rounded-xl shadow-sm border border-[#e5e2de]">
                  <span className="block text-2xl font-black text-[#7e5713]">
                    0<span className="text-xs font-normal text-[#5b4138]">g</span>
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#5b4138]">
                    Maltitol / Corn Syrup
                  </span>
                </div>
              </div>

              {/* Key Quote Card */}
              <div className="relative mt-2 p-5 rounded-xl bg-[#f6f3ef] shadow-md overflow-hidden border border-[#e5e2de]">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#ff5e15]"></div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[32px] text-[#ff5e15] shrink-0 opacity-80">
                    format_quote
                  </span>
                  <div className="flex flex-col gap-1">
                    <blockquote className="text-xs sm:text-sm text-[#1c1c1a] italic font-medium leading-relaxed">
                      “Our promise to Indian athletes: What’s printed on the front label is verified inside the lab. Not a single gram of cheap soy filler, inflated collagen, or hidden invert sugar syrups.”
                    </blockquote>
                    <div className="flex items-center gap-2 pt-2">
                      <span className="text-xs uppercase text-[#a93800] font-bold">Arjun Sharma</span>
                      <span className="text-[#5b4138] text-xs">•</span>
                      <span className="text-xs text-[#5b4138]">Founder & Chief Formulator, ProteiNX</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action CTA Group */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('products-and-nutrition')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff5e15] text-white text-xs uppercase font-extrabold tracking-wider hover:bg-[#a93800] transition-all active:scale-95 shadow-[0_8px_20px_rgba(255,94,21,0.25)] cursor-pointer"
                >
                  <span>Taste The Difference</span>
                  <span className="material-symbols-outlined text-[18px]">bolt</span>
                </button>
                <a
                  href="#lab-standards"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#eae8e4] text-[#1c1c1a] text-xs uppercase font-bold tracking-wider hover:bg-[#e5e2de] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px] text-[#7e5713]">biotech</span>
                  <span>Review Lab Standards</span>
                </a>
              </div>
            </div>

            {/* Right Column: Founder Portrait */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl p-2.5 border border-[#e5e2de]">
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#f0ede9]">
                    <img
                      alt="Arjun Sharma - Founder of ProteiNX and Food Scientist"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYNChTlbV-wTrHEQcNrKPnQiK3MJwcMVetxSUR7GT8Q4N4K-myShLicZ3NcjSjYjw3_crEx45fUcBSRnmIBmDZTlKse21371Pqh7SlTcG0GuaLrpkP-isJIekrkrgjdVRo5VUvzD1wzQ2jJZPZj7vwxn9P8El1Hxw5tsTM4cb6bARS2K1_WvLgO3GbqQBR2Z-F76-f7I5igmg4tPUMGUG5P0or5u1N_rSWad3dMQp6rhPPKZyXEmMhNw"
                    />

                    {/* Floating Certificate Chip */}
                    <div className="absolute top-3 left-3 bg-[#31302e]/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-lg">
                      <span className="material-symbols-outlined text-[16px] text-[#ff5e15]">verified_user</span>
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-[#ffdbcf]">CFTRI Certified</span>
                        <span className="text-[11px] font-semibold">Batch #NX-044 Passed</span>
                      </div>
                    </div>

                    {/* Bottom Macro Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-lg flex items-center justify-between border border-[#e5e2de]">
                      <div className="flex items-center gap-2">
                        <span className="p-2 rounded-lg bg-[#ff5e15]/15 text-[#ff5e15]">
                          <span className="material-symbols-outlined text-[20px]">fitness_center</span>
                        </span>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#5b4138] font-bold">
                            Formulated For
                          </p>
                          <p className="text-xs text-[#1c1c1a] font-bold">Raw Hypertrophy & Digestion</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-[#fcd8ca] text-[10px] uppercase font-bold text-[#2a170f]">
                        21g Whey Isol.
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 px-2 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#1c1c1a] font-extrabold">Arjun Sharma, M.Sc.</p>
                      <p className="text-xs text-[#5b4138]">Food Technology & Enzymology</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-7 h-7 rounded-full bg-[#f0ede9] flex items-center justify-center text-[#5b4138]">
                        <span className="material-symbols-outlined text-[16px]">science</span>
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#f0ede9] flex items-center justify-center text-[#5b4138]">
                        <span className="material-symbols-outlined text-[16px]">sports_handball</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE 4 NON-NEGOTIABLE LAB STANDARDS */}
      <section className="w-full bg-[#f6f3ef] py-14 border-t border-[#e5e2de]" id="lab-standards">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase text-[#a93800] tracking-widest font-bold">
                Science Meets Transparency
              </span>
              <h2 className="text-2xl sm:text-4xl text-[#1c1c1a] font-black uppercase tracking-tight mt-1">
                Our 4 Non-Negotiable Lab Standards
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5b4138] max-w-md">
              Most commercial bars are designed by marketing teams and outsourced to low-bid candy manufacturers. ProteiNX is engineered from the molecule up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white shadow-sm border border-[#e5e2de] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#ff5e15]/15 text-[#ff5e15] flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[26px]">block</span>
                </div>
                <span className="text-xs text-[#a93800] uppercase font-bold tracking-widest">
                  Standard 01
                </span>
                <h3 className="text-lg font-bold text-[#1c1c1a] mt-1 mb-2">Zero Cheap Fillers</h3>
                <p className="text-xs text-[#5b4138] leading-relaxed">
                  No maltitol spikes that ruin insulin sensitivity, zero palm fat, zero filler gelatin, and absolutely no cheap soy-isolate dusting.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#e5e2de]">
                <span className="text-[11px] uppercase tracking-wider text-[#2a170f] font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#7e5713]">check_circle</span>
                  100% Whey Isolate Only
                </span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white shadow-sm border border-[#e5e2de] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#b98b44]/20 text-[#7e5713] flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[26px]">eco</span>
                </div>
                <span className="text-xs text-[#7e5713] uppercase font-bold tracking-widest">
                  Standard 02
                </span>
                <h3 className="text-lg font-bold text-[#1c1c1a] mt-1 mb-2">Clean Indian Sourcing</h3>
                <p className="text-xs text-[#5b4138] leading-relaxed">
                  Mamra almonds from Kashmir, single-origin shade-grown Arabica from Chikmagalur hills, and premium micro-filtered dairy proteins.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#e5e2de]">
                <span className="text-[11px] uppercase tracking-wider text-[#2a170f] font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#7e5713]">check_circle</span>
                  Direct Farm Partnerships
                </span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white shadow-sm border border-[#e5e2de] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#fcd8ca] text-[#2a170f] flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[26px]">qr_code_scanner</span>
                </div>
                <span className="text-xs text-[#a93800] uppercase font-bold tracking-widest">
                  Standard 03
                </span>
                <h3 className="text-lg font-bold text-[#1c1c1a] mt-1 mb-2">Batch QR Transparency</h3>
                <p className="text-xs text-[#5b4138] leading-relaxed">
                  Every single wrapper carries a unique batch QR code directing you straight to the independent Eurofins Certificate of Analysis (CoA).
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#e5e2de]">
                <span className="text-[11px] uppercase tracking-wider text-[#2a170f] font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#7e5713]">check_circle</span>
                  FSSAI & Heavy Metals Clear
                </span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white shadow-sm border border-[#e5e2de] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#ff5e15]/10 text-[#a93800] flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[26px]">replace_image</span>
                </div>
                <span className="text-xs text-[#a93800] uppercase font-bold tracking-widest">
                  Standard 04
                </span>
                <h3 className="text-lg font-bold text-[#1c1c1a] mt-1 mb-2">DigeZyme® Infused</h3>
                <p className="text-xs text-[#5b4138] leading-relaxed">
                  Protease and Papain multienzyme complex added directly into the matrix to eliminate post-workout heaviness and protein bloating entirely.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#e5e2de]">
                <span className="text-[11px] uppercase tracking-wider text-[#2a170f] font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#7e5713]">check_circle</span>
                  Zero GI Distress Guarantee
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE ORIGIN TIMELINE */}
      <section className="w-full py-14 bg-[#fcf9f5]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs uppercase text-[#a93800] tracking-widest font-bold">
              The Journey
            </span>
            <h2 className="text-2xl sm:text-4xl text-[#1c1c1a] font-black uppercase tracking-tight mt-1">
              From a 200 Sq Ft R&D Kitchen to National Podiums
            </h2>
            <p className="text-xs sm:text-sm text-[#5b4138] mt-2">
              How a stubborn food technologist transformed an athlete’s diet crisis into India’s most bio-available protein nutrition system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col p-5 rounded-2xl bg-[#f6f3ef] border border-[#e5e2de] shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-black text-[#ff5e15]">2021</span>
                <span className="px-2 py-0.5 rounded bg-white text-[#5b4138] text-[10px] font-bold">
                  Bangalore
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#1c1c1a] mb-2">The Lab Revelation</h4>
              <p className="text-xs text-[#5b4138] leading-relaxed">
                Arjun HPLC-tested 18 top-selling bars in Indian gyms. 14 failed crude protein assays by over 35%, masking maltitol syrup and hydrogenated palm oil as healthy fiber.
              </p>
            </div>

            <div className="flex flex-col p-5 rounded-2xl bg-[#f6f3ef] border border-[#e5e2de] shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-black text-[#a93800]">2022</span>
                <span className="px-2 py-0.5 rounded bg-white text-[#5b4138] text-[10px] font-bold">
                  Indiranagar
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#1c1c1a] mb-2">500 Kitchen Experiments</h4>
              <p className="text-xs text-[#5b4138] leading-relaxed">
                Formulating in an Indiranagar lab with small batch mixers. Refusing synthetic binders, he paired roasted Karnataka almonds with Belgian dark cacao and plant bio-enzymes.
              </p>
            </div>

            <div className="flex flex-col p-5 rounded-2xl bg-[#f6f3ef] border border-[#e5e2de] shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-black text-[#7e5713]">2023</span>
                <span className="px-2 py-0.5 rounded bg-white text-[#5b4138] text-[10px] font-bold">
                  50 Gyms
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#1c1c1a] mb-2">Gym Blind Taste-Tests</h4>
              <p className="text-xs text-[#5b4138] leading-relaxed">
                Unlabeled samples distributed across 50 powerlifting and CrossFit boxes. 92% of athletes picked the prototype texture over legacy US imported bars.
              </p>
            </div>

            <div className="flex flex-col p-5 rounded-2xl bg-[#ff5e15] text-white shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-black text-white">2024+</span>
                <span className="px-2 py-0.5 rounded bg-black/20 text-white text-[10px] font-bold">
                  Pune Facility
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mb-2">Pan-India Scaling</h4>
              <p className="text-xs text-white/90 leading-relaxed">
                Commissioning our HACCP and FSSAI state-of-the-art facility in Pune, delivering over 150,000 bars monthly to lifters across Bharat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Callout */}
      <section className="w-full py-12 bg-[#f6f3ef] text-center border-t border-[#e5e2de]">
        <div className="max-w-2xl mx-auto px-4 flex flex-col items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f0ede9] text-[#1c1c1a] text-xs font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-[14px] text-[#ff5e15]">mark_email_read</span>
            Direct Founder Access
          </span>
          <h2 className="text-2xl sm:text-3xl uppercase font-black text-[#1c1c1a]">
            Have a Question About Our Lab Formulations?
          </h2>
          <p className="text-xs sm:text-sm text-[#5b4138] leading-relaxed">
            Arjun personally answers feedback from lifters, endurance runners, and coaches. Send a message with your nutrition inquiries or request wholesale documentation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff5e15] text-white text-xs uppercase font-extrabold tracking-wider hover:bg-[#a93800] transition-all shadow-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              Write Directly to Arjun
            </button>
            <button
              onClick={() => onNavigate('bulk-orders-for-gyms')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white border border-[#e5e2de] text-[#1c1c1a] text-xs uppercase font-bold tracking-wider hover:bg-gray-100 transition-all cursor-pointer"
            >
              <span>Explore Gym Wholesale</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
