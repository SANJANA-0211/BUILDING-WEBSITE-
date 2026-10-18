import { Product, WholesaleTier } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'belgian-dark-chocolate',
    name: 'Belgian Dark Chocolate Fudge Crisp',
    series: 'Intense Indulgence Series',
    badge: 'Best Seller',
    rating: 4.9,
    reviewsCount: 1200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMe1HkGAUuY1uAbS4ZPsMsOo0ZhXjyUMlehDP2LL5LhG79MvWE-DJvCEbKW32UWMRE8ZfRpRhWHj6XP0e1EBQCJAXk46BaYishK4OQT-txl1-_USLiRzXDlWUSNvnXK47gsXHG1dpDmJ2_EHAaTuoRYYmXPemcHZmCU0fBDh9gweJX7B5qlZUJX88R4OuecojKumPKkVosnkChA4TNukik-wp3aHxezCmP1drcerYU_8CyS2L7ntA3g',
    altText: 'Belgian Dark Chocolate Fudge Crisp protein bar resting on cracked roasted cocoa nibs',
    tag: 'Whey Isolate + Crisps',
    description: '70% single-origin roasted Ghana cocoa, crunchy whey crisps, and molten dark fudge core without lingering sweetener aftertaste.',
    protein: 21,
    calories: 190,
    sugar: 0,
    category: 'whey',
    prices: {
      boxOf6: 749,
      boxOf12: 1399
    },
    singleBarPrice: 130
  },
  {
    id: 'alphonso-mango-almond',
    name: 'Roasted Alphonso Mango & Almond',
    series: 'Summer Harvest Batch',
    badge: 'Seasonal Special',
    rating: 4.8,
    reviewsCount: 890,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqYOoLBSFI6jHCeP0FxxTDUAYCzVS4dh8bZNZe4Ikj1s48SDZbFJGWgpEfgQDpegkeoRo2o3hXVBziPN0NX1HmqvB7QYzzuzqIJTqgLAh6SpQh9t6R0vMrDfX-PHttCw0qx9ztV7FsUbO9sbYvI_aFqhgDA-WKHceK9aIboIG0YgJuGRS6-CVatVx5NjcWjWaylYlSCfNJBw_U0bGyT-rPNzv4Wa5YVmdFT_586gmHPkv8IvPJUNFtnA',
    altText: 'ProteiNX Roasted Alphonso Mango protein bar with real golden Ratnagiri mango slices',
    tag: 'Real Fruit Puree',
    description: 'Sun-drenched Alphonso pulp paired with toasted California almond slivers. Crisp, naturally tangy, and refreshing post-workout fuel.',
    protein: 20,
    calories: 185,
    sugar: 0,
    category: 'whey',
    prices: {
      boxOf6: 749,
      boxOf12: 1399
    },
    singleBarPrice: 130
  },
  {
    id: 'royal-kesar-pista',
    name: 'Royal Kesar Pista Crunch',
    series: 'Artisanal Heritage Line',
    badge: 'Desi Gourmet Edition',
    rating: 4.95,
    reviewsCount: 620,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiNTrulDvREg5G4t4lc8bw3We8fxJhbJ94f5WaIJ7GiyItlecYUU91HwnbAAAJumqduNsmnemIVj7S_fl5w3Knc2VlfxsrmHzmNK2a-2mju5ygzQQ62bvoy3bbdV-8-ZE_1REWKORz9S6oM5b8tQqIzGpJ_6A6RAzix-jCc1xfMUieUnQuTRaVFY6y-VJ3Rg7Dv0zTuBs2J7DjBlZlaWSoA-VDR1hgXdOeiseCf_2Um6FnTfULvyBGhg',
    altText: 'ProteiNX Royal Kesar Pista Crunch protein bar showcasing Kashmiri saffron strands and emerald green roasted Iranian pistachios',
    tag: 'Pure Kashmiri Saffron',
    description: 'Infused with hand-plucked Kashmiri saffron strands, crunchy Iranian pistachios, and rich cardamom notes with 21g clean protein.',
    protein: 21,
    calories: 195,
    sugar: 0,
    category: 'keto',
    prices: {
      boxOf6: 799,
      boxOf12: 1499
    },
    singleBarPrice: 140
  },
  {
    id: 'salted-caramel-cold-brew',
    name: 'Salted Caramel Cold Brew',
    series: 'Pre-Workout & Focus',
    badge: 'Chikmagalur Roast',
    rating: 4.88,
    reviewsCount: 950,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCNn9UpAJjuOkUDdxuhOayz7FFiBiie5FPgKqJlzi59BdJ4lF84Q9f_OI-RlRwTT397uAHQhEFheK0BhNXzGSoOPsxzzABEk5wLUKQ4PwL4G-OuCmdMJVlcqz7v2gaaXRjUpt5VRTJ82mc9dQ8bWqTK2AFNLxA3DNOh_-KYEGkvKjwKPCgsxqgHIBFE8Iwx9MOt7JPwdk11IJCi-nMciBgAXskFE67ymQg01NBryXwZZgjJfg-9fw_Rw',
    altText: 'ProteiNX Salted Caramel Cold Brew protein bar resting next to freshly roasted Chikmagalur Arabica coffee beans',
    tag: '65mg Natural Caffeine',
    description: 'Infused with Karnataka cold brew coffee extract, Himalayan pink salt caramel swirls, and ultra-filtered whey isolate.',
    protein: 21,
    calories: 192,
    sugar: 0,
    category: 'whey',
    prices: {
      boxOf6: 749,
      boxOf12: 1399
    },
    singleBarPrice: 130
  },
  {
    id: 'peanut-butter-cocoa',
    name: 'Peanut Butter Cocoa Crunch',
    series: 'Vegan Complete Amino Profile',
    badge: '100% Plant Based',
    rating: 4.79,
    reviewsCount: 740,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfdYK_TyC21UC9ngDh-BA6oWJN-xFydIGAlVazIZfPs5gM1KqK6O5YJd5fiTlC4PR1dpEyUbLGskR_Di0vZbjNAgAtoNotZEN3FyzpTp45zWroVkD3z8nl44VVwTCy6qO6PX2GTzQiJ5EoqcN9ePx0CZa0JdvQvcKSM9TqV4xOnF23R6cs4TbWMr2jFySsALzZgsfblb37tvVidLPd7i7jNrrMlllS8z2HmtUlpSkZw4Es2jUFiOqlpA',
    altText: 'ProteiNX plant based Crunchy Peanut Butter Cocoa bar surrounded by organic roasted Gujarat peanuts',
    tag: 'Pea + Brown Rice Isolate',
    description: 'Stone-ground roasted peanuts folded into dark unsweetened cacao and sprouted organic brown rice protein. Gentle on the gut.',
    protein: 18,
    calories: 198,
    sugar: 0,
    category: 'plant',
    prices: {
      boxOf6: 699,
      boxOf12: 1299
    },
    singleBarPrice: 120
  },
  {
    id: 'ultimate-variety-pack',
    name: 'Ultimate 12-Bar Variety Pack',
    series: 'All-In-One Sampler',
    badge: 'Special Launch Bundle',
    rating: 4.98,
    reviewsCount: 1650,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2whEY4M0BXX9X2fzSJdotV3NVlxmqyxeixHOxhfngqjinia1B1-lVJOCmfZJsDFlIBU-LoD1oQHBgtTtwcRqU6dYPL3crA5xhIM-KOh67YCmaMQ-H8DYkdvzW3XcxuVEzQpedHa74uvNPgREpfD5HDoFBIlQA9M14YyPe4ZzWjws2C54fwHTXrTAndn4K6lBniRncWfSSB73Z0qihMWS657y5nOIQgrojZDJ-nf9AdaQWXbtjkVHgMQ',
    altText: 'ProteiNX Ultimate 12-Bar Variety Discovery Pack featuring matte black protein bars and frosted gym shaker bottle',
    tag: '+ Free Gym Shaker Included',
    description: 'Contains 2 bars of each signature recipe (10 Whey + 2 Vegan) plus our 700ml BPA-free frosted leakproof protein shaker bottle.',
    protein: 21,
    calories: 190,
    sugar: 0,
    category: 'pack',
    prices: {
      boxOf6: 899,
      boxOf12: 1299
    },
    singleBarPrice: 130
  }
];

