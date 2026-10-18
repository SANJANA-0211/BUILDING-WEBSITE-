export type PageView = 'bulk-orders-for-gyms' | 'home' | 'products-and-nutrition' | 'about-founder' | 'contact';

export interface Product {
  id: string;
  name: string;
  series: string;
  badge?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  altText: string;
  tag: string;
  description: string;
  protein: number; // in grams
  calories: number; // in kcal
  sugar: number; // in grams
  category: 'whey' | 'plant' | 'keto' | 'pack';
  prices: {
    boxOf6: number;
    boxOf12: number;
  };
  singleBarPrice: number;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  boxFormat: '6' | '12';
  price: number;
  quantity: number;
  image: string;
}

export interface B2BApplication {
  gymName: string;
  contactPerson: string;
  cityState: string;
  pincode: string;
  memberCount: string;
  expectedVolume: string;
  whatsappNumber: string;
  gstin?: string;
  freeSampleConsent: boolean;
  flavorPreference?: string[];
  submittedAt?: string;
  referenceId?: string;
}

export interface WholesaleTier {
  id: string;
  tierNumber: string;
  name: string;
  tagline: string;
  wholesaleRate: number;
  consumerMrp: number;
  profitMarginPercent: number;
  profitPerBar: number;
  moq: string;
  isPopular?: boolean;
  accentColor?: string;
  features: string[];
}
