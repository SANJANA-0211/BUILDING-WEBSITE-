import React, { useState } from 'react';
import { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenWhatsApp: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenWhatsApp,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems: { id: PageView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products-and-nutrition', label: 'Products & Nutrition' },
    { id: 'about-founder', label: 'About Founder' },
    { id: 'bulk-orders-for-gyms', label: 'Bulk Orders for Gyms' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Announcement Bar */}
      <div className="bg-[#2a170f] text-[#ffdbcf] py-2 px-4 md:px-8 text-center overflow-hidden border-b border-[#380d00]/40">
        <div className="max-w-[1280px] mx-auto flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-[16px] text-[#ff5e15]">local_fire_department</span>
          <p className="text-[11px] md:text-xs tracking-wider uppercase font-semibold">
            Pan-India Express Delivery | 100% Clean Whey & No Added Sugar | Use Code{' '}
            <span className="text-[#ff5e15] font-extrabold tracking-wider">PUMP20</span> for 20% Off
          </p>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="h-18 md:h-20 bg-[#fcf9f5]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(43,24,16,0.06)] border-b border-[#e5e2de]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-full flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 transition-transform active:scale-95 text-left"
              type="button"
            >
              <div className="w-9 h-9 rounded-lg bg-[#2a170f] text-[#ff5e15] flex items-center justify-center font-black text-xl shadow-sm border border-[#ff5e15]/30">
                ⚡
              </div>
              <span className="text-xl md:text-2xl font-black uppercase tracking-tighter text-[#1c1c1a]">
                Protei<span className="text-[#ff5e15]">NX</span>
              </span>
            </button>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs uppercase font-bold tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#a93800] bg-[#fcd8ca]/70 shadow-sm'
                      : 'text-[#5b4138] hover:text-[#1c1c1a] hover:bg-[#f0ede9]'
                  }`}
                  type="button"
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Search Trigger */}
            <button
              aria-label="Search Products"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-[#5b4138] hover:text-[#1c1c1a] hover:bg-[#f0ede9] transition-colors cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-[22px]">search</span>
            </button>

            {/* Profile Avatar / Indicator */}
            <div
              className="p-1 rounded-full hover:ring-2 hover:ring-[#ff5e15]/50 transition-all cursor-pointer relative group"
              title="Verified Athlete Account"
            >
              <img
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-[#e4beb2]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYNChTlbV-wTrHEQcNrKPnQiK3MJwcMVetxSUR7GT8Q4N4K-myShLicZ3NcjSjYjw3_crEx45fUcBSRnmIBmDZTlKse21371Pqh7SlTcG0GuaLrpkP-isJIekrkrgjdVRo5VUvzD1wzQ2jJZPZj7vwxn9P8El1Hxw5tsTM4cb6bARS2K1_WvLgO3GbqQBR2Z-F76-f7I5igmg4tPUMGUG5P0or5u1N_rSWad3dMQp6rhPPKZyXEmMhNw"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-1 ring-white"></span>
            </div>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              aria-label="View Shopping Cart"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f0ede9] text-[#1c1c1a] hover:bg-[#eae8e4] transition-colors cursor-pointer active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px] text-[#a93800]">shopping_bag</span>
              <span className="text-xs font-black px-1.5 py-0.5 rounded-full bg-[#ff5e15] text-white">
                {cartCount}
              </span>
              <span className="hidden sm:inline text-xs text-[#5b4138] font-bold">
                | ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </button>

            {/* Primary Action Button (Shop Variety Pack / Order) */}
            <button
              onClick={() => handleNavClick('products-and-nutrition')}
              className="hidden sm:inline-flex items-center px-4 py-2.5 rounded-lg bg-[#ff5e15] text-white text-xs uppercase font-extrabold tracking-wider hover:bg-[#a93800] transition-all active:scale-95 shadow-[0_4px_16px_rgba(255,94,21,0.25)] cursor-pointer"
              type="button"
            >
              Shop Variety Pack
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-2 rounded-lg text-[#1c1c1a] hover:bg-[#f0ede9] transition-colors cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-[26px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Quick Search Overlay if open */}
        {searchOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#fcf9f5] border-b border-[#e5e2de] shadow-lg p-4 animate-in slide-in-from-top-2">
            <div className="max-w-[700px] mx-auto flex items-center gap-2">
              <span className="material-symbols-outlined text-gray-500">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search flavors, whey protein, keto bars, wholesale terms..."
                className="w-full bg-white px-4 py-2.5 rounded-lg border border-[#e5e2de] text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
                autoFocus
              />
              <button
                onClick={() => {
                  handleNavClick('products-and-nutrition');
                  setSearchOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-[#ff5e15] text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap"
              >
                Find
              </button>
              <button
                onClick={() => setSearchOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[110px] bg-[#fcf9f5] border-b border-[#e5e2de] shadow-2xl p-4 flex flex-col gap-2 max-h-[calc(100vh-120px)] overflow-y-auto animate-in slide-in-from-top-2">
          <div className="pb-2 mb-2 border-b border-[#e5e2de] flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#73584e] tracking-wider">
              Navigation Menu
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
              Dispatching Today
            </span>
          </div>

          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm uppercase font-bold tracking-wider flex items-center justify-between transition-colors ${
                  isActive
                    ? 'text-[#a93800] bg-[#fcd8ca] shadow-sm'
                    : 'text-[#1c1c1a] hover:bg-[#f0ede9]'
                }`}
                type="button"
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-[18px] text-[#73584e]">
                  chevron_right
                </span>
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-[#e5e2de] flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenWhatsApp();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider shadow-md"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              Chat on WhatsApp B2B (+91 98765 43210)
            </button>
            <button
              onClick={() => {
                handleNavClick('products-and-nutrition');
              }}
              className="w-full py-3 rounded-lg bg-[#ff5e15] text-white font-bold text-xs uppercase tracking-wider text-center shadow-md"
              type="button"
            >
              Shop Variety Pack (₹899)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
