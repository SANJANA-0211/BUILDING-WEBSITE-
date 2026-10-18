import React from 'react';
import { WHOLESALE_TIERS } from '../data/mockData';

interface RateCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTier: (tierId: string) => void;
}

export const RateCardModal: React.FC<RateCardModalProps> = ({
  isOpen,
  onClose,
  onSelectTier,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#fcf9f5] rounded-2xl shadow-2xl border border-[#e5e2de] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#2a170f] text-[#ffdbcf] p-5 flex items-center justify-between border-b border-[#380d00]">
          <div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ff5e15] text-[20px]">receipt_long</span>
              <h3 className="font-extrabold text-base text-white tracking-wide uppercase">
                Official Gym Wholesale Rate Card & Tier Slabs
              </h3>
            </div>
            <p className="text-xs text-[#ffb59b] mt-0.5">
              Financial Year 2025 • Standard India Consumer MRP ₹130 / 65g Bar
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close rate card dialog"
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-5">
          {/* Summary Banner */}
          <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#f0ede9] text-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#5b4138]">Consumer MRP</span>
              <p className="text-base font-extrabold text-[#1c1c1a]">₹130</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#5b4138]">Max Margin</span>
              <p className="text-base font-extrabold text-[#ff5e15]">Up to 45%</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#5b4138]">Input GST</span>
              <p className="text-base font-extrabold text-[#7e5713]">18% Credit</p>
            </div>
          </div>

          {/* Tiers Breakdown */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1c1c1a]">
              Volume Margin Comparison
            </h4>
            <div className="overflow-x-auto rounded-xl border border-[#e5e2de] bg-white shadow-sm">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#f0ede9] text-[#5b4138] border-b border-[#e5e2de]">
                    <th className="p-3 font-bold uppercase tracking-wider">Tier Name</th>
                    <th className="p-3 font-bold uppercase tracking-wider">MOQ</th>
                    <th className="p-3 font-bold uppercase tracking-wider">Wholesale</th>
                    <th className="p-3 font-bold uppercase tracking-wider">Profit / Bar</th>
                    <th className="p-3 font-bold uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e2de]">
                  {WHOLESALE_TIERS.map((tier) => (
                    <tr key={tier.id} className="hover:bg-[#fcf9f5] transition-colors">
                      <td className="p-3 font-bold text-[#1c1c1a]">
                        <div className="flex items-center gap-1.5">
                          <span>{tier.name}</span>
                          {tier.isPopular && (
                            <span className="px-1.5 py-0.5 rounded bg-[#ff5e15] text-white text-[9px] font-black uppercase">
                              Popular
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#5b4138] font-normal block mt-0.5">
                          {tier.profitMarginPercent}% Net Margin
                        </span>
                      </td>
                      <td className="p-3 text-[#5b4138]">{tier.moq}</td>
                      <td className="p-3 font-extrabold text-[#1c1c1a]">₹{tier.wholesaleRate}</td>
                      <td className="p-3 font-bold text-emerald-700">+₹{tier.profitPerBar}</td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => {
                            onSelectTier(tier.id);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#a93800] hover:bg-[#ff5e15] text-white text-[11px] font-bold uppercase tracking-wider transition-all"
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Complimentary Front Desk Kit Details */}
          <div className="p-4 rounded-xl bg-white border border-[#e5e2de] shadow-sm flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1c1c1a] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px] text-[#ff5e15]">featured_play_list</span>
              Included 100% Free with Every B2B Partner Order:
            </h4>
            <ul className="text-xs text-[#5b4138] space-y-1.5 list-disc pl-4">
              <li>Heavy-gauge 24-bar countertop acrylic display stand (matte black + electric orange).</li>
              <li>Waterproof A2 laminated macro posters for locker rooms & weight training floor.</li>
              <li>Individually wrapped 15g tasting bites to convert hesitant gym members.</li>
              <li>Automatic 18% GST input tax credit digital tax invoice with HSN #2106.</li>
              <li>
                <strong>60-Day Unsold Stock Buyback Guarantee:</strong> 100% refund on unsealed cartons.
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f6f3ef] border-t border-[#e5e2de] flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#2a170f] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#380d00] transition-colors"
          >
            Close Rate Card
          </button>
        </div>
      </div>
    </div>
  );
};
