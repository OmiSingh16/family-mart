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
import { Minus, Plus, Trash2, ShoppingCart, X } from 'lucide-react';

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
      <SheetContent
        className="flex w-full flex-col p-0 sm:max-w-md"
        style={{
          background:
            'linear-gradient(135deg, #faf7f0 0%, #fffef9 50%, #f5f0e6 100%)',
        }}
      >
        {/* Header */}
        <SheetHeader
          className="px-5 py-4"
          style={{
            borderBottom: '1px solid rgba(22, 163, 74, 0.15)',
          }}
        >
          <div className="flex items-center justify-between">
            <SheetTitle
              className="flex items-center gap-2 font-display text-lg font-bold"
              style={{ color: '#064e3b' }}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  background:
                    'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                  boxShadow:
                    '4px 4px 10px rgba(22,163,74,0.3), inset -2px -2px 4px rgba(0,0,0,0.1), inset 2px 2px 4px rgba(255,255,255,0.25)',
                }}
              >
                <ShoppingCart
                  className="h-4 w-4"
                  style={{ color: '#ffffff' }}
                  strokeWidth={2.5}
                />
              </span>
              Your Cart
              {displayTotals.items_count > 0 && (
                <span
                  className="rounded-full px-2 py-0.5 text-xs font-black"
                  style={{
                    background:
                      'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                    color: '#92400e',
                    boxShadow:
                      'inset -1px -1px 3px rgba(217,119,6,0.1), inset 1px 1px 3px rgba(255,255,255,0.8)',
                  }}
                >
                  {displayTotals.items_count}
                </span>
              )}
            </SheetTitle>


          </div>
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {displayItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              {/* Empty icon in clay circle */}
              <div
                className="mb-5 flex h-20 w-20 items-center justify-center rounded-full"
                style={{
                  background:
                    'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                  boxShadow:
                    'inset -3px -3px 8px rgba(22,163,74,0.08), inset 3px 3px 8px rgba(255,255,255,0.7)',
                }}
              >
                <ShoppingCart
                  className="h-9 w-9"
                  style={{ color: '#16a34a' }}
                  strokeWidth={2}
                />
              </div>

              <p
                className="text-base font-bold"
                style={{ color: '#064e3b' }}
              >
                Your cart is empty
              </p>
              <p className="mt-1 text-sm" style={{ color: '#78716c' }}>
                Add some products to get started
              </p>

              <Link
                href="/search"
                onClick={closeCart}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-2xl px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
                style={{
                  background:
                    'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                  boxShadow:
                    '6px 6px 14px rgba(22,163,74,0.3), -4px -4px 12px rgba(255,255,255,0.4), inset -2px -2px 4px rgba(0,0,0,0.15), inset 2px 2px 4px rgba(255,255,255,0.25)',
                }}
              >
                Browse Products →
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {displayItems.map((item) => (
                <li
                  key={item.product_id}
                  className="flex gap-3 rounded-2xl p-3"
                  style={{
                    background:
                      'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
                    boxShadow:
                      '6px 6px 16px rgba(22,163,74,0.06), -4px -4px 12px rgba(255,255,255,0.9), inset -1px -1px 3px rgba(22,163,74,0.02), inset 1px 1px 3px rgba(255,255,255,0.9)',
                  }}
                >
                  {/* Product Image */}
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl"
                    style={{
                      background:
                        'linear-gradient(135deg, #faf7f0 0%, #f5f0e6 100%)',
                      boxShadow:
                        'inset -2px -2px 6px rgba(255,255,255,0.8), inset 2px 2px 6px rgba(22,163,74,0.06)',
                    }}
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
                          className="line-clamp-2 text-sm font-semibold transition-colors hover:text-emerald-700"
                          style={{ color: '#111827' }}
                        >
                          {item.name}
                        </Link>
                        <p
                          className="mt-0.5 text-xs font-medium"
                          style={{ color: '#78716c' }}
                        >
                          {item.unit}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p
                          className="text-sm font-bold"
                          style={{ color: '#064e3b' }}
                        >
                          {formatCurrency(item.selling_price * item.quantity)}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: '#78716c' }}
                        >
                          {formatCurrency(item.selling_price)} each
                        </p>
                      </div>
                    </div>

                    {/* Quantity + Delete row */}
                    <div className="mt-2.5 flex items-center justify-between">
                      {/* Quantity controls — clay buttons */}
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          className="flex h-7 w-7 items-center justify-center rounded-lg transition-all hover:-translate-y-0.5 active:translate-y-0"
                          style={{
                            background:
                              'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
                            color: '#16a34a',
                            boxShadow:
                              '3px 3px 8px rgba(22,163,74,0.1), -2px -2px 6px rgba(255,255,255,1), inset -1px -1px 2px rgba(22,163,74,0.03), inset 1px 1px 2px rgba(255,255,255,0.9)',
                          }}
                          onClick={() => decrementQuantity(item.product_id)}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" strokeWidth={3} />
                        </button>

                        <span
                          className="min-w-[1.75rem] text-center text-sm font-black"
                          style={{ color: '#064e3b' }}
                        >
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          className="flex h-7 w-7 items-center justify-center rounded-lg transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                          style={{
                            background:
                              'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                            color: '#ffffff',
                            boxShadow:
                              '3px 3px 8px rgba(22,163,74,0.25), -2px -2px 6px rgba(255,255,255,0.6), inset -1px -1px 2px rgba(0,0,0,0.1), inset 1px 1px 2px rgba(255,255,255,0.2)',
                          }}
                          onClick={() => incrementQuantity(item.product_id)}
                          disabled={item.quantity >= item.stock_quantity}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" strokeWidth={3} />
                        </button>
                      </div>

                      {/* Delete button — clay red */}
                      <button
                        type="button"
                        className="flex h-7 w-7 items-center justify-center rounded-lg transition-all hover:-translate-y-0.5"
                        style={{
                          background:
                            'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
                          color: '#dc2626',
                          boxShadow:
                            '3px 3px 8px rgba(220,38,38,0.08), -2px -2px 6px rgba(255,255,255,1), inset -1px -1px 2px rgba(220,38,38,0.03), inset 1px 1px 2px rgba(255,255,255,0.9)',
                        }}
                        onClick={() => removeItem(item.product_id)}
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={2.5} />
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
          <div
            className="space-y-2.5 px-5 py-4"
            style={{
              borderTop: '1px solid rgba(22, 163, 74, 0.15)',
              background:
                'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
            }}
          >
            {/* Subtotal */}
            <div className="flex justify-between text-sm">
              <span style={{ color: '#57534e' }}>Subtotal</span>
              <span
                className="font-semibold"
                style={{ color: '#111827' }}
              >
                {formatCurrency(displayTotals.subtotal)}
              </span>
            </div>

            {/* Delivery */}
            <div className="flex justify-between text-sm">
              <span style={{ color: '#57534e' }}>Delivery</span>
              <span
                className="font-bold"
                style={{
                  color: displayTotals.is_free_delivery
                    ? '#16a34a'
                    : '#111827',
                }}
              >
                {displayTotals.is_free_delivery
                  ? '✅ FREE'
                  : formatCurrency(displayTotals.delivery_charge)}
              </span>
            </div>

            {/* Free delivery hint — clay amber */}
            {!displayTotals.is_free_delivery &&
              displayTotals.amount_for_free_delivery > 0 && (
                <div
                  className="rounded-xl p-3 text-xs font-semibold"
                  style={{
                    background:
                      'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                    color: '#92400e',
                    boxShadow:
                      'inset -2px -2px 5px rgba(217,119,6,0.1), inset 2px 2px 5px rgba(255,255,255,0.8)',
                  }}
                >
                  💡 Add{' '}
                  {formatCurrency(displayTotals.amount_for_free_delivery)} more
                  for FREE delivery
                </div>
              )}

            {/* Total */}
            <div
              className="flex justify-between pt-3 text-lg font-bold"
              style={{
                borderTop: '1px solid rgba(22, 163, 74, 0.15)',
              }}
            >
              <span style={{ color: '#064e3b' }}>Total</span>
              <span style={{ color: '#16a34a' }}>
                {formatCurrency(displayTotals.total)}
              </span>
            </div>

            {/* Checkout button — clay green */}
            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-2xl font-bold text-white transition-all hover:-translate-y-0.5 active:translate-y-0"
              style={{
                background:
                  'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                boxShadow:
                  '8px 8px 20px rgba(22,163,74,0.35), -4px -4px 16px rgba(255,255,255,0.4), inset -2px -2px 5px rgba(0,0,0,0.15), inset 2px 2px 5px rgba(255,255,255,0.25)',
              }}
            >
              <ShoppingCart className="h-5 w-5" strokeWidth={2.5} />
              Proceed to Checkout
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}