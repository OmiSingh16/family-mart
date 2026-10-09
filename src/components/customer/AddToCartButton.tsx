'use client';

import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
  className,
}: Props) {
  const hydrated = useHydration();
  const { addItem, incrementQuantity, decrementQuantity, getItemQuantity } =
    useCartStore();

  // Before hydration, treat quantity as 0 (matches server)
  const quantity = hydrated ? getItemQuantity(product.id) : 0;
  const isOutOfStock = product.stock_quantity <= 0;

  if (isOutOfStock) {
    return (
      <Button
        size={size}
        disabled
        variant="outline"
        className={`w-full cursor-not-allowed ${className ?? ''}`}
      >
        Out of Stock
      </Button>
    );
  }

  if (quantity === 0) {
    return (
      <Button
        size={size}
        className={`w-full !bg-brand-green-600 !text-white hover:!bg-brand-green-700 ${
          className ?? ''
        }`}
        onClick={() => {
          addItem(product, 1);
          toast.success(`${product.name} added to cart`);
        }}
      >
        <ShoppingCart className="mr-2 h-4 w-4" />
        Add to Cart
      </Button>
    );
  }

  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-md bg-brand-green-600 text-white ${
        className ?? ''
      }`}
    >
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-md text-white transition hover:bg-brand-green-700"
        onClick={() => decrementQuantity(product.id)}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>

      <span className="min-w-[2rem] text-center text-sm font-semibold text-white">
        {quantity}
      </span>

      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-md text-white transition hover:bg-brand-green-700 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => incrementQuantity(product.id)}
        disabled={quantity >= product.stock_quantity}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}