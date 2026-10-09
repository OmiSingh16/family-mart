'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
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
      <div className="container mx-auto px-4 py-8">
        <div className="h-10 w-48 animate-pulse rounded bg-gray-200" />
        <div className="mt-8 space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-lg bg-gray-100"
            />
          ))}
        </div>
      </div>
    );
  }

  // Empty cart
  if (displayItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-brand-green-50">
            <ShoppingBag className="h-12 w-12 text-brand-green-600" />
          </div>
          <h1 className="font-display text-2xl font-bold text-gray-900">
            Your cart is empty
          </h1>
          <p className="mt-2 text-gray-600">Add some products to get started</p>
          <Link
            href="/search"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-md bg-brand-green-600 px-8 font-medium text-white transition hover:bg-brand-green-700"
            style={{ backgroundColor: '#16a34a', color: '#ffffff' }}
          >
            Browse Products →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">
            Your Cart
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            {displayTotals.items_count} item
            {displayTotals.items_count !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (confirm('Remove all items from cart?')) {
              clearCart();
            }
          }}
          className="text-sm font-medium text-red-500 hover:underline"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <ul className="space-y-3">
            {displayItems.map((item) => (
              <li
                key={item.product_id}
                className="flex gap-4 rounded-xl border bg-white p-4 shadow-sm"
              >
                {/* Image */}
                <Link
                  href={`/product/${item.slug}`}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-50 sm:h-24 sm:w-24"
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
                      className="font-medium text-gray-900 hover:text-brand-green-700"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-gray-500">{item.unit}</p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(item.selling_price)}
                      </span>
                      {item.mrp > item.selling_price && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatCurrency(item.mrp)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 rounded-md border">
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center text-gray-600 transition hover:bg-gray-100"
                        onClick={() => decrementQuantity(item.product_id)}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[2rem] text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center text-gray-600 transition hover:bg-gray-100 disabled:opacity-30"
                        onClick={() => incrementQuantity(item.product_id)}
                        disabled={item.quantity >= item.stock_quantity}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-bold text-gray-900">
                        {formatCurrency(item.selling_price * item.quantity)}
                      </span>
                      <button
                        type="button"
                        className="text-red-500 transition hover:text-red-700"
                        onClick={() => removeItem(item.product_id)}
                        aria-label="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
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
          <div className="sticky top-24 rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold">Order Summary</h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">
                  {formatCurrency(displayTotals.subtotal)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span className="font-medium">
                  {displayTotals.is_free_delivery
                    ? '✅ FREE'
                    : formatCurrency(displayTotals.delivery_charge)}
                </span>
              </div>

              {!displayTotals.is_free_delivery &&
                displayTotals.amount_for_free_delivery > 0 && (
                  <div className="rounded-md bg-brand-green-50 p-2 text-xs text-brand-green-700">
                    Add{' '}
                    <strong>
                      {formatCurrency(displayTotals.amount_for_free_delivery)}
                    </strong>{' '}
                    more for FREE delivery
                  </div>
                )}

              <div className="flex justify-between border-t pt-3 text-base font-bold">
                <span>Total</span>
                <span>{formatCurrency(displayTotals.total)}</span>
              </div>
            </div>

            {/* Proceed to Checkout */}
            <Link
              href="/checkout"
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-green-600 font-medium text-white transition-colors hover:bg-brand-green-700"
              style={{ backgroundColor: '#16a34a', color: '#ffffff' }}
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>

            {/* Continue Shopping */}
            <Link
              href="/search"
              className="mt-3 flex h-10 w-full items-center justify-center rounded-md border border-gray-200 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Continue Shopping
            </Link>

            <div className="mt-6 space-y-2 text-xs text-gray-500">
              <p>✓ 5 KM home delivery</p>
              <p>✓ Cash / UPI on delivery</p>
              <p>✓ WhatsApp order confirmation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}