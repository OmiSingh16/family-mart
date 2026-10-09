import type { Product } from '@/types/database';

export interface BundleItem {
  product_slug: string;
  quantity: number;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  tagline: string;
  items: BundleItem[];
}

// =====================================================
// BUNDLES — Edit these to match your actual product slugs
// =====================================================
export const BUNDLES: Bundle[] = [
  {
    id: 'weekly-essentials',
    name: 'Weekly Essentials',
    description: 'Everything you need for a week',
    icon: '📅',
    color: '#16a34a',
    tagline: '7 days • 1 person',
    items: [
      { product_slug: 'aashirvaad-atta-5kg', quantity: 1 },
      { product_slug: 'tata-salt-1kg', quantity: 1 },
      { product_slug: 'fortune-sunflower-1l', quantity: 1 },
      { product_slug: 'amul-gold-milk-1l', quantity: 2 },
      { product_slug: 'parle-g-800g', quantity: 1 },
    ],
  },
  {
    id: 'monthly-ration',
    name: 'Monthly Ration',
    description: 'Full month grocery for a family',
    icon: '🗓️',
    color: '#f97316',
    tagline: '30 days • 4 people',
    items: [
      { product_slug: 'aashirvaad-atta-5kg', quantity: 2 },
      { product_slug: 'tata-salt-1kg', quantity: 1 },
      { product_slug: 'fortune-sunflower-1l', quantity: 2 },
      { product_slug: 'amul-gold-milk-1l', quantity: 4 },
      { product_slug: 'parle-g-800g', quantity: 2 },
      { product_slug: 'dabur-honey-500g', quantity: 1 },
      { product_slug: 'surf-excel-1kg', quantity: 1 },
      { product_slug: 'colgate-200g', quantity: 1 },
    ],
  },
  {
    id: 'snacks-combo',
    name: 'Snacks Combo',
    description: 'Tea-time snacks for the family',
    icon: '🍪',
    color: '#eab308',
    tagline: 'Party pack',
    items: [
      { product_slug: 'parle-g-800g', quantity: 2 },
      { product_slug: 'britannia-goodday-200g', quantity: 3 },
      { product_slug: 'amul-gold-milk-1l', quantity: 2 },
    ],
  },
];

// Helper — get bundle by ID
export function getBundleById(id: string): Bundle | undefined {
  return BUNDLES.find((b) => b.id === id);
}