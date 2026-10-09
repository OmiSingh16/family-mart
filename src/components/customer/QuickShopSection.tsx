'use client';

import { useState } from 'react';
import { ShoppingBag, Loader2, Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useCartStore } from '@/lib/cart-store';
import { BUNDLES, type Bundle } from '@/lib/bundles';
import { toast } from 'sonner';
import type { Product } from '@/types/database';

export function QuickShopSection() {
  const { addBundle, openCart } = useCartStore();
  const [loading, setLoading] = useState<string | null>(null);
  const [added, setAdded] = useState<string | null>(null);

  const handleAddBundle = async (bundle: Bundle) => {
    setLoading(bundle.id);

    try {
      const supabase = createClient();
      const slugs = bundle.items.map((i) => i.product_slug);
      const { data: products, error } = await supabase
        .from('products')
        .select('*')
        .in('slug', slugs)
        .eq('is_active', true);

      if (error) throw error;

      if (!products || products.length === 0) {
        toast.error('Bundle products not available');
        setLoading(null);
        return;
      }

      const productsWithQty: Product[] = [];
      bundle.items.forEach((item) => {
        const product = products.find((p) => p.slug === item.product_slug);
        if (product) {
          for (let i = 0; i < item.quantity; i++) {
            productsWithQty.push(product);
          }
        }
      });

      if (productsWithQty.length === 0) {
        toast.error('No products found in this bundle');
        setLoading(null);
        return;
      }

      addBundle(productsWithQty, bundle.name);
      toast.success(`${bundle.name} added to cart!`);
      setAdded(bundle.id);

      setTimeout(() => openCart(), 400);
      setTimeout(() => setAdded(null), 2000);
    } catch (error) {
      console.error('Add bundle error:', error);
      toast.error('Failed to add bundle');
    } finally {
      setLoading(null);
    }
  };

  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <div className="mb-12 text-center">
        <div
          className="clay-chip mb-4 inline-flex"
          style={{
            background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
            color: '#92400e',
          }}
        >
          ⚡ One-Click Shopping
        </div>
        <h2
          className="font-display text-3xl font-bold md:text-4xl"
          style={{ color: '#111827' }}
        >
          Quick Shop Bundles
        </h2>
        <p className="mt-2" style={{ color: '#6b7280' }}>
          Perfect for weekly & monthly grocery shopping
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {BUNDLES.map((bundle) => {
          const isLoading = loading === bundle.id;
          const isAdded = added === bundle.id;

          return (
            <div
              key={bundle.id}
              className="clay-card overflow-hidden p-6"
              style={{
                background: `linear-gradient(135deg, ${bundle.color}10 0%, ${bundle.color}05 100%)`,
              }}
            >
              <div className="flex items-start justify-between">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl text-4xl"
                  style={{
                    background: `${bundle.color}20`,
                    boxShadow: `inset -2px -2px 6px rgba(255,255,255,0.8), inset 2px 2px 6px ${bundle.color}20`,
                  }}
                >
                  {bundle.icon}
                </div>
                <div
                  className="rounded-xl px-3 py-1.5 text-xs font-bold"
                  style={{
                    background: `${bundle.color}25`,
                    color: bundle.color,
                  }}
                >
                  {bundle.tagline}
                </div>
              </div>

              <h3
                className="mt-5 font-display text-xl font-bold"
                style={{ color: '#111827' }}
              >
                {bundle.name}
              </h3>
              <p className="mt-1 text-sm" style={{ color: '#6b7280' }}>
                {bundle.description}
              </p>

              <div
                className="mt-4 flex items-center gap-2 text-sm font-medium"
                style={{ color: '#6b7280' }}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {bundle.items.reduce((sum, i) => sum + i.quantity, 0)} items
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleAddBundle(bundle)}
                disabled={isLoading}
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-semibold text-white transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  background: isAdded
                    ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                    : `linear-gradient(135deg, ${bundle.color}, ${bundle.color}dd)`,
                  color: '#ffffff',
                  boxShadow: `6px 6px 14px ${bundle.color}44, -3px -3px 10px rgba(255,255,255,0.8), inset -2px -2px 4px rgba(0,0,0,0.1), inset 2px 2px 4px rgba(255,255,255,0.2)`,
                }}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Adding...
                  </>
                ) : isAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add Bundle to Cart
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}