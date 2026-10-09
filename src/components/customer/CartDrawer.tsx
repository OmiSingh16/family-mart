'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { formatCurrency } from '@/lib/format';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';

export function CartDrawer() {
  const hydrated = useHydration();
  const {
    items,
    isOpen,
    closeCart,
    getTotals,
    incrementQuantity,
    decrementQuantity,
    removeItem,
  } = useCartStore();

  const totals = getTotals();
  const displayItems = hydrated ? items : [];
  const displayTotals = hydrated
    ? totals
    : {
        subtotal: 0,
        delivery_charge: 0,
        total: 0,
        items_count: 0,
        is_free_delivery: false,
        amount_for_free_delivery: 0,
      };

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent className="flex w-full flex-col p-0 sm:max-w-md">
        {/* Header */}
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle>Your Cart ({displayTotals.items_count})</SheetTitle>
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {displayItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ShoppingCart className="mb-4 h-12 w-12 text-gray-300" />
              <p className="text-gray-500">Your cart is empty</p>
              <Link
                href="/search"
                onClick={closeCart}
                className="mt-4 text-sm font-medium hover:underline"
                style={{ color: '#16a34a' }}
              >
                Browse products →
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {displayItems.map((item) => (
                <li
                  key={item.product_id}
                  className="flex gap-3 border-b pb-4"
                >
                  {/* ⭐ Product Image */}
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-50"
                  >
                    {item.image_url ? (
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-2xl">
                        🛒
                      </div>
                    )}
                  </Link>

                  {/* Details */}
                  <div className="flex min-w-0 flex-1 flex-col">
                    {/* Name + Price row */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="line-clamp-2 text-sm font-medium text-gray-900 hover:text-emerald-600"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {item.unit}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-sm font-bold text-gray-900">
                          {formatCurrency(item.selling_price * item.quantity)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatCurrency(item.selling_price)} each
                        </p>
                      </div>
                    </div>

                    {/* Quantity + Delete row */}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 text-gray-700 transition hover:bg-gray-100"
                          onClick={() => decrementQuantity(item.product_id)}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.75rem] text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-200 text-gray-700 transition hover:bg-gray-100 disabled:opacity-40"
                          onClick={() => incrementQuantity(item.product_id)}
                          disabled={item.quantity >= item.stock_quantity}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="flex h-7 w-7 items-center justify-center rounded-md text-red-500 transition hover:bg-red-50"
                        onClick={() => removeItem(item.product_id)}
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {displayItems.length > 0 && (
          <div className="space-y-2 border-t px-5 py-4">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(displayTotals.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivery</span>
              <span>
                {displayTotals.is_free_delivery
                  ? '✅ FREE'
                  : formatCurrency(displayTotals.delivery_charge)}
              </span>
            </div>

            {!displayTotals.is_free_delivery &&
              displayTotals.amount_for_free_delivery > 0 && (
                <div
                  className="rounded-md p-2 text-xs font-medium"
                  style={{
                    background: '#ecfdf5',
                    color: '#16a34a',
                  }}
                >
                  Add {formatCurrency(displayTotals.amount_for_free_delivery)}{' '}
                  more for FREE delivery
                </div>
              )}

            <div className="flex justify-between border-t pt-2 font-bold">
              <span>Total</span>
              <span>{formatCurrency(displayTotals.total)}</span>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-4 flex h-12 w-full items-center justify-center rounded-md font-medium transition hover:opacity-90"
              style={{ backgroundColor: '#16a34a', color: '#ffffff' }}
            >
              Proceed to Checkout →
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}