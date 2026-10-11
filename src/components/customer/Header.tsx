'use client';

import Link from 'next/link';
import { Search, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import { APP_NAME } from '@/lib/constants';

export function Header() {
  const hydrated = useHydration();
  const { openCart } = useCartStore();

  const rawCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const itemCount = hydrated ? rawCount : 0;

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className="w-full"
        style={{
          background:
            'linear-gradient(135deg, #faf7f0 0%, #fffef9 50%, #f5f0e6 100%)',
          boxShadow:
            '0 4px 20px rgba(22, 163, 74, 0.08), inset 0 -1px 0 rgba(22, 163, 74, 0.12)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo — Clay style */}
          <Link href="/" className="group flex items-center gap-2.5">
            {/* Logo mark — Green clay */}
            <div
              className="flex h-11 w-11 items-center justify-center rounded-2xl text-xl transition-all group-hover:-translate-y-0.5 group-hover:scale-105"
              style={{
                background:
                  'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                boxShadow:
                  '6px 6px 16px rgba(22, 163, 74, 0.35), -4px -4px 12px rgba(255, 255, 255, 1), inset -2px -2px 5px rgba(0, 0, 0, 0.15), inset 2px 2px 5px rgba(255, 255, 255, 0.3)',
              }}
            >
              🛒
            </div>

            {/* App name — Green gradient text */}
            <div className="flex flex-col leading-none">
              <span
                className="font-display text-lg font-black tracking-tight md:text-xl"
                style={{
                  background:
                    'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {APP_NAME}
              </span>
              <span
                className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-widest sm:block"
                style={{ color: '#a8a29e' }}
              >
                Your Local Store
              </span>
            </div>
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search Button — Beige clay */}
            <Link
              href="/search"
              aria-label="Search"
              className="group flex h-10 w-10 items-center justify-center rounded-2xl transition-all hover:-translate-y-0.5 active:translate-y-0"
              style={{
                background:
                  'linear-gradient(135deg, #ffffff 0%, #faf7f0 100%)',
                boxShadow:
                  '4px 4px 10px rgba(22, 163, 74, 0.1), -3px -3px 8px rgba(255, 255, 255, 1), inset -1px -1px 3px rgba(22, 163, 74, 0.05), inset 1px 1px 3px rgba(255, 255, 255, 0.9)',
                border: '1px solid rgba(22, 163, 74, 0.08)',
              }}
            >
              <Search
                className="h-5 w-5 transition-transform group-hover:scale-110"
                style={{ color: '#16a34a' }}
                strokeWidth={2.5}
              />
            </Link>

            {/* Cart Button — Beige clay */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Cart (${itemCount} items)`}
              className="group relative flex h-10 w-10 items-center justify-center rounded-2xl transition-all hover:-translate-y-0.5 active:translate-y-0"
              style={{
                background:
                  'linear-gradient(135deg, #ffffff 0%, #faf7f0 100%)',
                boxShadow:
                  '4px 4px 10px rgba(22, 163, 74, 0.1), -3px -3px 8px rgba(255, 255, 255, 1), inset -1px -1px 3px rgba(22, 163, 74, 0.05), inset 1px 1px 3px rgba(255, 255, 255, 0.9)',
                border: '1px solid rgba(22, 163, 74, 0.08)',
              }}
            >
              <ShoppingCart
                className="h-5 w-5 transition-transform group-hover:scale-110"
                style={{ color: '#16a34a' }}
                strokeWidth={2.5}
              />

              {/* Badge — Green gradient */}
              {itemCount > 0 && (
                <span
                  className="absolute -right-1.5 -top-1.5 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full px-1.5 text-[10px] font-black transition-transform group-hover:scale-110"
                  style={{
                    background:
                      'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                    color: '#ffffff',
                    boxShadow:
                      '4px 4px 10px rgba(22, 163, 74, 0.5), -2px -2px 6px rgba(255, 255, 255, 0.9), inset -1px -1px 3px rgba(0, 0, 0, 0.15), inset 1px 1px 3px rgba(255, 255, 255, 0.3), 0 0 0 2px #faf7f0',
                  }}
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}