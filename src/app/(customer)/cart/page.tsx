'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, X } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import { formatCurrency } from '@/lib/format';

export default function CartPage() {
  const hydrated = useHydration();
  const {
    items,
    incrementQuantity,
    decrementQuantity,
    removeItem,
    clearCart,
    getTotals,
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

  // Loading skeleton
  if (!hydrated) {
    return (
      <div
        className="container mx-auto px-4 py-8"
        style={{
          background:
            'linear-gradient(135deg, #faf7f0 0%, #fffef9 50%, #f5f0e6 100%)',
          minHeight: '100vh',
        }}
      >
        <div className="h-10 w-48 animate-pulse rounded-2xl bg-gray-200" />
        <div className="mt-8 space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-3xl bg-gray-100"
            />
          ))}
        </div>
      </div>
    );
  }

  // Empty cart
  if (displayItems.length === 0) {
    return (
      <div
        className="min-h-screen py-16"
        style={{
          background:
            'linear-gradient(135deg, #faf7f0 0%, #fffef9 50%, #f5f0e6 100%)',
        }}
      >
        <div className="container mx-auto px-4">
          <div
            className="mx-auto max-w-md rounded-3xl p-10 text-center"
            style={{
              background:
                'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
              boxShadow:
                '12px 12px 32px rgba(22,163,74,0.1), -8px -8px 24px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.03), inset 2px 2px 6px rgba(255,255,255,0.9)',
            }}
          >
            {/* Empty icon in clay circle */}
            <div
              className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full"
              style={{
                background:
                  'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                boxShadow:
                  'inset -3px -3px 8px rgba(22,163,74,0.08), inset 3px 3px 8px rgba(255,255,255,0.7)',
              }}
            >
              <ShoppingBag
                className="h-12 w-12"
                style={{ color: '#16a34a' }}
                strokeWidth={2}
              />
            </div>

            <h1
              className="font-display text-2xl font-black"
              style={{
                color: '#064e3b',
                textShadow:
                  '2px 2px 0px rgba(255,255,255,0.8), 4px 4px 12px rgba(6,78,59,0.15)',
              }}
            >
              Your cart is empty
            </h1>
            <p className="mt-2 text-sm" style={{ color: '#78716c' }}>
              Add some products to get started
            </p>

            <Link
              href="/search"
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-8 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              style={{
                background:
                  'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                boxShadow:
                  '8px 8px 20px rgba(22,163,74,0.35), -4px -4px 16px rgba(255,255,255,0.4), inset -2px -2px 5px rgba(0,0,0,0.15), inset 2px 2px 5px rgba(255,255,255,0.25)',
              }}
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen py-6 md:py-10"
      style={{
        background:
          'linear-gradient(135deg, #faf7f0 0%, #fffef9 50%, #f5f0e6 100%)',
      }}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1
              className="font-display text-3xl font-black tracking-tight md:text-4xl"
              style={{
                color: '#064e3b',
                textShadow:
                  '2px 2px 0px rgba(255,255,255,0.8), 4px 4px 12px rgba(6,78,59,0.15)',
              }}
            >
              Your Cart
            </h1>
            <p className="mt-1 text-sm font-medium" style={{ color: '#78716c' }}>
              {displayTotals.items_count} item
              {displayTotals.items_count !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Clear cart button — clay red */}
          <button
            type="button"
            onClick={() => {
              if (confirm('Remove all items from cart?')) {
                clearCart();
              }
            }}
            className="inline-flex h-10 items-center gap-2 rounded-2xl px-4 text-sm font-semibold transition-all hover:-translate-y-0.5"
            style={{
              background:
                'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
              color: '#dc2626',
              boxShadow:
                '4px 4px 12px rgba(220,38,38,0.1), -3px -3px 10px rgba(255,255,255,0.9), inset -1px -1px 3px rgba(220,38,38,0.03), inset 1px 1px 3px rgba(255,255,255,0.8)',
            }}
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
            Clear Cart
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Items */}
          <div className="lg:col-span-2">
            <ul className="space-y-4">
              {displayItems.map((item) => (
                <li
                  key={item.product_id}
                  className="flex gap-4 rounded-3xl p-4"
                  style={{
                    background:
                      'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
                    boxShadow:
                      '8px 8px 24px rgba(22,163,74,0.08), -6px -6px 18px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.02), inset 2px 2px 6px rgba(255,255,255,0.9)',
                  }}
                >
                  {/* Image — clay inset */}
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24"
                    style={{
                      background:
                        'linear-gradient(135deg, #faf7f0 0%, #f5f0e6 100%)',
                      boxShadow:
                        'inset -3px -3px 8px rgba(255,255,255,0.9), inset 3px 3px 8px rgba(22,163,74,0.06)',
                    }}
                  >
                    {item.image_url ? (
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-3xl">
                        🛒
                      </div>
                    )}
                  </Link>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="line-clamp-2 font-semibold transition-colors hover:text-emerald-700"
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
                      <div className="mt-1 flex items-baseline gap-2">
                        <span
                          className="font-bold"
                          style={{ color: '#064e3b' }}
                        >
                          {formatCurrency(item.selling_price)}
                        </span>
                        {item.mrp > item.selling_price && (
                          <span
                            className="text-xs line-through"
                            style={{ color: '#a8a29e' }}
                          >
                            {formatCurrency(item.mrp)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity controls + Delete */}
                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity — clay buttons */}
                      <div
                        className="flex items-center gap-1.5 rounded-2xl p-1"
                        style={{
                          background:
                            'linear-gradient(135deg, #faf7f0 0%, #f5f0e6 100%)',
                          boxShadow:
                            'inset -2px -2px 6px rgba(255,255,255,0.9), inset 2px 2px 6px rgba(22,163,74,0.05)',
                        }}
                      >
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0"
                          style={{
                            background:
                              'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
                            color: '#16a34a',
                            boxShadow:
                              '3px 3px 8px rgba(22,163,74,0.1), -2px -2px 6px rgba(255,255,255,1)',
                          }}
                          onClick={() => decrementQuantity(item.product_id)}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={3} />
                        </button>

                        <span
                          className="min-w-[2rem] text-center text-sm font-black"
                          style={{ color: '#064e3b' }}
                        >
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                          style={{
                            background:
                              'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                            color: '#ffffff',
                            boxShadow:
                              '3px 3px 8px rgba(22,163,74,0.3), -2px -2px 6px rgba(255,255,255,0.6), inset -1px -1px 2px rgba(0,0,0,0.1), inset 1px 1px 2px rgba(255,255,255,0.2)',
                          }}
                          onClick={() => incrementQuantity(item.product_id)}
                          disabled={item.quantity >= item.stock_quantity}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={3} />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Item total */}
                        <span
                          className="font-black"
                          style={{ color: '#064e3b' }}
                        >
                          {formatCurrency(
                            item.selling_price * item.quantity
                          )}
                        </span>

                        {/* Delete — clay red */}
                        <button
                          type="button"
                          className="flex h-9 w-9 items-center justify-center rounded-xl transition-all hover:-translate-y-0.5"
                          style={{
                            background:
                              'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
                            color: '#dc2626',
                            boxShadow:
                              '3px 3px 8px rgba(220,38,38,0.08), -2px -2px 6px rgba(255,255,255,1), inset -1px -1px 2px rgba(220,38,38,0.03), inset 1px 1px 2px rgba(255,255,255,0.9)',
                          }}
                          onClick={() => removeItem(item.product_id)}
                          aria-label="Remove"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div
              className="sticky top-24 rounded-3xl p-6"
              style={{
                background:
                  'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
                boxShadow:
                  '12px 12px 32px rgba(22,163,74,0.12), -8px -8px 24px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.02), inset 2px 2px 6px rgba(255,255,255,0.9)',
              }}
            >
              <h2
                className="flex items-center gap-2 font-display text-lg font-black"
                style={{ color: '#064e3b' }}
              >
                <ShoppingBag
                  className="h-5 w-5"
                  style={{ color: '#16a34a' }}
                  strokeWidth={2.5}
                />
                Order Summary
              </h2>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: '#57534e' }}>Subtotal</span>
                  <span
                    className="font-semibold"
                    style={{ color: '#111827' }}
                  >
                    {formatCurrency(displayTotals.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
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
                      <strong>
                        {formatCurrency(
                          displayTotals.amount_for_free_delivery
                        )}
                      </strong>{' '}
                      more for FREE delivery
                    </div>
                  )}

                <div
                  className="flex justify-between pt-3 text-lg font-black"
                  style={{
                    borderTop: '1px solid rgba(22,163,74,0.15)',
                  }}
                >
                  <span style={{ color: '#064e3b' }}>Total</span>
                  <span style={{ color: '#16a34a' }}>
                    {formatCurrency(displayTotals.total)}
                  </span>
                </div>
              </div>

              {/* Proceed to Checkout — clay green */}
              <Link
                href="/checkout"
                className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold text-white transition-all hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  background:
                    'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                  boxShadow:
                    '8px 8px 20px rgba(22,163,74,0.35), -4px -4px 16px rgba(255,255,255,0.4), inset -2px -2px 5px rgba(0,0,0,0.15), inset 2px 2px 5px rgba(255,255,255,0.25)',
                }}
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>

              {/* Continue Shopping — clay outline */}
              <Link
                href="/search"
                className="mt-3 flex h-11 w-full items-center justify-center rounded-2xl text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{
                  background:
                    'linear-gradient(135deg, #ffffff 0%, #fffef9 100%)',
                  color: '#16a34a',
                  border: '2px solid #86efac',
                  boxShadow:
                    '4px 4px 12px rgba(22,163,74,0.08), -3px -3px 10px rgba(255,255,255,0.9)',
                }}
              >
                Continue Shopping
              </Link>

              {/* Trust badges */}
              <div
                className="mt-6 space-y-2 rounded-2xl p-4"
                style={{
                  background:
                    'linear-gradient(135deg, #faf7f0 0%, #f5f0e6 100%)',
                  boxShadow:
                    'inset 2px 2px 6px rgba(22,163,74,0.04), inset -2px -2px 6px rgba(255,255,255,0.9)',
                }}
              >
                <p
                  className="flex items-center gap-2 text-xs font-medium"
                  style={{ color: '#57534e' }}
                >
                  <span style={{ color: '#16a34a', fontWeight: 700 }}>✓</span>{' '}
                  5 KM home delivery
                </p>
                <p
                  className="flex items-center gap-2 text-xs font-medium"
                  style={{ color: '#57534e' }}
                >
                  <span style={{ color: '#16a34a', fontWeight: 700 }}>✓</span>{' '}
                  Cash / UPI on delivery
                </p>
                <p
                  className="flex items-center gap-2 text-xs font-medium"
                  style={{ color: '#57534e' }}
                >
                  <span style={{ color: '#16a34a', fontWeight: 700 }}>✓</span>{' '}
                  WhatsApp order confirmation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}