export const WHOLESALE_TIERS: WholesaleTier[] = [
  {
    id: 'starter',
    tierNumber: 'Tier 01',
    name: 'Gym Starter Box',
    tagline: 'Ideal for independent personal trainers, boutique yoga & pilates studios, and entry test orders.',
    wholesaleRate: 91,
    consumerMrp: 130,
    profitMarginPercent: 30,
    profitPerBar: 39,
    moq: '50 to 100 Bars (Assorted Flavors)',
    features: [
      'MOQ: 50 to 100 Bars (Assorted Flavors)',
      'Free Countertop 24-Bar Acrylic Display Stand',
      '10 Tasting Packs for Top Members',
      'Posters & Wall Banners (Optional Addon)'
    ]
  },
  {
    id: 'pro',
    tierNumber: 'Tier 02',
    name: 'Fitness Studio Pro',
    tagline: 'Designed for CrossFit boxes, MMA academies, and medium-scale gyms (200-500 members).',
    wholesaleRate: 80,
    consumerMrp: 130,
    profitMarginPercent: 38,
    profitPerBar: 50,
    moq: '100 to 300 Bars (Full Flavor Mix)',
    isPopular: true,
    features: [
      'MOQ: 100 to 300 Bars (Full Flavor Mix)',
      '2x Sleek Matte Black & Orange Acrylic Stands',
      '30 Member Tasting Bite Packs',
      'Free Full Marketing Kit (A2 Posters + Desk Standee)',
      '12 Free ProteiNX Pro Matte Black Shaker Bottles'
    ]
  },
  {
    id: 'distributor',
    tierNumber: 'Tier 03',
    name: 'Distributor & Chains',
    tagline: 'Built for multi-branch gym chains, regional distributors, and high-footfall sports retail outlets.',
    wholesaleRate: 71,
    consumerMrp: 130,
    profitMarginPercent: 45,
    profitPerBar: 59,
    moq: '300+ Bars (Scheduled Batches)',
    features: [
      'MOQ: 300+ Bars (Scheduled Batches)',
      'Custom Branded Counter Stands with Your Gym Logo',
      'Dedicated Account Manager & Express 48-hr Dispatch',
      'Flexible Net-15 Credit Terms for Verified Chains'
    ]
  }
];

export const WHATSAPP_NUMBER = '919876543210';
export const WHATSAPP_DISPLAY = '+91 98765 43210';
