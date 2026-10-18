import React, { useState } from 'react';
import { B2BApplication } from '../types';
import { WHOLESALE_TIERS, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/mockData';
import { createB2BWhatsAppUrl } from '../utils/whatsapp';

interface BulkOrdersViewProps {
  onOpenWhatsApp: (topic?: 'wholesale' | 'sample' | 'urgent', gymName?: string) => void;
  onOpenRateCard: () => void;
}

export const BulkOrdersView: React.FC<BulkOrdersViewProps> = ({
  onOpenWhatsApp,
  onOpenRateCard,
}) => {
  // Calculator state
  const [dailyBars, setDailyBars] = useState<number>(20);

  // Form state
  const [formData, setFormData] = useState<B2BApplication>({
    gymName: '',
    contactPerson: '',
    cityState: '',
    pincode: '',
    memberCount: '',
    expectedVolume: 'pro',
    whatsappNumber: '',
    gstin: '',
    freeSampleConsent: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<B2BApplication | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Calculate economics based on slider
  const monthlyVolume = dailyBars * 30;
  let wholesaleRate = 91;
  let tierLabel = 'Tier 1 (Starter - 30%)';
  if (monthlyVolume >= 300) {
    wholesaleRate = 71;
    tierLabel = 'Tier 3 (Elite - 45%)';
  } else if (monthlyVolume >= 100) {
    wholesaleRate = 80;
    tierLabel = 'Tier 2 (Pro - 38%)';
  }
  const profitPerBar = 130 - wholesaleRate;
  const estimatedMonthlyProfit = profitPerBar * monthlyVolume;

  const handleSelectTierForForm = (tierId: string) => {
    setFormData((prev) => ({ ...prev, expectedVolume: tierId }));
    const formElem = document.getElementById('partner-form');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.gymName.trim()) errors.gymName = 'Gym name is required';
    if (!formData.contactPerson.trim()) errors.contactPerson = 'Contact person name is required';
    if (!formData.cityState.trim()) errors.cityState = 'City & State is required';
    if (!/^\d{6}$/.test(formData.pincode.trim())) errors.pincode = 'Enter a valid 6-digit PIN code';
    if (!/^\d{10}$/.test(formData.whatsappNumber.trim()))
      errors.whatsappNumber = 'Enter a valid 10-digit mobile number';
    if (!formData.memberCount) errors.memberCount = 'Please select your active member range';
    if (!formData.expectedVolume) errors.expectedVolume = 'Please select expected volume tier';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const refCode = `PNX-B2B-${Math.floor(1000 + Math.random() * 9000)}`;
      const completed: B2BApplication = {
        ...formData,
        referenceId: refCode,
        submittedAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      setSubmittedApp(completed);
      setIsSubmitting(false);

      // Scroll smoothly to confirmation banner
      const banner = document.getElementById('form-success-banner');
      if (banner) {
        banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 700);
  };

  const handleOpenWhatsAppFromHero = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      'Hi ProteiNX! I run a fitness facility and want wholesale rate details and the free sample kit.'
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSendAppToWhatsApp = () => {
    if (!submittedApp) return;
    const url = createB2BWhatsAppUrl(submittedApp);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const faqs = [
    {
      q: 'What is the shelf life of the protein bars?',
      a: 'Every batch of ProteiNX has an 8-month sealed shelf life. Because our reorder cycle averages 14 days among partnered gyms, stock rarely sits on your shelf for more than 3 weeks.',
    },
    {
      q: 'How does the 60-Day Unsold Stock Buyback work?',
      a: 'Zero financial risk. If your members don’t purchase the stock within 60 days, we arrange a free courier pickup of unopened master boxes and issue a 100% refund immediately.',
    },
    {
      q: 'Can we mix different flavors in a single 50-bar order?',
      a: 'Yes! All wholesale orders allow custom assortment across Dark Hazelnut Crunch, Salted Caramel Whey, and Belgian Dark Chocolate with zero surcharge.',
    },
    {
      q: 'Do you provide GST credit invoices?',
      a: 'Yes, full 18% GST input credit invoices are automatically dispatched digitally with every wholesale order, helping optimize your gym’s quarterly tax liabilities.',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* B2B HERO BANNER */}
      <section className="relative w-full overflow-hidden bg-[#f6f3ef] pb-12 sm:pb-16 pt-8 md:pt-12">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#ff5e15]/10 blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/3 -bottom-20 w-80 h-80 rounded-full bg-[#fcd8ca]/40 blur-2xl pointer-events-none"></div>

        <div className="max-w-[1280px] mx-auto px-4 md:px-8 relative z-10">
          {/* Top Micro Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#2a170f] text-[#ffdbcf] text-xs uppercase font-bold tracking-wider">
              <span className="material-symbols-outlined text-[15px] text-[#ff5e15]">bolt</span>
              Official Gym Partner Program 2025
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#fcd8ca] text-[#785d52] text-xs uppercase font-bold tracking-wider">
              <span className="material-symbols-outlined text-[14px]">local_shipping</span>
              Dispatch Within 24 Hrs Pan-India
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#e5e2de] text-[#5b4138] text-xs uppercase font-bold tracking-wider">
              <span className="material-symbols-outlined text-[14px] text-[#7e5713]">verified_user</span>
              Zero Risk: 60-Day Unsold Stock Buyback
            </span>
          </div>

          {/* Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-[#1c1c1a] leading-[1.05]">
                Monetize Your Gym <br className="hidden sm:inline" />
                <span className="text-[#ff5e15]">Front Desk</span> With India’s #1 Protein Bar.
              </h1>
              <p className="text-base sm:text-lg text-[#5b4138] max-w-xl leading-relaxed">
                Unlock <strong className="text-[#1c1c1a] font-bold">up to 45% wholesale margins</strong> for
                your gym, CrossFit arena, or nutrition store. Minimum order starting at just 50 bars.
                Includes a complimentary heavy-gauge acrylic counter display box that sells out automatically.
              </p>

              {/* CTA Duo */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href="#partner-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#ff5e15] text-white text-xs uppercase font-extrabold tracking-wider shadow-lg shadow-[#ff5e15]/25 hover:bg-[#a93800] transition-all active:scale-95 text-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">inventory_2</span>
                  Request Free Sample Kit & Rate Card
                </a>
                <button
                  type="button"
                  onClick={handleOpenWhatsAppFromHero}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs uppercase font-extrabold tracking-wider transition-all active:scale-95 shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  WhatsApp B2B Desk
                </button>
              </div>

              {/* Micro Credibility Strip */}
              <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg">
                <div className="p-3.5 rounded-xl bg-white shadow-sm border border-[#e5e2de] flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#a93800]">320+</span>
                  <span className="text-xs text-[#5b4138] leading-tight font-medium mt-1">
                    Active Gym Front Desks
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white shadow-sm border border-[#e5e2de] flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#1c1c1a]">14 Days</span>
                  <span className="text-xs text-[#5b4138] leading-tight font-medium mt-1">
                    Avg. Reorder Velocity
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white shadow-sm border border-[#e5e2de] flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#7e5713]">100%</span>
                  <span className="text-xs text-[#5b4138] leading-tight font-medium mt-1">
                    Sell-Through Guarantee
                  </span>
                </div>
              </div>
            </div>

            {/* Right Pack Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden bg-[#e5e2de] p-3 sm:p-4 shadow-xl border border-[#e5e2de]">
                <img
                  className="w-full h-72 sm:h-96 object-cover rounded-xl shadow-inner"
                  alt="ProteiNX acrylic protein bar display stand on modern gym reception counter"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIK-l6lQWF6YFzDQ85lRSuN_Us4K3wNcJscc4xU8hRN724NPYxsta2m94O4XjL5VeBkiCzdEcBqnv7v3P2wQmjbgMEbt2hq7kr6KMD88dAOj2EOijIobkFQ_r-G7k5wJm2F_vlUtwNOlJooYS2BLD1XMt-zCZuSMO8ZcZXNd6o5TTX6NqHdRMmOQfP_rvBkBPRXxDkJDwUsk3vJqOsORRLC7HMFy8NIMmn5_Cm8OEtEnnde_ntHT_1Ew"
                />

                {/* Floating Macro Overlay Card */}
                <div className="absolute -bottom-3 left-3 sm:left-6 p-4 rounded-xl bg-[#2a170f] text-[#ffdbcf] shadow-2xl max-w-xs border border-[#ff5e15]/30">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="material-symbols-outlined text-[#ff5e15] text-[18px]">
                      currency_rupee
                    </span>
                    <span className="text-[10px] uppercase font-bold text-[#ff5e15] tracking-wider">
                      Average Front-Desk Profit
                    </span>
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-white leading-none mb-1">
                    ₹38,400<span className="text-xs font-normal text-[#e2bfb2]">/mo</span>
                  </p>
                  <p className="text-[11px] text-[#e2bfb2] leading-tight">
                    Calculated at only 15 bars sold per day to your daily member walk-ins.
                  </p>
                </div>

                {/* Free Stand Flag */}
                <div className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-[#ff5e15] text-white text-[11px] uppercase tracking-wider font-extrabold shadow-md">
                  Free Stand Included
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHOLESALE MARGIN & TIER PRICING CALCULATOR */}
      <section className="w-full py-12 sm:py-16 bg-[#fcf9f5]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <span className="text-xs uppercase text-[#a93800] tracking-widest font-bold">
                Transparent Tier System
              </span>
              <h2 className="text-2xl sm:text-4xl uppercase tracking-tight text-[#1c1c1a] font-extrabold mt-1">
                Choose Your Wholesale Tier
              </h2>
              <p className="text-sm text-[#5b4138] mt-2">
                Standard India MRP is ₹130 per 65g bar (21g Pure Whey Protein & 0g Added Sugar). Your margin scales as your community grabs their post-workout fix.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenRateCard}
                className="px-3.5 py-2 rounded-lg bg-white border border-[#e5e2de] text-xs uppercase font-bold text-[#1c1c1a] hover:bg-[#f0ede9] transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px] text-[#ff5e15]">download</span>
                View Full Rate Card
              </button>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f0ede9] text-[#5b4138] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#ff5e15] animate-pulse"></span>
                Pan-India 24-48h Dispatch
              </div>
            </div>
          </div>

          {/* Pricing Tier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tier 1 */}
            <div className="flex flex-col justify-between p-6 rounded-2xl bg-[#f6f3ef] hover:bg-[#f0ede9] transition-all shadow-sm hover:shadow-md border border-[#e5e2de]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded bg-[#e5e2de] text-[#5b4138] text-xs uppercase tracking-wider font-bold">
                    Tier 01
                  </span>
                  <span className="text-xs text-[#a93800] font-bold uppercase tracking-wider">
                    30% Margin
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1c1c1a]">Gym Starter Box</h3>
                <p className="text-xs text-[#5b4138] mt-1 mb-6 leading-relaxed">
                  Ideal for independent personal trainers, boutique yoga & pilates studios, and entry test orders.
                </p>

                {/* Price Breakdown */}
                <div className="p-4 rounded-xl bg-white shadow-inner mb-6 border border-[#e5e2de]">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#5b4138]">Wholesale Rate:</span>
                    <span className="text-xl font-black text-[#1c1c1a]">
                      ₹91 <span className="text-xs font-normal text-[#5b4138]">/ bar</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#5b4138] text-xs mt-1.5 pt-2 border-t border-dashed border-[#e5e2de]">
                    <span>Consumer MRP:</span>
                    <span className="line-through">₹130</span>
                  </div>
                  <div className="flex items-center justify-between text-[#a93800] font-bold text-xs mt-1">
                    <span>Profit Per Bar:</span>
                    <span>+ ₹39 Net</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 text-xs text-[#1c1c1a] mb-6">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#a93800]">check_circle</span>
                    <span><strong>MOQ:</strong> 50 to 100 Bars (Assorted Flavors)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#a93800]">check_circle</span>
                    <span>Free Countertop 24-Bar Acrylic Display Stand</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#a93800]">check_circle</span>
                    <span>10 Tasting Packs for Top Members</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#8f7066]">
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                    <span>Posters & Wall Banners (Optional Addon)</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTierForForm('starter')}
                className="w-full py-3 rounded-lg text-center bg-[#e5e2de] hover:bg-[#2a170f] hover:text-white text-[#1c1c1a] text-xs uppercase font-bold tracking-wider transition-all cursor-pointer"
              >
                Select Starter Tier
              </button>
            </div>

            {/* Tier 2 (Featured) */}
            <div className="relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#2a170f] text-[#ffdbcf] shadow-xl border-2 border-[#ff5e15]">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#ff5e15] text-white text-[11px] uppercase tracking-wider font-extrabold shadow">
                Most Popular For Commercial Gyms
              </div>
              <div>
                <div className="flex items-center justify-between mb-4 mt-2">
                  <span className="px-2.5 py-1 rounded bg-[#812900] text-[#ffdbcf] text-xs uppercase tracking-wider font-bold">
                    Tier 02
                  </span>
                  <span className="text-xs text-[#ff5e15] font-black uppercase tracking-wider">
                    38% Margin
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">Fitness Studio Pro</h3>
                <p className="text-xs text-[#e2bfb2] mt-1 mb-6 leading-relaxed">
                  Designed for CrossFit boxes, MMA academies, and medium-scale gyms (200-500 members).
                </p>

                {/* Price Breakdown */}
                <div className="p-4 rounded-xl bg-white/10 backdrop-blur mb-6 border border-white/10">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#e2bfb2]">Wholesale Rate:</span>
                    <span className="text-xl font-black text-white">
                      ₹80 <span className="text-xs font-normal text-[#e2bfb2]">/ bar</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#e2bfb2] text-xs mt-1.5 pt-2 border-t border-dashed border-white/20">
                    <span>Consumer MRP:</span>
                    <span className="line-through">₹130</span>
                  </div>
                  <div className="flex items-center justify-between text-[#ff5e15] font-bold text-xs mt-1">
                    <span>Profit Per Bar:</span>
                    <span>+ ₹50 Net</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 text-xs text-white mb-6">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15]">check_circle</span>
                    <span><strong>MOQ:</strong> 100 to 300 Bars (Full Flavor Mix)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15]">check_circle</span>
                    <span>2x Sleek Matte Black & Orange Acrylic Stands</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15]">check_circle</span>
                    <span>30 Member Tasting Bite Packs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15]">check_circle</span>
                    <span>Free Full Marketing Kit (A2 Posters + Desk Standee)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#ff5e15]">check_circle</span>
                    <span>12 Free ProteiNX Pro Matte Black Shaker Bottles</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTierForForm('pro')}
                className="w-full py-3.5 rounded-lg text-center bg-[#ff5e15] hover:bg-[#a93800] text-white text-xs uppercase font-extrabold tracking-wider shadow-lg shadow-[#ff5e15]/30 transition-all cursor-pointer active:scale-95"
              >
                Order Pro Allocation
              </button>
            </div>

            {/* Tier 3 */}
            <div className="flex flex-col justify-between p-6 rounded-2xl bg-[#f6f3ef] hover:bg-[#f0ede9] transition-all shadow-sm hover:shadow-md border border-[#e5e2de]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded bg-[#e5e2de] text-[#5b4138] text-xs uppercase tracking-wider font-bold">
                    Tier 03
                  </span>
                  <span className="text-xs text-[#7e5713] font-bold uppercase tracking-wider">
                    45% Maximum Margin
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1c1c1a]">Distributor & Chains</h3>
                <p className="text-xs text-[#5b4138] mt-1 mb-6 leading-relaxed">
                  Built for multi-branch gym chains, regional distributors, and high-footfall sports retail outlets.
                </p>

                {/* Price Breakdown */}
                <div className="p-4 rounded-xl bg-white shadow-inner mb-6 border border-[#e5e2de]">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#5b4138]">Wholesale Rate:</span>
                    <span className="text-xl font-black text-[#1c1c1a]">
                      ₹71 <span className="text-xs font-normal text-[#5b4138]">/ bar</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#5b4138] text-xs mt-1.5 pt-2 border-t border-dashed border-[#e5e2de]">
                    <span>Consumer MRP:</span>
                    <span className="line-through">₹130</span>
                  </div>
                  <div className="flex items-center justify-between text-[#7e5713] font-bold text-xs mt-1">
                    <span>Profit Per Bar:</span>
                    <span>+ ₹59 Net Margin</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 text-xs text-[#1c1c1a] mb-6">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#7e5713]">check_circle</span>
                    <span><strong>MOQ:</strong> 300+ Bars (Scheduled Batches)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#7e5713]">check_circle</span>
                    <span>Custom Branded Counter Stands with Your Gym Logo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#7e5713]">check_circle</span>
                    <span>Dedicated Account Manager & Express 48-hr Dispatch</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#7e5713]">check_circle</span>
                    <span>Flexible Net-15 Credit Terms for Verified Chains</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTierForForm('distributor')}
                className="w-full py-3 rounded-lg text-center bg-[#e5e2de] hover:bg-[#2a170f] hover:text-white text-[#1c1c1a] text-xs uppercase font-bold tracking-wider transition-all cursor-pointer"
              >
                Contact Chain Wholesale
              </button>
            </div>
          </div>

          {/* Interactive Calculator Card */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#eae8e4] shadow-md border border-[#e5e2de]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 flex flex-col gap-2">
                <span className="text-xs uppercase text-[#a93800] font-bold tracking-wider">
                  Interactive Calculator
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1c1c1a]">
                  Estimate Your Gym's Monthly Income
                </h3>
                <p className="text-xs sm:text-sm text-[#5b4138]">
                  Adjust your daily bar sales estimate based on your morning and evening footfalls.
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <div className="flex justify-between text-xs uppercase font-bold text-[#1c1c1a]">
                    <span>Bars Sold Daily:</span>
                    <span className="text-[#a93800] text-base font-extrabold">{dailyBars} Bars / Day</span>
                  </div>
                  <input
                    className="w-full accent-[#ff5e15] h-2 bg-[#e5e2de] rounded-lg cursor-pointer"
                    id="bars-slider"
                    max="100"
                    min="5"
                    step="5"
                    type="range"
                    value={dailyBars}
                    onChange={(e) => setDailyBars(parseInt(e.target.value, 10))}
                  />
                  <div className="flex justify-between text-xs text-[#5b4138]">
                    <span>5 bars</span>
                    <span>50 bars</span>
                    <span>100+ bars</span>
                  </div>
                </div>
              </div>

              {/* Calculated Output Bento */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white flex flex-col justify-between shadow-sm border border-[#e5e2de]">
                  <span className="text-[11px] uppercase tracking-wider text-[#5b4138] font-bold">
                    Wholesale Cost
                  </span>
                  <p className="text-2xl font-black text-[#1c1c1a] mt-2">
                    ₹{wholesaleRate} <span className="text-xs font-normal text-[#5b4138]">/ bar</span>
                  </p>
                  <span className="text-xs text-[#a93800] font-bold mt-1">{tierLabel}</span>
                </div>

                <div className="p-4 rounded-xl bg-white flex flex-col justify-between shadow-sm border border-[#e5e2de]">
                  <span className="text-[11px] uppercase tracking-wider text-[#5b4138] font-bold">
                    Monthly Volume
                  </span>
                  <p className="text-2xl font-black text-[#1c1c1a] mt-2">
                    {monthlyVolume.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-[#5b4138]">bars</span>
                  </p>
                  <span className="text-[11px] text-[#5b4138] mt-1">Based on 30 operational days</span>
                </div>

                <div className="p-4 rounded-xl bg-[#2a170f] text-[#ffdbcf] flex flex-col justify-between shadow-md border border-[#ff5e15]/30">
                  <span className="text-[11px] uppercase tracking-wider text-[#ff5e15] font-extrabold">
                    Estimated Profit / Month
                  </span>
                  <p className="text-2xl sm:text-3xl font-black text-white mt-1">
                    ₹{estimatedMonthlyProfit.toLocaleString('en-IN')}
                  </p>
                  <span className="text-[11px] text-[#e2bfb2] mt-1">100% Retained by Gym</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE PROVIDE FREE TO GYM PARTNERS (BENTO ASYMMETRIC GRID) */}
      <section className="w-full py-12 sm:py-16 bg-[#f6f3ef]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase text-[#a93800] tracking-widest font-bold">
              Turnkey Retail Solution
            </span>
            <h2 className="text-2xl sm:text-4xl uppercase tracking-tight text-[#1c1c1a] font-extrabold mt-1">
              Everything We Give Your Front Desk — 100% Free
            </h2>
            <p className="text-sm text-[#5b4138] mt-2">
              You don't just get stock in brown cartons. We arm your reception team and trainers with high-converting visual assets, tasting bars, and cash incentives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Feature 1: The Acrylic Counter Stand (Large Bento Card) */}
            <div className="md:col-span-7 p-6 sm:p-8 rounded-2xl bg-white flex flex-col justify-between shadow-sm border border-[#e5e2de]">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#ff5e15]/10 text-[#a93800] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[28px]">storefront</span>
                </div>
                <span className="text-xs uppercase tracking-wider text-[#a93800] font-bold">
                  Asset 01
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1c1c1a]">
                  Matte Black & Electric Orange Acrylic Countertop Stand
                </h3>
                <p className="text-sm text-[#5b4138] leading-relaxed">
                  Engineered with a compact 22cm x 18cm footprint that fits right beside your biometric punch-in machine or billing POS. Holds 24 upright bars with flavor dividers so members can instantly grab Hazelnut Crunch, Salted Caramel, or Belgian Truffle on their way out.
                </p>
              </div>

              <div className="mt-6 rounded-xl overflow-hidden bg-[#e5e2de] h-48 sm:h-60 relative">
                <img
                  className="w-full h-full object-cover"
                  alt="Glossy laser-cut black and neon orange acrylic protein bar rack filled with neatly stacked ProteiNX bars"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJY5u37qF_P_Y6FyRXG9KQRdEIYu-r-wfuLKmMBXAFLFHwlYJoixkhUxnIQ41duYCYPrLPsnwwByJZ3BVeVVrfrpnyE4uvmpSZzMFEPSnHBergzPah9MVTAOBGTPvrFRVyFFttWxVSYxecU-s-qeiSJKJNOM7eB4moh0jMoSoJQY7UO5HQAlCLeOa4ubSDyhDNC9qoU4hkJe9ZZmwRiY5MH46kdPzH6AXwhjjdL4EotVnEmm5wxVedww"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-[#2a170f]/90 text-[#ffdbcf] text-xs uppercase font-bold">
                  Free with MOQ 50 Bars
                </div>
              </div>
            </div>

            {/* Feature 2: Posters & Wall Displays */}
            <div className="md:col-span-5 p-6 sm:p-8 rounded-2xl bg-white flex flex-col justify-between shadow-sm border border-[#e5e2de]">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#7e5713]/10 text-[#7e5713] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[28px]">wallpaper</span>
                </div>
                <span className="text-xs uppercase tracking-wider text-[#7e5713] font-bold">
                  Asset 02
                </span>
                <h3 className="text-xl font-bold text-[#1c1c1a]">
                  High-Impact Locker & Wall Posters
                </h3>
                <p className="text-xs sm:text-sm text-[#5b4138] leading-relaxed">
                  Waterproof A2 laminated prints breaking down the macros: "21g Whey Protein, 0g Added Sugar, Zero Palm Oil". Positioned near water coolers and dumbbell racks to educate members while they train.
                </p>
              </div>

              <div className="mt-6 rounded-xl overflow-hidden bg-[#e5e2de] h-44 sm:h-52 relative">
                <img
                  className="w-full h-full object-cover"
                  alt="Athletic graphic posters hung inside a contemporary fitness locker room"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGz5MqvqUoD382VDbYqbqBQVxsBwoQCRlqcWK6flUWHn2GcxIyudEe6-6EASvJkfu-HUXoZtPMso3K80ryZGJAi1HWNQRnxl2ZNT1C6fXN1hcpCYG4fdLj_iVKbzBsepIdjbRrDHP6RfK_IfX8uuwjyWkYwmFic9JGwcLnzhf0qCy_TdzUsA8sKExna6lGI4dqX5XFpZ4ZL9s-0QgwyoWA_DVRbW3mLSkThDvjnYr-QnTs2OlDwDGYnQ"
                />
              </div>
            </div>

            {/* Feature 3: Tasting Bite-Sized Packs */}
            <div className="md:col-span-5 p-6 sm:p-8 rounded-2xl bg-white flex flex-col justify-between shadow-sm border border-[#e5e2de]">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#ff5e15]/10 text-[#ff5e15] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[28px]">nutrition</span>
                </div>
                <span className="text-xs uppercase tracking-wider text-[#ff5e15] font-bold">
                  Asset 03
                </span>
                <h3 className="text-xl font-bold text-[#1c1c1a]">
                  Member Sampling Tasting Packs
                </h3>
                <p className="text-xs sm:text-sm text-[#5b4138] leading-relaxed">
                  Taste drives conversion. We supply individually wrapped 15g tasting bites in glass decanters for your reception desk so new gym signups and regulars can test the crunch for free before purchasing a full bar.
                </p>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-[#f6f3ef] flex items-center justify-between border border-[#e5e2de]">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#a93800] text-[24px]">verified</span>
                  <div>
                    <p className="text-xs uppercase font-bold text-[#1c1c1a]">Conversion Rate</p>
                    <p className="text-xs text-[#5b4138]">8 out of 10 members buy a full box after 1 bite.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 4: Trainer Royalty & Referral Program */}
            <div className="md:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#2a170f] text-[#ffdbcf] flex flex-col justify-between shadow-md border border-[#ff5e15]/30">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#ff5e15]/20 text-[#ff5e15] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px]">payments</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#ff5e15] text-white text-[10px] font-black uppercase tracking-wider">
                    Passive Trainer Income
                  </span>
                </div>
                <span className="text-xs uppercase tracking-wider text-[#e2bfb2] font-bold">
                  Asset 04
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Personal Trainer Royalty Program: Earn ₹15 Per Box
                </h3>
                <p className="text-xs sm:text-sm text-[#e2bfb2] leading-relaxed">
                  Gym members love buying online too. We provide your certified floor trainers with a unique gym referral code. Whenever a client subscribes to monthly boxes on ProteiNX.in, your gym and the trainer receive a recurring <strong className="text-white font-bold">₹15 royalty per box directly via UPI</strong>.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs text-[#e2bfb2]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="material-symbols-outlined text-[16px] text-[#ff5e15]">check</span>
                  Instant UPI Payouts
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="material-symbols-outlined text-[16px] text-[#ff5e15]">check</span>
                  Dedicated Trainer Dashboard
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="material-symbols-outlined text-[16px] text-[#ff5e15]">check</span>
                  Zero Inventory Handling
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS FROM INDIAN GYM OWNERS */}
      <section className="w-full py-12 sm:py-16 bg-[#fcf9f5]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase text-[#a93800] tracking-widest font-bold">
              Real Gym Economics
            </span>
            <h2 className="text-2xl sm:text-4xl uppercase tracking-tight text-[#1c1c1a] font-extrabold mt-1">
              Trusted by 320+ Gym Owners Across India
            </h2>
            <p className="text-sm text-[#5b4138] mt-2">
              Hear how fitness entrepreneurs in Mumbai, NCR, Bengaluru, and Pune transformed idle reception desks into high-margin profit centers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Testimonial 1 */}
            <div className="p-6 rounded-2xl bg-[#f6f3ef] flex flex-col justify-between shadow-sm border border-[#e5e2de]">
              <div>
                <div className="flex items-center gap-1 text-[#ff5e15] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]">star</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#1c1c1a] italic leading-relaxed">
                  "We used to stock random imported protein bars that cost ₹250 and took 3 months to clear. ProteiNX at ₹130 with 21g clean whey sells 400+ bars monthly on our front desk. The ₹80 wholesale rate gives us pure profit to cover reception staff salaries."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#e5e2de]">
                <img
                  className="w-12 h-12 rounded-full object-cover shadow-sm ring-2 ring-[#e4beb2]"
                  alt="Vikramaditya Solanki"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGmGYgl058a_PDj21vPhoF7KJbNRWX8A1Y3t9wvTvNhc6nbx_ggMYO5E9aZLEY59-lbU2SEusG63ahLqSyLfvFaWmJEUP9QQ3tFvEEwPu5x6XprLZ7K2NV0s51bGGE5dCFaQMkUWK8glqUEFoUuW0_YXnu-mXXnit8DSzQgHw67HmpFuXzetJqLbVevEFcZ4VCOGciALYhmFiNcJaAJPEKZDxanOUpcH5coVUk2ncRP8HjXWNbZBAraQ"
                />
                <div>
                  <p className="text-sm text-[#1c1c1a] font-bold">Vikramaditya Solanki</p>
                  <p className="text-xs text-[#5b4138]">Franchisee Owner, Gold’s Gym (Mumbai)</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="p-6 rounded-2xl bg-[#f6f3ef] flex flex-col justify-between shadow-sm border border-[#e5e2de]">
              <div>
                <div className="flex items-center gap-1 text-[#ff5e15] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]">star</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#1c1c1a] italic leading-relaxed">
                  "CrossFit athletes are obsessive about nutrition labels. No palm oil and 0g sugar was the key for our box. The acrylic stand ProteiNX sent us sits right by the whiteboard. Members finish their WOD, grab an Almond Fudge bar, and UPI immediately."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#e5e2de]">
                <img
                  className="w-12 h-12 rounded-full object-cover shadow-sm ring-2 ring-[#e4beb2]"
                  alt="Ananya Deshmukh"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlduglKWtwGvzCxEPWopMlFAViDMuurp64NQLCmIEViQAFeWof9bqFnkdcAF4rws-i4rhCQaA6umbI8yGIOBCdZBLiizlYgeDfLqN05gtY03D24XwAal60EyfhacdbKH1JtGMcez_AdD1fuH4uoKoRIQotSdLvizIvLIOZuSyR_mxXRFsDHN9c-smpg2EEkEd6ObKLrKjWfCwSzZDwqI9UUS4ZdW3Ay0qsvkivdUrBn7wbhrIrd0Vmtw"
                />
                <div>
                  <p className="text-sm text-[#1c1c1a] font-bold">Ananya Deshmukh</p>
                  <p className="text-xs text-[#5b4138]">Head Coach & Founder, IronForge CrossFit (BLR)</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="p-6 rounded-2xl bg-[#f6f3ef] flex flex-col justify-between shadow-sm border border-[#e5e2de]">
              <div>
                <div className="flex items-center gap-1 text-[#ff5e15] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]">star</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#1c1c1a] italic leading-relaxed">
                  "The 60-day buyback guarantee made it a no-brainer to test the 100-bar pack. We sold out within 9 days. Now we reorder Tier 2 every fortnight like clockwork. Dispatch from their Bhiwandi warehouse reaches Pune in under 24 hours."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#e5e2de]">
                <img
                  className="w-12 h-12 rounded-full object-cover shadow-sm ring-2 ring-[#e4beb2]"
                  alt="Gurpreet Singh"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWzcjMAqLQpzMyb81-9F1_Y7YN5-UzlDX9Ic1X75mpZybCQtZEftCzsO3f1ALEPXPP5ynK_jiPClJZLD2eih5J1GK1jZYvhmtS42DAQshjSNJBblhCBTA2QpR2bdwPYGQs-te4eTj-JD8KGkS8tI5wodHkaHeVna50mPMbzXHtEkimEUgkJGdcbbb7v9xpF7zHe9ZGU_iQub1V5_fE2jcnO874c52uEPlkItVMbg1ZTvPDp87zD4_gcA"
                />
                <div>
                  <p className="text-sm text-[#1c1c1a] font-bold">Gurpreet 'Garry' Singh</p>
                  <p className="text-xs text-[#5b4138]">Owner, Raw Steel Fitness (Pune & PCMC)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK PARTNER APPLICATION FORM & DIRECT WHATSAPP */}
      <section className="w-full py-12 sm:py-16 bg-[#eae8e4] scroll-mt-24" id="partner-form">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Form Left Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase text-[#a93800] font-bold tracking-wider">
                  Fast-Track Verification
                </span>
                <h2 className="text-2xl sm:text-4xl uppercase tracking-tight text-[#1c1c1a] font-extrabold leading-tight">
                  Request Free Sample Kit & Wholesale Price Sheet
                </h2>
                <p className="text-xs sm:text-sm text-[#5b4138] leading-relaxed">
                  Fill in your facility details below. Our B2B Account Manager will verify your fitness
                  business and dispatch a <strong className="text-[#1c1c1a]">complimentary box of 6 full-sized tasting bars</strong> along with the GST wholesale rate card within 24 hours.
                </p>

                <div className="flex flex-col gap-3 mt-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#ff5e15]/10 text-[#a93800] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">verified</span>
                    </div>
                    <span className="text-xs sm:text-sm text-[#1c1c1a]">
                      Valid for Gyms, Studios, Nutrition Kiosks, & Trainers
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#ff5e15]/10 text-[#a93800] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">receipt_long</span>
                    </div>
                    <span className="text-xs sm:text-sm text-[#1c1c1a]">
                      Input Tax Credit (18% GST invoice provided)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#ff5e15]/10 text-[#a93800] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">cached</span>
                    </div>
                    <span className="text-xs sm:text-sm text-[#1c1c1a]">
                      Unconditional 60-day return on unopened stock
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Instant WhatsApp Callout Box */}
              <div className="mt-8 p-6 rounded-2xl bg-[#2a170f] text-[#ffdbcf] shadow-xl border border-[#ff5e15]/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-[#ff5e15] text-[22px]">
                    quick_reference
                  </span>
                  <span className="text-xs uppercase text-[#ff5e15] tracking-wider font-extrabold">
                    Need Immediate Stock Today?
                  </span>
                </div>
                <p className="text-xs text-[#e2bfb2] mb-4 leading-relaxed">
                  Skip the queue. Chat directly with Rohit Verma, Head of B2B Wholesale Alliances at ProteiNX Bharat.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenWhatsApp('urgent', formData.gymName)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs uppercase tracking-wider font-extrabold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  WhatsApp: {WHATSAPP_DISPLAY}
                </button>
              </div>
            </div>

            {/* Form Right Container */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-xl border border-[#e5e2de]">
                {submittedApp ? (
                  <div
                    id="form-success-banner"
                    className="p-6 rounded-xl bg-[#fcd8ca]/60 border border-[#ff5e15]/40 text-[#1c1c1a] flex flex-col gap-4 animate-in fade-in"
                  >
                    <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-base">
                      <span className="material-symbols-outlined text-[#ff5e15] text-[28px]">
                        task_alt
                      </span>
                      <span>Request Received Successfully!</span>
                    </div>
                    <p className="text-xs text-[#5b4138] leading-relaxed">
                      Thank you, <strong>{submittedApp.contactPerson}</strong>! We have registered{' '}
                      <strong>{submittedApp.gymName}</strong> for the ProteiNX Gym Partner Program with Reference ID{' '}
                      <span className="font-mono font-bold bg-white px-2 py-0.5 rounded text-[#a93800]">
                        {submittedApp.referenceId}
                      </span>.
                    </p>

                    <div className="p-3.5 bg-white rounded-lg border border-[#e5e2de] text-xs space-y-1">
                      <p><strong>Location:</strong> {submittedApp.cityState} (PIN: {submittedApp.pincode})</p>
                      <p><strong>Initial Tier:</strong> {submittedApp.expectedVolume.toUpperCase()}</p>
                      <p><strong>WhatsApp:</strong> +91 {submittedApp.whatsappNumber}</p>
                      <p className="text-emerald-700 font-semibold">✓ 6-Bar Gym Tasting Box & Display Catalog Queued for Dispatch</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 pt-2">
                      <button
                        onClick={handleSendAppToWhatsApp}
                        className="flex-1 py-3 px-4 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">chat</span>
                        Confirm Instantly on WhatsApp
                      </button>
                      <button
                        onClick={() => setSubmittedApp(null)}
                        className="py-3 px-4 rounded-lg bg-white border border-[#e5e2de] text-xs font-bold uppercase tracking-wider hover:bg-gray-50"
                      >
                        Submit Another Facility
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          Gym / Business Name *
                        </label>
                        <input
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                            formErrors.gymName ? 'border-red-500' : 'border-[#e5e2de]'
                          } text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm`}
                          placeholder="e.g. Iron Fortress Gym & Fitness"
                          value={formData.gymName}
                          onChange={(e) =>
                            setFormData({ ...formData, gymName: e.target.value })
                          }
                          required
                          type="text"
                        />
                        {formErrors.gymName && (
                          <span className="text-[10px] text-red-600">{formErrors.gymName}</span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          Contact Person Name *
                        </label>
                        <input
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                            formErrors.contactPerson ? 'border-red-500' : 'border-[#e5e2de]'
                          } text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm`}
                          placeholder="e.g. Rajesh Kumar"
                          value={formData.contactPerson}
                          onChange={(e) =>
                            setFormData({ ...formData, contactPerson: e.target.value })
                          }
                          required
                          type="text"
                        />
                        {formErrors.contactPerson && (
                          <span className="text-[10px] text-red-600">
                            {formErrors.contactPerson}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          City & State *
                        </label>
                        <input
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                            formErrors.cityState ? 'border-red-500' : 'border-[#e5e2de]'
                          } text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm`}
                          placeholder="e.g. Bengaluru, Karnataka"
                          value={formData.cityState}
                          onChange={(e) =>
                            setFormData({ ...formData, cityState: e.target.value })
                          }
                          required
                          type="text"
                        />
                        {formErrors.cityState && (
                          <span className="text-[10px] text-red-600">{formErrors.cityState}</span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          Delivery Pincode *
                        </label>
                        <input
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                            formErrors.pincode ? 'border-red-500' : 'border-[#e5e2de]'
                          } text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm`}
                          pattern="[0-9]{6}"
                          placeholder="e.g. 560038"
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                          required
                          type="text"
                        />
                        {formErrors.pincode && (
                          <span className="text-[10px] text-red-600">{formErrors.pincode}</span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          Active Members Count *
                        </label>
                        <select
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                            formErrors.memberCount ? 'border-red-500' : 'border-[#e5e2de]'
                          } text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm`}
                          value={formData.memberCount}
                          onChange={(e) =>
                            setFormData({ ...formData, memberCount: e.target.value })
                          }
                          required
                        >
                          <option value="" disabled>
                            Select member range
                          </option>
                          <option value="under-150">Under 150 members</option>
                          <option value="150-350">150 – 350 members</option>
                          <option value="350-700">350 – 700 members</option>
                          <option value="700-plus">700+ members (Multi-branch)</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          Expected Initial Volume *
                        </label>
                        <select
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-white border ${
                            formErrors.expectedVolume ? 'border-red-500' : 'border-[#e5e2de]'
                          } text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm`}
                          value={formData.expectedVolume}
                          onChange={(e) =>
                            setFormData({ ...formData, expectedVolume: e.target.value })
                          }
                          required
                        >
                          <option value="starter">Tier 1: Starter Box (50 - 100 bars)</option>
                          <option value="pro">Tier 2: Studio Pro (100 - 300 bars)</option>
                          <option value="distributor">Tier 3: Chain / Distributor (300+ bars)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          WhatsApp Mobile Number *
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-xs text-[#5b4138] font-bold">
                            +91
                          </span>
                          <input
                            className={`w-full pl-11 pr-3.5 py-2.5 rounded-lg bg-white border ${
                              formErrors.whatsappNumber ? 'border-red-500' : 'border-[#e5e2de]'
                            } text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm`}
                            pattern="[0-9]{10}"
                            placeholder="9876543210"
                            value={formData.whatsappNumber}
                            onChange={(e) =>
                              setFormData({ ...formData, whatsappNumber: e.target.value })
                            }
                            required
                            type="tel"
                          />
                        </div>
                        {formErrors.whatsappNumber && (
                          <span className="text-[10px] text-red-600">
                            {formErrors.whatsappNumber}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[11px] uppercase text-[#5b4138] font-bold">
                          GSTIN Number (Optional)
                        </label>
                        <input
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#e5e2de] text-[#1c1c1a] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm uppercase"
                          placeholder="For input credit on invoices"
                          value={formData.gstin}
                          onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                          type="text"
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-1">
                      <input
                        checked={formData.freeSampleConsent}
                        onChange={(e) =>
                          setFormData({ ...formData, freeSampleConsent: e.target.checked })
                        }
                        className="mt-0.5 accent-[#ff5e15] rounded cursor-pointer"
                        id="free-sample-consent"
                        type="checkbox"
                      />
                      <label
                        className="text-xs text-[#5b4138] cursor-pointer"
                        htmlFor="free-sample-consent"
                      >
                        Yes, send the <strong>Free 6-Bar Gym Tasting Box</strong> and counter acrylic stand catalog to this address.
                      </label>
                    </div>

                    <button
                      className="w-full py-4 rounded-lg bg-[#ff5e15] text-white text-xs uppercase tracking-wider font-extrabold hover:bg-[#a93800] transition-all active:scale-98 shadow-lg shadow-[#ff5e15]/25 mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      type="submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="material-symbols-outlined text-[20px] animate-spin">
                            progress_activity
                          </span>
                          Processing Verification...
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-[20px]">local_shipping</span>
                          Submit Application & Claim Free Sample Box
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDIONS */}
      <section className="w-full py-12 sm:py-16 bg-[#fcf9f5]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <h3 className="text-xl sm:text-2xl uppercase tracking-tight text-[#1c1c1a] font-extrabold mb-6 text-center">
            Frequently Asked Questions by Gym Operators
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#f6f3ef] border border-[#e5e2de] flex flex-col justify-between"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex items-start justify-between text-left w-full gap-2 cursor-pointer"
                    type="button"
                  >
                    <h4 className="text-sm font-bold text-[#1c1c1a]">{faq.q}</h4>
                    <span className="material-symbols-outlined text-[20px] text-[#a93800] shrink-0">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  <p className="text-xs text-[#5b4138] mt-2 leading-relaxed">{faq.a}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
