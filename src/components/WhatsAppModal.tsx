import React, { useState } from 'react';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/mockData';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: 'wholesale' | 'sample' | 'urgent' | 'general';
  gymName?: string;
  contactName?: string;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  onClose,
  defaultTopic = 'wholesale',
  gymName = '',
  contactName = '',
}) => {
  const [topic, setTopic] = useState<'wholesale' | 'sample' | 'urgent' | 'general'>(defaultTopic);
  const [facilityName, setFacilityName] = useState(gymName);
  const [personName, setPersonName] = useState(contactName);
  const [city, setCity] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getDraftMessage = () => {
    const gym = facilityName.trim() ? `for ${facilityName.trim()}` : '';
    const loc = city.trim() ? `in ${city.trim()}` : '';
    const name = personName.trim() ? `My name is ${personName.trim()}.` : '';

    switch (topic) {
      case 'sample':
        return `Hi Rohit! ${name} I run a fitness center ${gym} ${loc} and would love to request the Free 6-Bar Gym Tasting Box and acrylic counter stand catalog. Could you guide me on the dispatch verification?`;
      case 'urgent':
        return `Hi Rohit, urgent wholesale request! ${name} We run ${gym || 'a gym'} ${loc} and want to place a restock order for 100+ bars for dispatch today. Please share current batch availability and wholesale pricing.`;
      case 'general':
        return `Hi ProteiNX Team! ${name} I have an inquiry regarding your 21g clean whey protein bars and potential collaboration ${gym} ${loc}.`;
      case 'wholesale':
      default:
        return `Hi Rohit! ${name} I am interested in Monetizing our Gym Front Desk ${gym} ${loc} with ProteiNX. Please send over the Wholesale Rate Card, tier slabs (up to 45% margin), and 60-day buyback details.`;
    }
  };

  const finalMessage = customNote.trim()
    ? `${getDraftMessage()}\n\nNote: ${customNote.trim()}`
    : getDraftMessage();

  const handleLaunchWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(finalMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#fcf9f5] rounded-2xl shadow-2xl border border-[#e5e2de] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#2a170f] text-[#ffdbcf] p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold shadow-md">
              <span className="material-symbols-outlined text-[24px]">chat</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-white tracking-wide">
                  Order on WhatsApp B2B
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                  Live
                </span>
              </div>
              <p className="text-xs text-[#ffb59b]">
                Rohit Verma • Head of B2B Alliances ({WHATSAPP_DISPLAY})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex flex-col gap-4">
          {/* Preset Topics */}
          <div>
            <label className="text-xs uppercase font-bold text-[#5b4138] tracking-wider block mb-2">
              Select Inquiry Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTopic('wholesale')}
                className={`p-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-left border transition-all ${
                  topic === 'wholesale'
                    ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                    : 'border-[#e5e2de] bg-white text-[#5b4138] hover:bg-[#f6f3ef]'
                }`}
              >
                Wholesale Rate Card
              </button>
              <button
                type="button"
                onClick={() => setTopic('sample')}
                className={`p-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-left border transition-all ${
                  topic === 'sample'
                    ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                    : 'border-[#e5e2de] bg-white text-[#5b4138] hover:bg-[#f6f3ef]'
                }`}
              >
                Claim Free Sample Kit
              </button>
              <button
                type="button"
                onClick={() => setTopic('urgent')}
                className={`p-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-left border transition-all ${
                  topic === 'urgent'
                    ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                    : 'border-[#e5e2de] bg-white text-[#5b4138] hover:bg-[#f6f3ef]'
                }`}
              >
                ⚡ Urgent Stock Order
              </button>
              <button
                type="button"
                onClick={() => setTopic('general')}
                className={`p-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-left border transition-all ${
                  topic === 'general'
                    ? 'border-[#ff5e15] bg-[#ffdbcf]/50 text-[#a93800]'
                    : 'border-[#e5e2de] bg-white text-[#5b4138] hover:bg-[#f6f3ef]'
                }`}
              >
                General Inquiry
              </button>
            </div>
          </div>

          {/* Optional Quick Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="text-[11px] uppercase font-bold text-[#5b4138] tracking-wider block mb-1">
                Your Gym / Facility Name
              </label>
              <input
                type="text"
                value={facilityName}
                onChange={(e) => setFacilityName(e.target.value)}
                placeholder="e.g. Iron Core Fitness"
                className="w-full px-3 py-2 text-xs bg-white border border-[#e5e2de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
              />
            </div>
            <div>
              <label className="text-[11px] uppercase font-bold text-[#5b4138] tracking-wider block mb-1">
                City / Location
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Mumbai / Bangalore"
                className="w-full px-3 py-2 text-xs bg-white border border-[#e5e2de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
              />
            </div>
          </div>

          {/* Draft Preview Box */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase font-bold text-[#5b4138] tracking-wider">
                WhatsApp Message Preview
              </span>
              <button
                onClick={handleCopy}
                className="text-xs text-[#a93800] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[14px]">content_copy</span>
                {copied ? 'Copied!' : 'Copy Text'}
              </button>
            </div>
            <div className="p-3.5 bg-white border border-[#e5e2de] rounded-xl text-xs text-[#1c1c1a] font-mono leading-relaxed whitespace-pre-wrap shadow-inner max-h-36 overflow-y-auto">
              {finalMessage}
            </div>
          </div>

          {/* Additional note */}
          <div>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Add specific question or required bar quantities (optional)..."
              className="w-full px-3 py-2 text-xs bg-white border border-[#e5e2de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
            />
          </div>

          {/* Trust strip */}
          <div className="p-2.5 rounded-lg bg-[#f0ede9] text-[11px] text-[#5b4138] flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-[#7e5713]">verified</span>
            <span>Avg reply time: &lt; 10 mins • Direct B2B Wholesale Alliances desk</span>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 bg-[#f6f3ef] border-t border-[#e5e2de] flex flex-col sm:flex-row gap-2">
          <button
            onClick={handleLaunchWhatsApp}
            className="flex-1 py-3 px-4 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95 cursor-pointer"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">send</span>
            Start Chat on WhatsApp
          </button>
          <button
            onClick={onClose}
            className="py-3 px-4 rounded-lg bg-white border border-[#e5e2de] text-[#1c1c1a] font-bold text-xs uppercase tracking-wider hover:bg-gray-100 transition-colors"
            type="button"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
