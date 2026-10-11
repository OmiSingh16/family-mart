'use client';

import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import { toast } from 'sonner';
import type { Product } from '@/types/database';

interface Props {
  product: Product;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export function AddToCartButton({
  product,
  size = 'default',
  className = '',
}: Props) {
  const hydrated = useHydration();
  const { addItem, incrementQuantity, decrementQuantity, getItemQuantity } =
    useCartStore();

  const quantity = hydrated ? getItemQuantity(product.id) : 0;
  const isOutOfStock = product.stock_quantity <= 0;

  // Size-based styles
  const heightClass =
    size === 'lg' ? 'h-12' : size === 'sm' ? 'h-9' : 'h-10';
  const textClass =
    size === 'lg' ? 'text-base' : size === 'sm' ? 'text-xs' : 'text-sm';
  const iconSize =
    size === 'lg' ? 'h-5 w-5' : size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  // Out of stock
  if (isOutOfStock) {
    return (
      <button
        type="button"
        disabled
        className={`flex w-full ${heightClass} cursor-not-allowed items-center justify-center rounded-xl ${textClass} font-semibold ${className}`}
        style={{
          background: 'linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)',
          color: '#9ca3af',
          boxShadow:
            'inset -2px -2px 6px rgba(255,255,255,0.7), inset 2px 2px 6px rgba(0,0,0,0.05)',
          border: 'none',
        }}
      >
        Out of Stock
      </button>
    );
  }

  // Add to cart button (quantity === 0)
  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => {
          addItem(product, 1);
          toast.success(`${product.name} added to cart`);
        }}
        className={`flex w-full ${heightClass} items-center justify-center gap-2 rounded-xl ${textClass} font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 ${className}`}
        style={{
          background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
          color: '#ffffff',
          boxShadow:
            '6px 6px 16px rgba(22,163,74,0.35), -4px -4px 12px rgba(255,255,255,0.4), inset -2px -2px 5px rgba(0,0,0,0.15), inset 2px 2px 5px rgba(255,255,255,0.25)',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <ShoppingCart className={iconSize} />
        Add to Cart
      </button>
    );
  }

  // Quantity selector (quantity > 0)
  return (
    <div
      className={`flex w-full ${heightClass} items-center justify-between overflow-hidden rounded-xl ${className}`}
      style={{
        background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
        color: '#ffffff',
        boxShadow:
          '6px 6px 16px rgba(22,163,74,0.35), -4px -4px 12px rgba(255,255,255,0.4), inset -2px -2px 5px rgba(0,0,0,0.15), inset 2px 2px 5px rgba(255,255,255,0.25)',
      }}
    >
      {/* Decrement */}
      <button
        type="button"
        onClick={() => decrementQuantity(product.id)}
        className="flex h-full w-10 items-center justify-center transition hover:bg-black/10 active:bg-black/20"
        style={{ color: '#ffffff', background: 'transparent', border: 'none' }}
        aria-label="Decrease quantity"
      >
        <Minus className={iconSize} />
      </button>

      {/* Quantity */}
      <span
        className="min-w-[2rem] text-center font-bold"
        style={{ color: '#ffffff' }}
      >
        {quantity}
      </span>

      {/* Increment */}
      <button
        type="button"
        onClick={() => incrementQuantity(product.id)}
        disabled={quantity >= product.stock_quantity}
        className="flex h-full w-10 items-center justify-center transition hover:bg-black/10 active:bg-black/20 disabled:cursor-not-allowed disabled:opacity-40"
        style={{ color: '#ffffff', background: 'transparent', border: 'none' }}
        aria-label="Increase quantity"
      >
        <Plus className={iconSize} />
      </button>
    </div>
  );
}