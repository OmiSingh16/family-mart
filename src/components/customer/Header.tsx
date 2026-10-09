'use client';

import Link from 'next/link';
import { Search, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import { APP_NAME } from '@/lib/constants';

export function Header() {
  const hydrated = useHydration();
  const { getTotals, openCart } = useCartStore();
  const totals = getTotals();

  const itemCount = hydrated ? totals.items_count : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🛒</span>
          <span className="font-display text-xl font-bold text-brand-green-700">
            {APP_NAME}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/search">
            <Button variant="ghost" size="icon" aria-label="Search">
              <Search className="h-5 w-5" />
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={openCart}
            aria-label="Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {hydrated && itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-green-600 text-xs font-semibold text-white">
                {itemCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}