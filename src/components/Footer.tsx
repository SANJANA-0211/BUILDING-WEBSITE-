import React, { useState } from 'react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <footer className="w-full bg-[#f6f3ef] text-[#1c1c1a] pt-12 pb-8 border-t border-[#e5e2de] shadow-[0_-1px_12px_rgba(43,24,16,0.03)]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#2a170f] text-[#ff5e15] flex items-center justify-center font-black text-lg">
                ⚡
              </div>
              <span className="text-2xl uppercase tracking-tighter text-[#1c1c1a] font-extrabold">
                Protei<span className="text-[#ff5e15]">NX</span>
              </span>
            </div>
            <p className="text-sm text-[#5b4138] max-w-sm leading-relaxed">
              Fueling India's Fitness Revolution with 20g Clean Protein. Crafted for gym enthusiasts,
              marathoners, and everyday athletes with zero artificial junk.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#f0ede9] text-[11px] uppercase tracking-wider text-[#2a170f] font-bold">
                <span className="material-symbols-outlined text-[14px] text-[#7e5713]">verified</span> FSSAI Certified
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#f0ede9] text-[11px] uppercase tracking-wider text-[#2a170f] font-bold">
                <span className="material-symbols-outlined text-[14px] text-[#7e5713]">science</span> Lab Tested
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#f0ede9] text-[11px] uppercase tracking-wider text-[#2a170f] font-bold">
                <span className="material-symbols-outlined text-[14px] text-[#a93800]">flag</span> Made in Bharat
              </span>
            </div>
          </div>

          {/* Quick Explore */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs uppercase text-[#1c1c1a] font-bold tracking-wider">
              Quick Explore
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-[#5b4138]">
              <li>
                <button
                  onClick={() => onNavigate('products-and-nutrition')}
                  className="hover:text-[#a93800] transition-colors text-left"
                >
                  All Protein Bars
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products-and-nutrition')}
                  className="hover:text-[#a93800] transition-colors text-left"
                >
                  Variety Crunch Box
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about-founder')}
                  className="hover:text-[#a93800] transition-colors text-left"
                >
                  Our Sourcing Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('bulk-orders-for-gyms')}
                  className="hover:text-[#a93800] transition-colors text-left font-bold text-[#ff5e15]"
                >
                  Gym Partner Portal (B2B)
                </button>
              </li>
            </ul>
          </div>

          {/* Athlete Support */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs uppercase text-[#1c1c1a] font-bold tracking-wider">
              Athlete Support
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-[#5b4138]">
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#a93800] transition-colors text-left"
                >
                  Track Consignment
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#a93800] transition-colors text-left"
                >
                  Customer Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('bulk-orders-for-gyms')}
                  className="hover:text-[#a93800] transition-colors text-left"
                >
                  Wholesale & Distribution
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#a93800] transition-colors text-left"
                >
                  FAQs & Nutrition Advice
                </button>
              </li>
            </ul>
          </div>

          {/* Stay Fueled Newsletter */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs uppercase text-[#1c1c1a] font-bold tracking-wider">
              Stay Fueled
            </h3>
            <p className="text-sm text-[#5b4138]">
              Receive high-protein recipes, pre-launch flavor samples, and gym discounts.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  className="w-full px-3 py-2.5 rounded-lg bg-white border border-[#e5e2de] text-[#1c1c1a] placeholder:text-[#5b4138]/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5e15] shadow-sm pr-12"
                  placeholder="Enter your email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  aria-label="Subscribe"
                  className="absolute right-1 top-1 bottom-1 px-3 rounded-lg bg-[#a93800] text-white hover:bg-[#ff5e15] transition-colors flex items-center justify-center cursor-pointer"
                  type="submit"
                >
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-700 font-semibold animate-in fade-in">
                  ✓ Thanks for subscribing! Code PUMP20 active.
                </p>
              )}
            </form>
            <div className="flex items-center gap-3 pt-1 text-[#5b4138]">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Community"
                className="hover:text-[#ff5e15] transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
              </a>
              <button
                onClick={() => onNavigate('contact')}
                aria-label="Mail Support"
                className="hover:text-[#ff5e15] transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">mail</span>
              </button>
              <button
                onClick={() => onNavigate('bulk-orders-for-gyms')}
                aria-label="Fitness Channel"
                className="hover:text-[#ff5e15] transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">fitness_center</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 border-t border-[#e5e2de] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#5b4138]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium">© 2025 ProteiNX Labs Pvt Ltd. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1 font-bold text-[#1c1c1a]">
              <span className="material-symbols-outlined text-[16px] text-[#7e5713]">currency_rupee</span>
              INR (Indian Rupee)
            </span>
          </div>
          <div className="flex items-center gap-4 uppercase font-bold tracking-wider text-[11px]">
            <a href="#partner-form" onClick={() => onNavigate('contact')} className="hover:text-[#a93800] transition-colors">
              Privacy Policy
            </a>
            <a href="#partner-form" onClick={() => onNavigate('contact')} className="hover:text-[#a93800] transition-colors">
              Terms of Sale
            </a>
            <button
              onClick={() => onNavigate('bulk-orders-for-gyms')}
              className="hover:text-[#a93800] text-[#ff5e15] transition-colors font-bold cursor-pointer"
            >
              Partner Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
