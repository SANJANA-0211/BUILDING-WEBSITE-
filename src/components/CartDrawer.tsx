import React, { useState } from 'react';
import { CartItem } from '../types';
import { createCartWhatsAppUrl } from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [couponApplied, setCouponApplied] = useState(true);
  const [couponCode, setCouponCode] = useState('PUMP20');
  const [orderSuccess, setOrderSuccess] = useState(false);

  if (!isOpen) return null;

  const rawTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = couponApplied ? Math.round(rawTotal * 0.2) : 0;
  const finalTotal = Math.max(0, rawTotal - discount);

  const handleWhatsAppOrder = () => {
    const url = createCartWhatsAppUrl(items, finalTotal);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCheckout = () => {
    setOrderSuccess(true);
    setTimeout(() => {
      onClearCart();
      setOrderSuccess(false);
      onClose();
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#fcf9f5] border-l border-[#e5e2de] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#2a170f] text-[#ffdbcf] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ff5e15] text-[22px]">shopping_bag</span>
              <h3 className="font-extrabold text-base text-white tracking-wide uppercase">
                Your Fuel Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close cart"
              className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">close</span>
            </button>
          </div>

          {/* Cart Items List */}
          <div className="p-4 sm:p-5 flex-1 overflow-y-auto flex flex-col gap-3">
            {orderSuccess ? (
              <div className="my-auto text-center p-6 bg-white rounded-xl border border-emerald-200 shadow-sm flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[32px]">check_circle</span>
                </div>
                <h4 className="text-lg font-bold text-[#1c1c1a]">Order Placed Successfully!</h4>
                <p className="text-xs text-[#5b4138] leading-relaxed">
                  Thank you! We have dispatched your dispatch token to your account. Same-day fulfillment is scheduled.
                </p>
                <span className="text-[11px] font-mono bg-gray-100 px-3 py-1 rounded text-gray-700">
                  Tracking ID: #PNX-EXP-{(Math.random() * 89999 + 10000).toFixed(0)}
                </span>
              </div>
            ) : items.length === 0 ? (
              <div className="my-auto text-center p-8 flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-[48px] text-gray-300">shopping_bag</span>
                <p className="text-sm font-bold text-[#1c1c1a]">Your bag is empty</p>
                <p className="text-xs text-[#5b4138]">Explore our high-performance 21g protein bars.</p>
                <button
                  onClick={onClose}
                  className="mt-2 px-4 py-2 rounded-lg bg-[#ff5e15] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-white border border-[#e5e2de] shadow-sm flex items-center gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover bg-gray-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#1c1c1a] truncate">{item.name}</h4>
                    <span className="text-[11px] text-[#5b4138]">
                      {item.boxFormat === '12' ? 'Box of 12 Bars' : 'Box of 6 Bars'}
                    </span>
                    <p className="text-xs font-extrabold text-[#a93800] mt-0.5">
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Remove"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                    <div className="flex items-center gap-1.5 bg-[#f0ede9] rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded bg-white text-xs font-bold flex items-center justify-center hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded bg-white text-xs font-bold flex items-center justify-center hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout & WhatsApp Footer */}
          {items.length > 0 && !orderSuccess && (
            <div className="p-4 sm:p-5 bg-[#f6f3ef] border-t border-[#e5e2de] flex flex-col gap-3">
              {/* Promo code */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Coupon Code"
                  className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#e5e2de] rounded-lg uppercase font-bold"
                />
                <button
                  type="button"
                  onClick={() => setCouponApplied(couponCode === 'PUMP20')}
                  className="px-3 py-1.5 rounded-lg bg-[#2a170f] text-white text-xs font-bold uppercase tracking-wider"
                >
                  {couponApplied ? 'Applied' : 'Apply'}
                </button>
              </div>

              {/* Price Breakdown */}
              <div className="flex flex-col gap-1 text-xs text-[#5b4138]">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{rawTotal.toLocaleString('en-IN')}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-[#a93800] font-bold">
                    <span>Discount (PUMP20 - 20%):</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Pan-India Shipping:</span>
                  <span className="text-emerald-700 font-bold uppercase">Free Express</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#1c1c1a] pt-1 border-t border-[#e5e2de]">
                  <span>Total Payable:</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-2 pt-1">
                {/* Order on WhatsApp */}
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-3 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  Order This Bag on WhatsApp
                </button>

                {/* Instant Online Checkout */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 rounded-lg bg-[#ff5e15] hover:bg-[#a93800] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95"
                >
                  <span className="material-symbols-outlined text-[18px]">lock</span>
                  Proceed to Secure Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
