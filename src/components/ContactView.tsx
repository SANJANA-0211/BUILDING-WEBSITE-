import React, { useState } from 'react';
import { PageView } from '../types';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/mockData';

interface ContactViewProps {
  onNavigate: (page: PageView) => void;
  onOpenWhatsApp: (topic?: 'wholesale' | 'sample' | 'urgent' | 'general') => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigate,
  onOpenWhatsApp,
}) => {
  const [inquiryType, setInquiryType] = useState('Order Tracking');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [orderId, setOrderId] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [ticketId, setTicketId] = useState('');

  // Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const generatedCode = `TKT-${Math.floor(1000 + Math.random() * 9000)}B`;
      setTicketId(generatedCode);
      setIsSubmitting(false);
      setToastVisible(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setOrderId('');
      setMessage('');
    }, 700);
  };

  const contactFaqs = [
    {
      q: 'How is ProteiNX different from other Indian protein bars?',
      a: 'Most commercial Indian protein bars mask substandard soy isolates with cheap date paste, hydrogenated fats, or sugar-alcohols like maltitol that cause intense digestive bloating. ProteiNX utilizes 100% grass-fed ultra-filtered Whey Protein Isolate and Concentrate cold-extruded without heat treatment—preserving bio-available amino acids. We use whole South Indian cacao nibs, natural nut butters, and prebiotic chicory root fiber for clean, steady gut endurance.',
    },
    {
      q: 'Are there any artificial sweeteners like maltitol or sucralose?',
      a: 'Absolute zero. We do not use maltitol, acesulfame potassium, aspartame, or sucralose. ProteiNX is naturally micro-sweetened with ultra-pure Monk Fruit extract and high-grade Stevia Rebaudiana (Reb-M), yielding 0g added sugar and keeping insulin spikes flat for ketogenic and diabetic athletes alike.',
    },
    {
      q: 'How fast does metro delivery take in India?',
      a: 'Orders placed before 2:00 PM IST qualify for same-day dispatch from our nearest fulfillment node (Delhi NCR, Bengaluru, Mumbai, Hyderabad, Kolkata). Metro cities typically receive their shipments in 24 to 48 hours in thermally lined foil wraps to withstand summer temperatures. Rest-of-India delivery takes 3 to 4 business days.',
    },
    {
      q: 'What is your 100% Taste & Macro Guarantee policy?',
      a: 'If you try your first bar in any 12-bar box or variety pack and genuinely dislike the taste profile or texture, notify us on WhatsApp (+91 98765 43210) within 7 days of delivery. We will issue a full 100% refund or immediately ship an alternative flavor of your choice—no return of the remaining bars required.',
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Top Banner */}
      <section className="relative w-full overflow-hidden pb-12 pt-8 md:pt-12 bg-[#fcf9f5]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
            <span className="text-xs uppercase font-bold text-[#5b4138] tracking-wider">
              Home • Athlete Support & Partnerships
            </span>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eae8e4] text-[#1c1c1a] text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5e15] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff5e15]"></span>
              </span>
              <span>Support Desk: Active (Avg. Wait 4 Min)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#fcd8ca] text-[#2a170f] text-xs uppercase font-bold tracking-wider w-max">
                <span className="material-symbols-outlined text-[16px] text-[#a93800]">bolt</span>
                Athlete Support & Partnerships
              </span>
              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#1c1c1a] leading-none">
                We’re Here To <br />
                <span className="text-[#ff5e15]">Fuel Your Hustle.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#5b4138] max-w-2xl pt-1">
                Got a question about our clean lab formulations, order tracking, bulk wholesale, or brand sponsorship? Reach out directly. No canned bots—real nutrition nerds only.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="p-4 rounded-xl bg-[#f6f3ef] border border-[#e5e2de] shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#5b4138]">Metro Express Dispatch</span>
                  <p className="text-xl font-black text-[#1c1c1a]">24-48 HRS</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#eae8e4] flex items-center justify-center text-[#ff5e15]">
                  <span className="material-symbols-outlined text-[24px]">local_shipping</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#2a170f] text-white shadow-sm flex items-center justify-between border border-[#380d00]">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#ffdbcf]">Pincodes Covered</span>
                  <p className="text-xl font-black text-white">19,000+</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#ffdbcf]">
                  <span className="material-symbols-outlined text-[24px]">pin_drop</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Direct Contact Channels */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
            {/* WhatsApp */}
            <div className="rounded-2xl p-5 bg-white border border-[#e5e2de] shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0ede9] flex items-center justify-center text-[#25D366]">
                    <span className="material-symbols-outlined text-[24px]">chat</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#f0ede9] text-[10px] uppercase font-bold text-[#a93800]">
                    Fastest
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1c1c1a]">Live WhatsApp Hotline</h3>
                <p className="text-lg font-black text-[#1c1c1a] pt-1">{WHATSAPP_DISPLAY}</p>
                <p className="text-xs text-[#5b4138] pt-2 leading-relaxed">
                  Response time &lt; 15 mins. Mon – Sat, 8:00 AM – 10:00 PM IST. Direct chat with our squad.
                </p>
              </div>
              <button
                onClick={() => onOpenWhatsApp('general')}
                className="mt-4 w-full py-2.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs uppercase font-extrabold tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">send</span>
                Open WhatsApp Now
              </button>
            </div>

            {/* Email logistics */}
            <div className="rounded-2xl p-5 bg-white border border-[#e5e2de] shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0ede9] flex items-center justify-center text-[#73584e]">
                    <span className="material-symbols-outlined text-[24px]">package_2</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#f0ede9] text-[10px] uppercase font-bold text-[#5b4138]">
                    Logistics
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1c1c1a]">Track or Modify Orders</h3>
                <p className="text-xs font-bold text-[#a93800] pt-1">support@proteinx.in</p>
                <p className="text-xs text-[#5b4138] pt-2 leading-relaxed">
                  Pan-India delivery queries, temperature-controlled courier verification, returns & missing boxes.
                </p>
              </div>
              <a
                href="mailto:support@proteinx.in"
                className="mt-4 w-full py-2.5 rounded-lg bg-[#f0ede9] hover:bg-[#2a170f] hover:text-white text-[#1c1c1a] text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <span className="material-symbols-outlined text-[16px]">mail</span>
                Email Logistics
              </a>
            </div>

            {/* Gym B2B wholesale */}
            <div className="rounded-2xl p-5 bg-white border border-[#e5e2de] shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0ede9] flex items-center justify-center text-[#7e5713]">
                    <span className="material-symbols-outlined text-[24px]">fitness_center</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#fcd8ca] text-[10px] uppercase font-bold text-[#2a170f]">
                    B2B Margin
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1c1c1a]">B2B Gym Wholesale</h3>
                <p className="text-xs font-bold text-[#a93800] pt-1">wholesale@proteinx.in</p>
                <p className="text-xs text-[#5b4138] pt-2 leading-relaxed">
                  Special tier margins for gym chains, CrossFit boxes, independent personal trainers & fitness cafes.
                </p>
              </div>
              <button
                onClick={() => onNavigate('bulk-orders-for-gyms')}
                className="mt-4 w-full py-2.5 rounded-lg bg-[#f0ede9] hover:bg-[#2a170f] hover:text-white text-[#1c1c1a] text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-1.5 transition-colors text-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">storefront</span>
                Request Gym Deck
              </button>
            </div>

            {/* Food Science Labs */}
            <div className="rounded-2xl p-5 bg-white border border-[#e5e2de] shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0ede9] flex items-center justify-center text-[#1c1c1a]">
                    <span className="material-symbols-outlined text-[24px]">biotech</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#f0ede9] text-[10px] uppercase font-bold text-[#5b4138]">
                    Lab Verified
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1c1c1a]">Food Science & Labs</h3>
                <p className="text-xs font-bold text-[#a93800] pt-1">lab@proteinx.in</p>
                <p className="text-xs text-[#5b4138] pt-2 leading-relaxed">
                  Batch-specific HPLC Certificates of Analysis (CoA), allergen panels, heavy-metal safety disclosures.
                </p>
              </div>
              <a
                href="mailto:lab@proteinx.in"
                className="mt-4 w-full py-2.5 rounded-lg bg-[#f0ede9] hover:bg-[#2a170f] hover:text-white text-[#1c1c1a] text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <span className="material-symbols-outlined text-[16px]">science</span>
                Ask Formulation Lead
              </a>
            </div>
          </div>

          {/* Form and Facilities Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-12">
            {/* Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-[#e5e2de]">
              <div className="flex flex-col gap-1 pb-4 border-b border-[#e5e2de] mb-4">
                <span className="text-xs uppercase text-[#a93800] font-bold">
                  Priority Ticket Dispatch
                </span>
                <h2 className="text-2xl font-black uppercase text-[#1c1c1a]">Drop Us A Direct Pulse</h2>
                <p className="text-xs text-[#5b4138]">
                  Select your category to route your ticket immediately to the relevant department lead.
                </p>
              </div>

              {toastVisible && (
                <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center justify-between text-xs">
                  <div>
                    <strong>Ticket Logged Successfully! Ref #{ticketId}</strong>
                    <p className="mt-0.5">Our athlete support lead will WhatsApp/Email you within 4 hours.</p>
                  </div>
                  <button onClick={() => setToastVisible(false)} className="text-emerald-700 font-bold ml-2">
                    Dismiss
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-[11px] uppercase font-bold text-[#1c1c1a] block mb-2">
                    1. Select Inquiry Stream
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Order Tracking',
                      'Product & Allergen Query',
                      'Gym Bulk Wholesale',
                      'Athlete Sponsorship',
                      'General Feedback',
                    ].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInquiryType(type)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          inquiryType === type
                            ? 'bg-[#2a170f] text-white shadow-sm'
                            : 'bg-[#f0ede9] text-[#5b4138] hover:bg-[#eae8e4]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] uppercase font-bold text-[#5b4138]">Full Name *</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Vikramaditya Sharma"
                      className="px-3.5 py-2.5 rounded-lg border border-[#e5e2de] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] uppercase font-bold text-[#5b4138]">Email Address *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@athlete.in"
                      className="px-3.5 py-2.5 rounded-lg border border-[#e5e2de] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] uppercase font-bold text-[#5b4138]">WhatsApp / Mobile *</label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs text-[#5b4138] font-bold">+91</span>
                      <input
                        type="tel"
                        pattern="[0-9]{10}"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 00000"
                        className="w-full pl-11 pr-3.5 py-2.5 rounded-lg border border-[#e5e2de] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] uppercase font-bold text-[#5b4138]">
                      Order ID (Optional)
                    </label>
                    <input
                      type="text"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder="#PNX-84920"
                      className="px-3.5 py-2.5 rounded-lg border border-[#e5e2de] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[11px] uppercase font-bold text-[#5b4138]">
                      Message & Inquiry Details *
                    </label>
                    <span className="text-[10px] text-gray-400">{message.length} / 800</span>
                  </div>
                  <textarea
                    rows={4}
                    maxLength={800}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your batch number, gym location details, or specific allergen questions here..."
                    className="p-3 rounded-lg border border-[#e5e2de] text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5e15] resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-lg bg-[#ff5e15] hover:bg-[#a93800] text-white text-xs uppercase font-extrabold tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Transmitting...' : 'Send Message to ProteiNX Team'}
                </button>
              </form>
            </div>

            {/* Facilities Info */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#e5e2de]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0ede9] text-[#a93800] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">science</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#7e5713]">Innovation & R&D</span>
                    <h4 className="text-sm font-bold text-[#1c1c1a]">Bengaluru Formulation Lab</h4>
                    <p className="text-xs text-[#5b4138] mt-1 leading-relaxed">
                      ProteiNX Science Hub, 100 Ft Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#e5e2de]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0ede9] text-[#2a170f] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">precision_manufacturing</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#a93800]">Clean Room Production</span>
                    <h4 className="text-sm font-bold text-[#1c1c1a]">Pune Cold-Extrusion Plant</h4>
                    <p className="text-xs text-[#5b4138] mt-1 leading-relaxed">
                      ProteiNX Labs Pvt Ltd, Plot 42/B, Hinjewadi Phase 2, Pune, Maharashtra 411057 (Capacity: 85,000 bars/day)
                    </p>
                  </div>
                </div>
              </div>

              {/* Pan-India Nodes */}
              <div className="bg-[#f6f3ef] rounded-2xl p-5 border border-[#e5e2de]">
                <h4 className="text-xs uppercase font-bold text-[#1c1c1a] tracking-wider mb-2">
                  5 Regional Dispatch Nodes
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#5b4138]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#ff5e15]"></span> Delhi NCR
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#ff5e15]"></span> Bengaluru
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#ff5e15]"></span> Mumbai Metro
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#ff5e15]"></span> Hyderabad
                  </span>
                </div>
                <div className="mt-3 p-2.5 rounded-lg bg-[#2a170f] text-white text-[11px] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ffdbcf] text-[18px]">verified</span>
                  <span>19,000+ Indian Pincodes serviced via Bluedart & Delhivery.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Accordion FAQs */}
          <div className="pt-6 pb-12 max-w-3xl mx-auto">
            <h3 className="text-xl sm:text-2xl uppercase tracking-tight text-[#1c1c1a] font-extrabold mb-6 text-center">
              Everything You Need To Know
            </h3>
            <div className="flex flex-col gap-2">
              {contactFaqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="rounded-xl bg-white border border-[#e5e2de] overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer"
                      type="button"
                    >
                      <span className="text-sm font-bold text-[#1c1c1a]">{faq.q}</span>
                      <span className="material-symbols-outlined text-[20px] text-[#ff5e15]">
                        {isOpen ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-4 pt-0 text-xs text-[#5b4138] leading-relaxed border-t border-[#f0ede9]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
