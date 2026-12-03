export type TierId = 'single' | 'duo' | 'pro';
export type FinishId = 'obsidian' | 'titanium';
export type ShippingId = 'us-ca' | 'intl';

export interface ProductTier {
  id: TierId;
  category: string;
  name: string;
  shortName: string;
  price: number;
  compareAtPrice?: number;
  savingsLabel?: string;
  description: string;
  inBox: string[];
  image: string;
  imageAlt: string;
  availability: string;
}

export interface FinishOption {
  id: FinishId;
  name: string;
  swatchClass: string;
  anodizeNote: string;
}

export interface ShippingOption {
  id: ShippingId;
  label: string;
  eta: string;
  cost: number;
}

export interface GalleryFrame {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export const IMAGES = {
  heroDesk: '/src/assets/images/kovacarry_hero_desk_1796320394679.jpg',
  foldedTravel: '/src/assets/images/kovacarry_folded_travel_1796320394868.jpg',
  duoKit: '/src/assets/images/kovacarry_duo_kit_1796320394755.jpg',
  cncDetail: '/src/assets/images/kovacarry_cnc_detail_1796320396062.jpg',
} as const;

export const HERO_GALLERY: GalleryFrame[] = [
  {
    id: 'desk',
    label: 'Workstation',
    caption: '65° vertical viewing angle with simultaneous 3-device wireless output',
    src: IMAGES.heroDesk,
    alt: 'KovaCarry anodized aluminum 3-in-1 magnetic dock holding smartphone, earbuds, and smartwatch on a dark slate desk',
  },
  {
    id: 'travel',
    label: 'Folded EDC',
    caption: 'Folds flat to 14.2mm for carry-on sleeves and daily commuter packs',
    src: IMAGES.foldedTravel,
    alt: 'KovaCarry dock folded flat beside a braided USB-C cable and leather passport wallet on dark stone',
  },
  {
    id: 'detail',
    label: 'Hinge Detail',
    caption: '316L stainless steel friction hinge rated for 15,000 fold cycles',
    src: IMAGES.cncDetail,
    alt: 'Macro view of KovaCarry CNC-machined chamfered aluminum housing and stainless steel hinge',
  },
];

export const PRODUCT_TIERS: ProductTier[] = [
  {
    id: 'single',
    category: 'Core Hardware · Single Unit',
    name: 'Single Magnetic Dock',
    shortName: 'Single Dock',
    price: 69,
    description:
      'One CNC-machined 3-in-1 foldable charging station with braided 1.5m USB-C cable.',
    inBox: [
      'KovaCarry Foldable 3-in-1 Dock',
      '1.5m Braided USB-C to USB-C Cable',
      '2-Year Global Hardware Warranty',
    ],
    image: IMAGES.foldedTravel,
    imageAlt: 'Single KovaCarry magnetic dock folded beside braided USB-C cable',
    availability: 'In Stock · Ships in 24h',
  },
  {
    id: 'duo',
    category: 'Work + Travel · Save $20',
    name: 'Desk + Travel Duo',
    shortName: 'Desk + Travel Duo',
    price: 118,
    compareAtPrice: 138,
    savingsLabel: 'Save $20',
    description:
      'Two matching or mixed-finish docks: keep one anchored at your studio desk and one packed.',
    inBox: [
      '2x KovaCarry Foldable 3-in-1 Docks',
      '2x 1.5m Braided USB-C Cables',
      'Priority Tracked Fulfillment',
    ],
    image: IMAGES.duoKit,
    imageAlt: 'Two KovaCarry magnetic docks in Obsidian Black and Raw Titanium with GaN adapter',
    availability: 'Best Value · Ships in 24h',
  },
  {
    id: 'pro',
    category: 'Complete Kit · Save $24',
    name: 'Pro Studio + GaN Kit',
    shortName: 'Pro Studio Kit',
    price: 145,
    compareAtPrice: 169,
    savingsLabel: 'Save $24',
    description:
      'Full dual-dock bundle paired with our compact 35W dual-port GaN wall adapter.',
    inBox: [
      '2x KovaCarry Foldable 3-in-1 Docks',
      '1x 35W Dual USB-C GaN Wall Charger',
      '2x 1.5m Braided USB-C Cables',
    ],
    image: IMAGES.heroDesk,
    imageAlt: 'KovaCarry Pro Studio Kit powering phone, earbuds, and smartwatch on slate workstation',
    availability: 'In Stock · Ships in 24h',
  },
];

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'obsidian',
    name: 'Obsidian Black',
    swatchClass: 'bg-zinc-900 border-zinc-600',
    anodizeNote: 'Type-III hard anodized matte slate finish',
  },
  {
    id: 'titanium',
    name: 'Raw Titanium',
    swatchClass: 'bg-zinc-400 border-zinc-300',
    anodizeNote: 'Micro-bead blasted natural alloy finish',
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'us-ca',
    label: 'US & Canada Tracked Standard',
    eta: '3–5 business days',
    cost: 0,
  },
  {
    id: 'intl',
    label: 'International Priority Air (UK / EU / APAC)',
    eta: '5–8 business days',
    cost: 15,
  },
];

export const HERO_METRICS = [
  { value: '15W', label: 'Qi2 Magnetic Snap Output' },
  { value: '185g', label: '6061-T6 CNC Aluminum' },
  { value: '14.2mm', label: 'Folded Travel Profile' },
  { value: '2-Year', label: 'Replacement Warranty' },
];

export const TECH_SPECS: SpecRow[] = [
  { label: 'Phone Output', value: '15W Qi2 / MagSafe Magnetic Alignment' },
  { label: 'Auxiliary Coils', value: '5W Earbuds Pad + 3W Watch Puck' },
  { label: 'Input Requirement', value: 'USB-C PD 20W–35W (9V/2.22A)' },
  { label: 'Chassis Material', value: 'CNC-Machined 6061-T6 Aluminum Alloy' },
  { label: 'Hinge Mechanism', value: '316L Stainless Steel · 15,000 Cycles' },
  { label: 'Folded Dimensions', value: '88 × 62 × 14.2 mm · 185 g' },
  { label: 'Magnetic Array', value: '18× N52 Neodymium Ring (1.2 kg Hold)' },
  { label: 'Thermal Control', value: 'Passive Alloy Heatsink + NTC Sensor' },
];

export const TESTIMONIAL = {
  quote:
    'Replaced three tangled travel bricks in my camera sling with a single 185g aluminum slab. My phone locks vertically on hotel nightstands without sliding.',
  author: 'Marcus Vance',
  role: 'Principal Industrial Designer',
  organization: 'Northline Studio, Seattle',
};
