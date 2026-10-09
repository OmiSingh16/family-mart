'use client';

import Link from 'next/link';
import { Search, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import { APP_NAME } from '@/lib/constants';

export function Header() {
  const hydrated = useHydration();
  const { openCart } = useCartStore();

  // Item count directly from store
  const rawCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const itemCount = hydrated ? rawCount : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🛒</span>
          <span className="font-display text-xl font-bold text-brand-green-700">
            {APP_NAME}
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/search"
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100"
          >
            <Search className="h-5 w-5" />
          </Link>

          {/* ⭐ Cart Icon with Badge */}
          <button
            type="button"
            onClick={openCart}
            aria-label={`Cart (${itemCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100"
          >
            <ShoppingCart className="h-5 w-5" />

            {/* NUMBER BADGE ON ICON */}
            {itemCount > 0 && (
              <span
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 text-[10px] font-bold"
                style={{
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  boxShadow: '0 0 0 2px #ffffff',
                }}
              >
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}