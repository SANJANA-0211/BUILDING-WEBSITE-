import { B2BApplication, CartItem } from '../types';
import { WHATSAPP_NUMBER } from '../data/mockData';

export function createB2BWhatsAppUrl(app: B2BApplication): string {
  const lines = [
    `🏋️ *PROTEINX B2B GYM PARTNER APPLICATION*`,
    `--------------------------------------`,
    `🏢 *Gym / Facility:* ${app.gymName}`,
    `👤 *Contact Person:* ${app.contactPerson}`,
    `📍 *Location:* ${app.cityState} (Pincode: ${app.pincode})`,
    `👥 *Active Members:* ${app.memberCount || 'Not specified'}`,
    `📦 *Expected Volume:* ${app.expectedVolume || 'Starter Allocation'}`,
    `📱 *WhatsApp Contact:* +91 ${app.whatsappNumber}`,
    app.gstin ? `📄 *GSTIN:* ${app.gstin}` : `📄 *GST Invoice:* Requested upon dispatch`,
    app.freeSampleConsent ? `🎁 *Claim:* Complimentary 6-Bar Tasting Box & Stand Catalog` : ``,
    app.referenceId ? `🔖 *Ref ID:* ${app.referenceId}` : ``,
    `--------------------------------------`,
    `Hi Rohit Verma / B2B Alliances Team, please review our facility application and dispatch the wholesale rate card & tasting sample kit.`
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function createQuickWholesaleWhatsAppUrl(tierName?: string, volume?: number): string {
  let message = `Hi ProteiNX Wholesale Desk! I run a fitness facility and want wholesale details for our front desk.`;
  if (tierName && volume) {
    message = `Hi Rohit, I run a gym and estimated our monthly volume at ${volume} bars under ${tierName}. Could you share the wholesale price sheet and sample kit?`;
  } else if (tierName) {
    message = `Hi Rohit, I run a gym and want to inquire about the ${tierName} wholesale allocation. Please share current batch availability.`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function createCartWhatsAppUrl(items: CartItem[], total: number): string {
  const itemLines = items.map(
    (item, index) => `${index + 1}. ${item.name} (${item.boxFormat === '12' ? 'Box of 12' : 'Box of 6'}) x${item.quantity} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}`
  );

  const text = [
    `🛒 *NEW PROTEINX ORDER REQUEST*`,
    `--------------------------------------`,
    ...itemLines,
    `--------------------------------------`,
    `💰 *Estimated Total:* ₹${total.toLocaleString('en-IN')} (Use code PUMP20 for 20% off)`,
    `🚚 *Pan-India Same-Day Express Dispatch*`,
    `--------------------------------------`,
    `Hi ProteiNX, I would like to place this order via WhatsApp. Please share delivery details and UPI payment QR.`
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
